<template>
  <div>
    <ph-comments-list
      ref="list"
      class="ph-task-body__comments"
      :class="{ 'has-more': hasMore }"
      v-loading="loading.comments"
      :comments="comments"
      @top="more"
    >
      <template v-slot:header>
        <transition name="el-fade-in">
          <LoadingDots
            style="position: absolute; right: 0; left: 0; top: -5px"
            v-if="fetching.comments"
          ></LoadingDots>
        </transition>
      </template>
    </ph-comments-list>

    <div class="ph-comment-editor">
      <ph-editor
        :contentParent.sync="content"
        :projectMembers="members"
        :placeholder="__('Leave a comment', 'project-huddle')"
      >
        <template v-slot:footer-right class="ph-flex">
          <ph-tooltip
            effect="dark"
            :content="__('Mention Someone', 'project-huddle')"
            placement="top"
          >
            <ph-mention class="ph-inline-block" :tooltip="false"></ph-mention>
          </ph-tooltip>
          <div v-if="is_accessible()" class="ph-inline-block ph-private-comment" @click="check_is_private">
            <ph-tag v-if="is_private" type="success">
              <ph-tooltip 
              effect="dark"
              :content="__('Private Comment', 'project-huddle')"
              placement="top">
                <span class="ph-detail-icon ph-w-7 ph-cursor-pointer">
                  <i class="ph-icon ph-locked-icon">
                    <!--prettyhtml-ignore-->
                    <svg id="Layer_1" style="width: 22px; margin-bottom: -2px; fill: #ff0000;" version="1.1" viewBox="0 0 64 64" xml:space="preserve" xmlns="http://www.w3.org/2000/svg"><g><g id="Icon-Lock" transform="translate(284.000000, 430.000000)"><path d="M-237.7-401.3h-3v-6.4c0-6.2-5.1-11.3-11.3-11.3c-6.2,0-11.3,5.1-11.3,11.3v6.4h-3v-6.4 c0-7.9,6.4-14.3,14.3-14.3s14.3,6.4,14.3,14.3V-401.3" id="Fill-66"/><path d="M-239.2-374.1h-25.6c-2.6,0-4.8-2.2-4.8-4.8v-19.2c0-2.6,2.2-4.8,4.8-4.8h25.6 c2.6,0,4.8,2.2,4.8,4.8v19.2C-234.4-376.2-236.6-374.1-239.2-374.1L-239.2-374.1z M-264.8-399.7c-0.9,0-1.6,0.7-1.6,1.6v19.2 c0,0.9,0.7,1.6,1.6,1.6h25.6c0.9,0,1.6-0.7,1.6-1.6v-19.2c0-0.9-0.7-1.6-1.6-1.6H-264.8L-264.8-399.7z" id="Fill-67"/><path d="M-248.8-393.3c0,1.8-1.4,3.2-3.2,3.2s-3.2-1.4-3.2-3.2s1.4-3.2,3.2-3.2S-248.8-395-248.8-393.3" id="Fill-68"/><polyline id="Fill-69" points="-251.2,-393.3 -252.8,-393.3 -254.4,-383.7 -249.6,-383.7 -251.2,-393.3"/></g></g></svg>
                  </i>
                </span>
              </ph-tooltip>
            </ph-tag>
            <ph-tag v-else>
              <ph-tooltip 
              effect="dark"
              :content="__('Public Comment', 'project-huddle')"
              placement="top">
              <span class="ph-detail-icon ph-w-7 ph-cursor-pointer">
                <i class="ph-icon ph-unlocked-icon">
                  <!--prettyhtml-ignore-->
                  <svg id="Layer_1" style="width: 22px; margin-bottom: -2px;" version="1.1" viewBox="0 0 64 64" xml:space="preserve" xmlns="http://www.w3.org/2000/svg"><g><g transform="translate(334.000000, 430.000000)"><path class="st0" d="M-313.2-401.2h-3v-6.4c0-7.8,6.4-14.2,14.2-14.2c7.2,0,13.2,5.3,14.1,12.4l-2.9,0.4 c-0.7-5.6-5.5-9.8-11.2-9.8c-6.2,0-11.2,5-11.2,11.2V-401.2" id="Fill-70"/><path class="st0" d="M-289.3-374.2h-25.5c-2.6,0-4.8-2.1-4.8-4.8v-19.1c0-2.6,2.1-4.8,4.8-4.8h25.5 c2.6,0,4.8,2.1,4.8,4.8v19.1C-284.5-376.3-286.6-374.2-289.3-374.2L-289.3-374.2z M-314.7-399.6c-0.9,0-1.6,0.7-1.6,1.6v19.1 c0,0.9,0.7,1.6,1.6,1.6h25.5c0.9,0,1.6-0.7,1.6-1.6v-19.1c0-0.9-0.7-1.6-1.6-1.6H-314.7L-314.7-399.6z" id="Fill-71"/><path class="st0" d="M-298.8-393.3c0,1.8-1.4,3.2-3.2,3.2s-3.2-1.4-3.2-3.2c0-1.8,1.4-3.2,3.2-3.2 S-298.8-395-298.8-393.3" id="Fill-72"/><polyline class="st0" id="Fill-73" points="-301.2,-393.3 -302.8,-393.3 -304.4,-383.7 -299.6,-383.7 -301.2,-393.3"/></g></g></svg>
                </i>
              </span>
              </ph-tooltip>
            </ph-tag>
          </div>
        </template>
      </ph-editor>
    </div>

    <ph-row
      class="ph-task-body__submit-controls"
      type="flex"
      justify="space-between"
      align="middle"
    >
      <ph-col>
        <ph-button type="primary" style="margin-top: 10px" @click="submit">{{
          __("Add Comment", "project-huddle")
        }}</ph-button>
      </ph-col>

      <div class="ph-task-body__notifications">
        <ph-members
          :membersProp="members"
          :members="task.members"
          :loading="loading.members"
          @change="saveMembers"
        ></ph-members>
      </div>
    </ph-row>
  </div>
</template>

<script>
// vuex
import { get, sync } from "vuex-pathify";

// components
import { Button, Row, Col, Tooltip } from "element-ui";
import LoadingDots from "@app/components/ui/loading-dots";
import Editor from "@app/components/ui/AdminEditor";
import CommentsList from "@app/components/threads/comments-list.vue";
import Members from "@app/components/threads/members/subscribed-members.vue";
import Mention from "@app/components/threads/mention-icon.vue";
import { Tag } from "element-ui";

// mixins
import time from "@app/mixins/time";
import position from "@app/mixins/scroll-position";

// api
import Comment from "@app/services/api/comment";
import User from "@app/services/api/user";

// ajax
import phAjax from "@app/store/ajax/ph-ajax";

// global events
import { EventBus } from "@app/utility/event-bus.js";

export default {
  mixins: [time, position],

  components: {
    "ph-comments-list": CommentsList,
    "ph-editor": Editor,
    "ph-button": Button,
    "ph-row": Row,
    "ph-col": Col,
    "ph-members": Members,
    LoadingDots,
    "ph-mention": Mention,
    "ph-tooltip": Tooltip,
    "ph-tag": Tag
  },

  props: {
    task: Object,
    members: Array,
  },

  data() {
    return {
      comments: [],
      pages: 1,
      total: 0,
      page: 1,
      loading: {
        members: false,
        comments: true,
      },
      fetching: {
        comments: false
      },
      is_private: false
    };
  },

  computed: {
    me: get("me/item"),
    content: sync("newContent/content"),
    hasMore() {
      return this.comments.length && this.page !== this.pages;
    },
  },

  mounted() {
    this.fetchComments();
    EventBus.$on("fetchComments", (task) => {
      if (task.id === this.task.id) {
        this.fetchComments();
      }
    });
    this.is_private = this.task.is_private || false;
  },

  methods: {
    saveMembers(members) {
      jQuery.ajax(
        _.defaults(
          {
            url: this.task._links.self[0].href + "?_embed=true",
            method: "PATCH",
            data: {
              members,
            },
            success: (data, textStatus, request) => {
              // this.$message.success(this.__("Updated!", "project-huddle"));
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

    is_accessible() {
      var auth_user = localStorage.getItem("ph_authorization");
      var auth_user_role = localStorage.getItem("ph_user_role");
      var ph_accessible = parseInt( PH_Settings.ph_check_private_comment_access ); 
      
      if( ph_accessible ) {
        return true;
      } else if(auth_user == null || auth_user_role == null) {
        return false;
      }
      
      var accessible = PH_Settings.private_comment_access; 

      if (/\s/.test(auth_user_role)) {
        auth_user_role = auth_user_role
          .split(" ")
          .join("_")
          .toLowerCase();
        if (auth_user_role === "project_administrator") {
          auth_user_role = "project_admin";
        }
      } else {
        auth_user_role = auth_user_role.toLowerCase();
      }

      if (accessible.includes(auth_user_role)) {
        return true;
      }
      return false;
    },

    more() {
      if (!this.hasMore || this.fetching.comments || this.loading.comments) {
        return;
      }
      this.page++;
      this.saveScrollPosition(jQuery(".ph-comment-text-wrapper"));
      this.fetching.comments = true;
      this.fetchComments()
        .then(() => {
          this.restoreScrollPosition(jQuery(".ph-comment-text-wrapper"));
        })
        .finally(() => {
          this.fetching.comments = false;
        });
    },
    check_is_private( val ) {

      this.is_private = !this.is_private;
      this.$emit( "update", this.is_private );
    },

    submit() {
      if (!this.content || this.content == "<p></p>") {
        return;
      }
      this.comments.push({
        content: {
          rendered: this.content,
        },
        post: this.task.id,
        author_name: this.me.name,
        author_avatar_urls: this.me.avatar_urls,
        is_private: this.is_private
      });

      Comment.$create({
        query: {
          content: this.content,
          post: this.task.id,
          is_private: this.is_private
        }
      }).then(() => {
        this.fetchComments(1);
      });

      this.$nextTick(() => {
        this.$refs.list.scrollBottom();
      });
      this.content = "";
    },

    removeUnsaved() {
      // remove unsaved
      this.comments = _.filter(this.comments, function (comment) {
        return comment.id;
      });
    },

  async fetchComments(page = 0) {
  const pageNum = page || this.page;
  const lang = this.currentLang || document.documentElement.lang || 'en';

  this.loading.comments = true;
  this.fetching.comments = true;

  try {
    const [data, success, xhr] = await Comment.$fetch({
      query: {
        per_page: 20,
        page: pageNum,
        post: this.task.id,
        lang: lang,
      },
    });

    if (pageNum === this.pages) {
      data.pop(); // Remove duplicated item from pagination
    }

    this.removeUnsaved(); // Remove unsaved comments

    // Merge and deduplicate comments by ID
    const merged = [...this.comments, ...data];
    const uniqueComments = Array.from(
      new Map(merged.map(comment => [comment.id, comment])).values()
    );

    // Sort by `date_gmt`
    this.comments = uniqueComments.sort((a, b) => new Date(a.date_gmt) - new Date(b.date_gmt));

    // Parse headers safely
    this.total = parseInt(xhr.getResponseHeader("X-WP-Total") || '0', 10);
    this.pages = parseInt(xhr.getResponseHeader("X-WP-TotalPages") || '1', 10);
  } catch (error) {
    console.error('Error fetching comments:', error);
  } finally {
    this.loading.comments = false;
    this.fetching.comments = false;
  }

  return this.comments;
}
  },

  beforeDestroy() {
    EventBus.$off("fetchComments");
  },
};
</script>

<style lang="scss">
@import "@sass/global/_assign.scss";

.ph-comment-editor {
  background: #f3f3f3;
  font-size: 16px;
  padding: 15px;
  padding-bottom: 45px;
  position: relative;
}
.ph-private-comment {
  display: inline-block;
  .ph-detail-icon {
    background: unset;
  }
  .el-tag,
  .el-tag.el-tag--light:not(.el-tag--success),
  .el-tag.el-tag--success {
    background-color: unset;
    border: 0px;
    padding: 0px;
  }
}
.ph-mention-icon.ph-inline-block {
  display: inline-block;
}

.ph-task-body {
  &__notifications {
    display: flex;
    align-items: center;
    cursor: pointer;
  }

  &__submit-controls:hover {
    .ph-change-subscribed {
      opacity: 1;
    }
  }
}

.ph-task__comments.has-more {
  .ph-comment-item:first-child:before {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 9;
    background-image: linear-gradient(white, rgba(255, 255, 255, 0));
  }
}
</style>