<template>
  <div class="project-huddle">
    <div class="ph-project-shortcode-wrap" ref="shortcodeWrap">
      <slot name="header">
        <Row type="flex" align="middle" justify="space-between" v-if="backButton">
          <router-link :to="{ name: type }">
            <Button
              icon="el-icon-arrow-left"
              @click.native="$emit('back')"
              type="text"
            >{{ sprintf(__('All %s', 'project-huddle'), type) }}</Button>
          </router-link>
          <Button v-if="canEdit" icon="el-icon-edit" @click.native="edit">Edit</Button>
        </Row>

        <Row class="ph-project-header" type="flex" align="baseline" justify="space-between">
          <div class="ph-project-header__title">
            <a
              :href="project.link"
              class="ph-project-header__title--text"
              v-if="project"
              v-html="project.title.rendered || __('Untitled', 'project-huddle')"
            ></a>

            <ApprovalBadge
              v-if="projectApproved"
              :by="project.items_status.by"
              :on="project.items_status.on"
            ></ApprovalBadge>

            <a
              :href="project.link"
              v-if="project.link"
              class="el-button el-button--default el-button--mini is-round"
            >
              {{ __('View', 'project-huddle') }}
              <i class="el-icon-arrow-right el-icon-right"></i>
            </a>
          </div>
          <div class="ph-project-header__status">
            <template v-if="type === 'mockups' && project">
              <ProgressStats
                :approved="project.items_status.approved"
                :total="project.items_status.total"
                placement="top-start"
                title="Approved Images"
                approvedText="Approved"
              ></ProgressStats>
              <ProgressStatus
                trigger="manual"
                :approved="project.items_status.approved"
                :total="project.items_status.total"
                placement="top-start"
                title="Approved Images"
                approvedText="Approved"
              ></ProgressStatus>
            </template>
            <template v-else-if="project">
              <ProgressStats
                :approved="project.resolve_status.resolved"
                :total="project.resolve_status.total"
                placement="top-start"
                :title="__('Conversations', 'project-huddle')"
                :approvedText="__('Resolved', 'project-huddle')"
              ></ProgressStats>
              <ProgressStatus
                trigger="manual"
                :approved="project.resolve_status.resolved"
                :total="project.resolve_status.total"
                placement="top-start"
                :title="__('Conversations', 'project-huddle')"
                :approvedText="__('Resolved', 'project-huddle')"
              ></ProgressStatus>
            </template>
          </div>
        </Row>
      </slot>

      <div class="ph-project-gallery" v-loading="loading">
        <slot name="gallery">
          <div class="ph-project-listing" v-if="project">
            <template v-if="items && items.length">
              <template v-for="item in items">
                <ItemProgressHeadingSmall
                  class="ph-project-listing__trigger"
                  :type="type"
                  :item="item"
                  ref="threadListItem"
                  :key="item.id"
                  @click.native="openItem(item)"
                ></ItemProgressHeadingSmall>
              </template>

              <SideDrawer :visible.sync="drawer" :append-to-body="true">
                <ItemProgressHeading :type="type" :item="selectedItem" :id="parseInt(itemID)"></ItemProgressHeading>
                <ThreadPane :type="type" :id="parseInt(itemID)"></ThreadPane>
              </SideDrawer>

              <SideDrawer
                :visible.sync="taskDrawer"
                :append-to-body="true"
                :before-close="beforeTaskClose"
              >
                <TaskOverview :id="parseInt(taskID)" :project-id="parseInt(projectRouteId)"></TaskOverview>
              </SideDrawer>
            </template>

            <!-- empty -->
            <template v-else-if="!loading">
              <div class="ph-project-listing__empty">
                {{ __("No comments.", "project-huddle") }}
                <div>
                  <a
                    :href="project.link"
                    class="el-button el-button--default el-button--mini is-round"
                  >{{ __("Leave some feedback", "project-huddle") }}</a>
                </div>
              </div>
            </template>
          </div>
        </slot>

        <slot name="pagination">
          <Pagination
            class="ph-project-pagination"
            :pager-count="5"
            layout="prev, pager, next"
            :page-size="perPage"
            v-if="total && total > perPage"
            :current-page.sync="page"
            :total="total"
          ></Pagination>
        </slot>
      </div>
    </div>
  </div>
</template>

<script>
import Vue from "vue";
import ThreadPane from "@app/components/items/thread-pane.vue";
import ItemProgressHeading from "@app/components/items/item-progress-heading.vue";
import ItemProgressHeadingSmall from "@app/components/items/item-progress-heading-small.vue";
import ProgressStatus from "@app/components/status/progress-status.vue";
import ProgressStats from "@app/components/status/progress-status-numbers.vue";
import ApprovalBadge from "@app/components/status/approval-badge.vue";
import SideDrawer from "@app/components/ui/side-drawer.vue";
import TaskOverview from "@app/components/threads/task-overview.vue";

import { Row, Pagination, Button } from "element-ui";

import { get, mimeTypes } from "@app/utility/functions";
import time from "@app/utility/time";

import { EventBus } from "@app/utility/event-bus";

// get api services
import mockup from "@app/services/api/mockup.js";
import website from "@app/services/api/website.js";
import page from "@app/services/api/page.js";
import image from "@app/services/api/image.js";

import taskUnload from "@app/mixins/task-unload";

// store apis in object
const api = {
  mockups: {
    project: mockup,
    item: image
  },
  websites: {
    project: website,
    item: page
  }
};

export default {
  mixins: [taskUnload],

  props: {
    backButton: {
      type: Boolean,
      default: false
    },
    type: {
      type: String,
      default: "mockups"
    },
    projectId: {
      type: Number
    },
    columns: {
      type: Number,
      default: 3
    },
    perPage: {
      type: Number,
      default: 15
    },
    load: {
      type: Boolean,
      default: true
    },
    drawer: {
      type: Boolean,
      default: false
    },
    taskDrawer: {
      type: Boolean,
      default: false
    }
  },

  data() {
    return {
      id: 0,
      project: false,
      items: [],
      page: 1,
      loadPage: 1,
      total: 0,
      selectedItem: {},
      drawerTask: 0,
      loading: false,
      canEdit: false
    };
  },

  components: {
    Button,
    SideDrawer,
    TaskOverview,
    ApprovalBadge,
    ProgressStats,
    ProgressStatus,
    ThreadPane,
    Pagination,
    Row,
    ItemProgressHeading,
    ItemProgressHeadingSmall
  },

  watch: {
    $route(val, prev) {
      if (val && val.name === "pages") {
        this.get(false);
        this.fetch(false);
      }
    },

    page() {
      this.fetch();
    },

    drawer(opened) {
      if (!opened && this.type + ":item:task" !== this.$route.name) {
        if (this.$route.matched && this.$route.matched[0]) {
          this.$router.replace({ name: this.$route.matched[0].name });
        }
      }
    },

    taskDrawer(opened) {
      if (!opened && this.$router) {
        this.$router.back();
      }
      if (!opened) {
        this.drawerTask = 0;
      }
    }
  },

  computed: {
    hasItemsStatus() {
      return (
        this.project &&
        this.project.items_status &&
        this.project.items_status.total &&
        this.project.items_status.approved
      );
    },

    hasResolveStatus() {
      return (
        get(["project", "resolve_status", "total"], this) &&
        get(["project", "resolve_status", "resolved"], this)
      );
    },

    hasPagination() {
      return this.total > this.perPage;
    },

    projectApproved() {
      return (
        get(["project", "items_status", "total"], this) &&
        this.project.items_status.approved >= this.project.items_status.total
      );
    },

    approvalInfo() {
      if (
        this.projectApproved &&
        this.project.items_status.by &&
        this.project.items_status.on
      ) {
        return this.sprintf(
          this.__("by %1s on %2s", "project-huddle"),
          this.project.items_status.by,
          time(this.project.items_status.on + "+00:00")
        );
      }
      return "";
    },

    itemID() {
      if (this.$route && this.$route.params.itemId) {
        return this.$route.params.itemId;
      } else {
        return this.selectedItem.id;
      }
    },
    taskID() {
      if (this.$route && this.$route.params) {
        return this.$route.params.taskId;
      }
      if (this.drawerTask) {
        /* eslint-disable */
        this.taskDrawer = true;
        /* eslint-enable */
        return this.drawerTask;
      }
      return null;
    },
    projectRouteId() {
      if (this.$route && this.$route.params.id) {
        return this.$route.params.id;
      }
      return this.projectId;
    }
  },

  mounted() {
    this.get();
    this.fetch();
    localStorage.setItem('getDashboardPath', window.location.href);
    
    EventBus.$on("open-task", id => {
      this.drawerTask = id;
    });
  },

  methods: {
    openItem(item) {
      let id = item.id;
      this.selectedItem = item;

      if (!this.$router) {
        this.drawer = true;
        return;
      }

      this.$router.push({
        name: this.type + ":item",
        params: { itemId: id }
      });
    },

    // close panel if a listing isn't clicked
    maybeClosePanel(e, el) {
      let target = jQuery(e.target);

      if (
        target.hasClass("ph-project-listing__trigger") ||
        target.closest(".ph-project-listing__trigger").length
      ) {
        return;
      }

      this.selectedItem = false;
    },

    // get project
    get(loading = true) {
      if (loading) {
        this.loading = true;
      }

      // make sure we have a project id
      if (!this.projectId) {
        return;
      }

      api[this.type].project
        .$get({
          params: {
            id: this.projectId
          }
        })
        .then(([data, textStatus, request]) => {
          this.project = data;
          this.loading = false;
        })
        .catch(([xhr, response, textStatus]) => {
          this.loading = false;
          let alert = this.errorMessage(xhr);
          let code = get(["responseJSON", "code"], xhr);

          if (code === "rest_post_invalid_id") {
            alert = {
              title: __("Hmmm... nothing found.", "project-huddle"),
              message: __(
                "We could not find a project with that url.",
                "project-huddle"
              )
            };
          }

          Vue.prototype.$alert(alert.message, alert.title, {
            type: "warning",
            center: true
          });
        });
    },

    // fetch images
    fetch(loading = true) {
      if (loading) {
        this.loading = true;
      }

      api[this.type].item
        .$fetch({
          query: {
            parent_id: this.projectId,
            page: this.page,
            per_page: this.perPage,
            order: "asc",
            orderby: "menu_order",
            _embed: 1
          }
        })
        .then(([data, textStatus, request]) => {
          this.loading = false;
          this.items = data;
          this.total = parseInt(request.getResponseHeader("X-WP-Total"));
        })
        .catch(([xhr, response, textStatus]) => {
          this.loading = false;
          let alert = this.errorMessage(xhr);
          Vue.prototype.$alert(alert.message, alert.title, {
            type: "warning",
            center: true
          });
        });
    }
  }
};
</script>

<style lang="scss">
.ph-project-listing {
  width: 100%;

  &__empty {
    font-size: 12px;
    text-align: center;

    a {
      margin: 1em 0;
    }
  }

  &__trigger {
    cursor: pointer;
    transition: box-shadow 0.35s ease, border-color 0.35s ease;
    &:hover {
      border-color: #ebeef5;
      box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    }
  }
}
.ph-project-progress {
  width: 100%;
  max-width: 200px;
  margin: 0 20px;

  .el-progress-bar__outer {
    background-color: rgba(0, 0, 0, 0.1);
  }
}
.ph-image-approval-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: #fff;
  border-radius: 4px;

  .el-tag {
    display: block;
  }
}
.ph-grid-status-bar {
  margin-bottom: 20px;
}
.ph-project-pagination {
  text-align: center;
  margin: 30px 0;
}
.ph-project-gallery {
  min-height: 100px;
}
.ph-project-gallery-wrap,
.ph-project-header {
  flex-wrap: wrap;
}
.ph-project-header {
  margin-bottom: 30px;

  &__title {
    display: flex;
    align-items: center;

    &--link-container {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
    }

    &--text {
      font-size: 30px;
      line-height: 1em;
      margin-bottom: 0.25em;
      color: inherit;
      margin-right: 15px;
      text-decoration: none;
    }

    > * {
      margin: 0 20px 0 0 !important;
    }
  }

  &__progress {
    margin-right: 15px;
  }
}
.ph-project-back-button {
  text-align: right;
}

.ph-item-card {
  position: relative;

  &:hover {
    transform: translate3d(0, -3px, 0);
    box-shadow: 0 2px 30px 0 rgba(0, 0, 0, 0.2);
  }

  &__title {
    font-size: 18px;
    line-height: 1em;
    margin-bottom: 22px;
  }

  &__body {
    padding: 35px;
  }
}
.ph-item-list-item {
  margin-bottom: 40px;
}

.slide-leave-active,
.slide-enter-active {
  transition: 0.35s ease;
}
.slide-enter {
  transform: translateX(100%);
}
.slide-enter-to {
  transform: translateX(0);
}
.slide-leave {
  transform: translateX(0);
}
.slide-leave-to {
  transform: translateX(100%);
}
.slide-leave-active {
  transition-delay: 0;
}
</style>
