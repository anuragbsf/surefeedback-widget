<template>
  <div class="project-huddle">
    <div class="ph-project-shortcode-wrap" ref="shortcodeWrap">
      <slot name="header">
        <ProjectHeader :project="project" />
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
                <ItemProgressHeading :type="type" :item="selectedItem"></ItemProgressHeading>
                <ThreadPane :type="type" :item="selectedItem"></ThreadPane>
              </SideDrawer>
              <SideDrawer :visible.sync="taskDrawer" :append-to-body="true">
                <TaskOverview></TaskOverview>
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
            @current-change="updateRoute"
            :current-page="parseInt($route.params.page) || 1"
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
import SlideOutPanel from "@app/components/ui/slide-out-panel.vue";
import ApprovalBadge from "@app/components/status/approval-badge.vue";
import time from "@app/utility/time";

import SideDrawer from "@app/components/ui/side-drawer.vue";
import TaskOverview from "@app/components/threads/task-overview.vue";

import ProjectHeader from "./parts/project-header";

import {
  Pagination
} from "element-ui";

import { get, mimeTypes } from "@app/utility/functions";

import Mockup from "@models/Mockup";
import Website from "@models/Website";
import Image from "@models/Image";
import Page from "@models/Page";

// store classes in object
const classes = {
  mockups: {
    project: Mockup,
    item: Image
  },
  websites: {
    project: Website,
    item: Page
  }
};

export default {
  props: {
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
    }
  },

  data() {
    return {
      currentPage: 1,
      loadPage: 1,
      total: 0,
      selectedItem: {},
      drawerTask: {},
      drawer: false,
      taskDrawer: false,
      loading: false,
      canEdit: false
    };
  },

  components: {
    SideDrawer,
    TaskOverview,
    ThreadPane,
    Pagination,
    ItemProgressHeading,
    ItemProgressHeadingSmall,
    ProjectHeader
  },

  computed: {
    id() {
      return this.projectId || this?.$route?.params?.id;
    },

    hasItemsStatus() {
      return (
        this?.project?.items_status?.total &&
        this?.project?.items_status?.approved
      );
    },

    hasResolveStatus() {
      return (
        this?.project?.resolve_status?.total &&
        this?.project?.resolve_status?.approved
      );
    },

    hasPagination() {
      return this.total > this.perPage;
    },

    project() {
      switch (this.type) {
        case "websites":
          return classes[this.type].project
            .query()
            .with("pages")
            .find(this.id);
          break;
        default:
          return classes[this.type].project
            .query()
            .with("images")
            .find(this.id);
          break;
      }
    },

    items() {
      return this.project.images || this.project.pages;
    },

    projectApproved() {
      return (
        this?.project?.items_status?.total &&
        this?.project?.items_status?.approved >=
          this?.project?.items_status?.total
      );
    },

    approvalInfo() {
      if (
        this.project.isApproved &&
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
    }
  },

  mounted() {
    this.get();
    this.fetch();
  },

  watch: {
    $route(newVal, oldVal) {
      this.fetch();
      this.$root.scrollTop();
      this.drawer = !!(
        (this.$route.name === this.type + ":item" ||
          this.$route.name === this.type + ":item:task") &&
        this.$route.params.id
      );
      this.taskDrawer = !!(
        this.$route.name === this.type + ":item:task" && this.$route.params.id
      );
    },

    drawer(opened) {
      if (
        !opened &&
        this.$router &&
        this.type + ":item:task" !== this.$route.name
      ) {
        this.$router.back();
      }
    },

    taskDrawer(opened) {
      if (!opened && this.$router) {
        this.$router.back();
      }
    }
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
    get() {
      classes[this.type].project
        .dispatch("$get", {
          params: {
            id: this.id
          },
          options: {
            replace: false
          }
        })
        .catch(([xhr, response, textStatus]) => {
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

    setQuery() {
      let data = {};
      _.extend(data, this.$route.params);
      _.extend(data, this.$route.query);
      return data;
    },

    // fetch images
    async fetch() {
      this.loading = true;
      try {
        let [data, status, request] = await classes[this.type].item.dispatch(
          "$fetch",
          {
            query: _.extend(
              {
                parent_id: this.id,
                page: this.$route.params.page || 1,
                per_page: this.perPage,
                order: "asc",
                orderby: "menu_order",
                _embed: 1
              },
              this.$route.query
            ),
            options: {
              replace: true
            }
          }
        );

        data.forEach(item => {
          if (item.model_type == "page") {
            Page.insertOrUpdate({
              data: item
            });
          } else {
            Image.insertOrUpdate({
              data: item
            });
          }
        });
        this.loading = false;
        this.total = parseInt(request.getResponseHeader("X-WP-Total"));
      } catch ([xhr]) {
        this.loading = false;
        let alert = this.errorMessage(xhr);
        Vue.prototype.$alert(alert.message, alert.title, {
          type: "warning",
          center: true
        });
      }
    },

    updateRoute(page) {
      if (this.type == "websites") {
        this.$router.push({ path: `/website/${this.id}/page/${page}` });
      } else {
        this.$router.push({ path: `/mockup/${this.id}/page/${page}` });
      }
    },

    threadContent(thread) {
      return jQuery("<div/>")
        .html(thread.content.rendered)
        .text();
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
// .slide-enter {
//   transform: translate(100%, 0);
// }
// .slide-leave {
//   transform: translate(-100%, 0);
// }
</style>
