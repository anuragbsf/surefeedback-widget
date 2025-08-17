<template>
  <div class="ph-task-body ph-tooltip-container" v-loading="loading">
    <div class="ph-task-body__not-found" v-if="notFound">
      {{
        __(
          "Could not load this task. It may have been deleted.",
          "project-huddle"
        )
      }}
    </div>
    <template v-if="taskData && taskData.id">

      <div class="el-row"> 
        <ph-status :thread="taskData" @resolveStatus="changeResolve" @status="saveStatus"></ph-status>
      </div>

      <div class="ph-task-body__summary ph-drawer-body">
        <ph-line-clamp class="ph-task-body__original" :height="90">
          <span v-html="taskData.content.rendered"></span>
        </ph-line-clamp>

        <ph-row type="flex" align="middle" justify="space-between">
          <div class="ph-task-body__author">
            <ph-avatar
              :user="taskData._embedded.author[0]"
              style="margin-right: 8px"
              :width="25"
            ></ph-avatar>

            <ph-tooltip
              class="item"
              effect="dark"
              :content="localTime(taskData.date_gmt)"
              placement="top"
            >
              <span>{{
                sprintf(
                  __("by %1s %2s ago", "project-huddle"),
                  taskData._embedded.author[0].name,
                  humanTime(taskData.date_gmt, true)
                )
              }}</span>
            </ph-tooltip>
          </div>
          <ph-assign
            :assignedUser="
              taskData._embedded.assigned
                ? taskData._embedded.assigned[0]
                : null
            "
            :assigned="taskData.assigned"
            @assign="assign"
            :projectMembers="members"
            tooltipPosition="top"
          ></ph-assign>
        </ph-row>
        <a
          :href="taskData.link"
          class="el-button ph-task-body__location-link el-button--text el-button--mini"
          target="_blank"
        >
          {{ __("View Location", "project-huddle") }}
          <i class="el-icon-arrow-right el-icon-right"></i>
        </a>
      </div>

      <div
        class="ph-comment-item__attachments"
        v-if="taskData._embedded.replies[0][0].attachment_ids && taskData._embedded.replies[0][0].attachment_ids.length"
      > 
        <ph-comment-attachment
          class="ph-comment-item__attachment"
          v-for="id in taskData._embedded.replies[0][taskData._embedded.replies[0].length - 1].attachment_ids"
          :key="id"
          :id="id"
          @trash="trashAttachment"
        />
      </div>
      
      <ph-tabs v-model="activeTab" :lazy="true">
        <ph-tab-pane :label="__('Replies', 'project-huddle')" name="comments">
          <ph-comment-interface
            class="ph-comments-wrapper"
            :task="taskData"
            :members="members"
          ></ph-comment-interface>
        </ph-tab-pane>

        <ph-tab-pane :label="__('Details', 'project-huddle')" name="details">
          <ph-task-details
            :task="taskData"
            :members="members"
          ></ph-task-details>
        </ph-tab-pane>
      </ph-tabs>
    </template>
  </div>
</template>

<script>
import { get } from "vuex-pathify";
import { Tabs, TabPane, Tooltip, Row } from "element-ui";
import Resolve from "@app/components/threads/resolve-box.vue";
import Status from "@app/components/threads/status.vue";
import CommentInterface from "@app/components/threads/comment-interface";
import Assign from "@app/components/threads/assign/assign.vue";
import Comment from "@app/services/api/comment";
import User from "@app/services/api/user";
import Editor from "@app/components/ui/AdminEditor";
import CommentsList from "@app/components/threads/comments-list.vue";
import TaskDetails from "@app/components/threads/task-details.vue";
import Members from "@app/components/threads/members/subscribed-members.vue";
import Avatar from "@app/components/ui/avatar";
import time from "@app/mixins/time";
import Attachment from "@app/components/threads/comment-attachment";

import LineClamp from "@app/components/ui/line-clamp";

import phAjax from "@app/store/ajax/ph-ajax";

import { EventBus } from "@app/utility/event-bus.js";
import _get from "lodash.get";
import request from "@app/mixins/request";

export default {
  mixins: [time, request],

  components: {
    "ph-tabs": Tabs,
    "ph-tab-pane": TabPane,
    "ph-avatar": Avatar,
    "ph-tooltip": Tooltip,
    "ph-line-clamp": LineClamp,
    "ph-comment-interface": CommentInterface,
    "ph-row": Row,
    "ph-assign": Assign,
    "ph-status": Status,
    "ph-task-details": TaskDetails,
    "ph-resolve": Resolve,
    "ph-comment-attachment": Attachment,
  },

  data() {
    return {
      activeTab: "comments",
      members: [],
      loading: false,
      taskData: {},
      notFound: false,
    };
  },

  mounted() {
    this.taskData = this.task;

    if ((!this.task || !this.task.id) && this.id) {
      this.loading = true;
      this.fetch();
    }
    this.fetchMembers();
  },

  props: {
    task: Object,
    id: Number,
    projectId: Number,
  },

  watch: {
    "taskData.project_id"(val) {
      this.projectId = val; 
      this.fetchMembers();
    },
  },

  methods: {
   
      trashAttachment(media) {
      this.$confirm(
        this.__(
          "Are you sure you want to permanently delete this attachment?",
          "project-huddle"
        ),
        this.__("Are you sure?", "project-huddle"),
        {
          confirmButtonText: this.__("Yes", "project-huddle"),
          cancelButtonText: this.__("Cancel", "project-huddle"),
          type: "warning",
          center: true,
        }
      )
        .then(() => {
          this.taskData._embedded.replies[0][0].attachment_ids = _.without(
            this.taskData._embedded.replies[0][0].attachment_ids,
            media.id
          );

          // trash it
          this.$trash({
            url: _get(media, "_links.self.0.href") + "?force=true",
          });

          this.$update({
            url: _get(this.taskData, "_links.self[0].href"),
            data: {
              attachment_ids: this.taskData.attachment_ids,
            },
          });

          this.$message.success(this.__("Deleted", "project-huddle"));
        })
        .catch((err) => {
          if ("cancel" !== err) {
            console.error(err);
            this.$message.error(
              this.__("Could not delete the attachment.", "project-huddle")
            );
          }
        });
    },
     
    changeResolve(val) {
      if (!this.taskData) {
        return;
      } 

      // do multiple get
      jQuery.ajax(
        _.defaults(
          {
            url: this.taskData._links.self[0].href + "?_embed=true",
            method: "PATCH",
            data: {
              resolved: val,
            },
            success: () => {
              EventBus.$emit("fetchComments", this.taskData);
            },
            error: (...args) => {
              console.error(args);
              this.$message.error(
                this.__("Hmmm... something went wrong.", "project-huddle")
              );
            },
          },
          phAjax
        )
      );
    },

    saveStatus(val) {
      if (!this.taskData) {
        return;
      } 
      let resolve_val = false;
      if (val == "resolved") {
        resolve_val = true;
      }

      // do multiple get
      jQuery.ajax(
        _.defaults(
          {
            url: this.taskData._links.self[0].href + "?_embed=true",
            method: "PATCH",
            data: {
              is_status: val,
              resolved: resolve_val,
            },
            success: () => {
              EventBus.$emit("fetchComments", this.taskData);
            },
            error: (...args) => {
              console.error(args);
              this.$message.error(
                this.__("Hmmm... something went wrong.", "project-huddle")
              );
            },
          },
          phAjax
        )
      );
    },

    fetch() {
     
      // get
      jQuery.ajax(
        _.defaults(
          {
            url: wpApiSettings.root + "projecthuddle/v2/multiple",
            method: "GET",
            data: {
              type: ["phw_comment_loc", "ph_comment_location"],
              include: [this.id],
              resolved: true,
              _embed: true,
            },
            success: (data, status, xhr) => {
              if (data[0]) {
                this.taskData = data[0];
              } else {
                this.notFound = true;
              }
            },
            complete: () => {
              this.loading = false;
            },
            error: (...args) => {
              console.error(args);
            },
          },
          phAjax
        )
      );
    },

    assign(id) {
      this.taskData.assigned = id;
      this.$emit("update:assigned", id);
      // get
      jQuery.ajax(
        _.defaults(
          {
            url: this.taskData._links.self[0].href + "?_embed=true",
            method: "PATCH",
            data: {
              assigned: id || 0,
            },
            success: (data) => {
              this.taskData._embedded = _.extend(
                this.taskData._embedded,
                data._embedded
              );
              this.$emit("update:_embedded", this.taskData._embedded);
              EventBus.$emit("fetchComments", this.taskData);
            },
            error: (...args) => {
              console.error(args);
            },
          },
          phAjax
        )
      );
    },
    fetchMembers() {
      if (this.$store.get("me/item") && this.$store.get("me/item").length) {
        this.members = [this.$store.get("me/item")] || [];
      }
    
      let id = this.projectId ? this.projectId : ph.data.id;
      if (!id) {
        return;
      }

      User.$fetch({
        query: {
          per_page: 50,
          page: 1,
          project: id,
        },
      }).then(([data, success, xhr]) => {
        this.members = _.unique([...this.members, ...data], false, (member) => {
          return member.id;
        });
      });
    },
  },
};
</script>

<style lang="scss">
@import "@sass/global/_mixins.scss";

#pane-details {
  display: flex;
  height: 100%;
}

body.wp-admin .ph-task-body .el-button.el-button--text {
  color: var(--ph-accent-color, #4353ff);
}

.ph-task-body {
  overflow: hidden;

  .ph-resolve {
    margin-bottom: 15px; 
  }

  &__not-found {
    display: flex;
    flex-direction: column;
    height: 100%;
    align-items: center;
    justify-content: center;
    opacity: 0.5;
  }

  .ph-task-body__summary {
    @include editor-styles;
  }
  .ph-task-body__summary {
    font-size: 20px;
    line-height: 1.5;
    color: #354052;
    p,
    ol,
    ul,
    pre,
    blockquote p {
      font-size: 20px;
      line-height: 1.5;
    }
  }
  p {
    margin-top: 0;
    margin-bottom: 0;
    font-size: 14px;
  }

  &__author {
    margin: 1em 0;
    font-size: 13px;
    color: #7d919b;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
  }
}

section.el-drawer__body {
  flex: 0 1 auto;
  overflow: auto;
  @include scrollbar-min();
}

.ph-task-body {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.ph-task-body__summary {
  flex: 0 0 auto;
  margin-bottom: 20px;
}

.ph-side-dialog__body {
  height: 100%;
  min-height: 500px;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen,
    Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
  font-size: 14px;

  a {
    text-decoration: none !important;
  }
}

.el-tabs.el-tabs--top {
  flex: 0 1 auto;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.el-tabs__content {
  flex: 0 1 auto;
}
#pane-comments,
.ph-comments-wrapper {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
</style>