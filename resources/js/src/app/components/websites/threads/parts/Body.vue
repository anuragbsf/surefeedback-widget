<template>
  <div
    class="
      ph-comment-wrapper
      ph-text-gray-700
      ph-relative
      ph-overflow-hidden
      ph-antialiased
    "
  >
    <div
      class="ph-comment-content ph-bg-white ph-rounded-sm ph-shadow ph-p-10"
      style="margin: 2px"
    >
      <div class="ph-comment-header ph-flex ph-justify-between ph-mb-6">
        <div class="ph-comment-header-left ph-flex ph-items-center ph-z-50" ref="header-left">
          <!-- <Resolve v-if="!thread.isNew" :thread="thread"></Resolve> -->
        </div>

        <div
          class="ph-comment-header-right ph-flex ph-items-center ph-z-50"
          ref="header-right"
        >

        <Status  v-if="!isNewThread" :thread="thread"> </Status>
        
          <DetailsDrop
            ref="details"
            class="ph-p-2 ph-mr-1"
            :thread="thread"
            @trash="$emit('trash')"
          ></DetailsDrop>
          <Assign ref="assign" :thread="thread"></Assign>

          <i
            data-cy="close"
            class="ph-p-2 ph-cursor-pointer"
            @click.stop.prevent="$emit('close')"
          >
            <!--prettyhtml-ignore-->
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="feather feather-x"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </i>
        </div>
      </div>

      <div class="ph-mb-8 ph-relative" ref="comments">
        <div
          class="ph-util-loading-dots light ph-absolute ph-left-0 ph-w-full"
          style="top: -15px"
          v-if="fetching"
        >
          <div class="ph-util-loading-dots__items"></div>
        </div>
        <CommentsList
          ref="comments"
          @update:fetching="fetching = $event"
          :thread="thread"
          class="
            ph-task-body__comments
            ph-overflow-auto ph-scrollbar ph-pr-3 ph-overflow-x-hidden
          "
          style="max-height: 250px"
        ></CommentsList>
      </div>

      <div class="ph-comment-form ph-mb-6" ref="form">
        <slot name="form-before" />
        <Editor
          class="ph-bg-gray-200 ph-p-4"
          ref="editor"
          data-cy="editor"
          :isMobile="windowWidth < 780"
          :content.sync="content"
          :members="members"
          :placeholder="__('Leave a comment', 'project-huddle')"
        >
          <template v-slot:footer-right>
            <Mention class="ph-cursor-pointer ph-p-1" ref="mention"></Mention>
            <PrivateComment
              v-if="!isNewThread && is_accessible()"
              :thread="thread"
            ></PrivateComment>
          </template>
        </Editor>
        <slot name="form-after" />
      </div>

      <div
        class="ph-comment-submit ph-flex ph-items-center ph-justify-between"
        ref="submit-controls"
      >
        <ph-button
          class="ph-button submit-comment"
          data-cy="submit"
          :class="{ 'ph-bg-gray-900': disabled, 'ph-bg-primary': !disabled }"
          :disabled="disabled"
          @click.native.prevent="submit"
          >{{ __("Add Comment", "project-huddle") }}</ph-button
        >

        <Members :thread="thread"></Members>
      </div>
    </div>
  </div>
</template>

<script>
import Resolve from "@app/components/websites/threads/parts/Resolve";
import PrivateComment from "@app/components/websites/threads/parts/PrivateComment";
import Status from "@app/components/websites/threads/parts/Status";
import Button from "@app/components/ui/shared/Button";
import DetailsDrop from "@app/components/websites/threads/parts/DetailsDrop";
import Assign from "@app/components/websites/shared/Assign";
import Editor from "@app/components/ui/shared/Editor";
import CommentItem from "@app/components/ui/shared/Comment";
import CommentItemMinimal from "@app/components/ui/shared/CommentMinimal";
import Members from "@app/components/websites/threads/parts/Members";
import Mention from "@app/components/threads/mention-icon";
import CommentsList from "./CommentsList";

import User from "@models/User";
import Thread from "@models/WebsiteThread";
import Comment from "@models/Comment";
import Media from "@models/Media";

import show from "../mixins/thread-show";
import content from "../mixins/thread-new-content";
import disabled from "../mixins/thread-disabled";
import windowWidth from "@app/components/websites/mixins/windowWidth";
import { getAccessToken } from "@app/store/ajax/ph-fetch-jwt";
import { EventBus } from "@app/utility/event-bus";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "thread.body",

  mixins: [show, content, disabled, windowWidth],

  props: {
    thread: Object,
  },

  components: {
    "ph-button": Button,
    Resolve,
    Assign,
    DetailsDrop,
    Editor,
    CommentsList,
    Members,
    Mention,
    PrivateComment,
    Status
  },

  data() {
    return {
      cancelHide: false,
      pages: 1,
      total: 0,
      page: 1,
      submitting: false,
      fetching: false,
      previousContent: "",
      isNewThread: false,
    };
  },

  computed: {
    contentIsEmpty() {
      return !this.content || this.content === "<p></p>";
    },

    members() {
      return User.all();
    },
  },

  mounted() {
    this.isNewThread = this.thread.isNew;
    this.show && this.focus(); 
    EventBus.$emit("show-resolved-thread", this.thread.resolved); 
  },

  methods: {
    async addComment() {
      return await Comment.insert({
        data: ph.hooks.applyFilters(
          "ph_new_comment_data",
          {
            author_name: this.$store.state.entities.users.me.name,
            content: {
              rendered: this.content,
            },
            author: this.$store.state.entities.users.me.id,
            post: this.thread.id,
            author_avatar_urls: this.$store.state.entities.users.me.avatar_urls,
            type: "comment",
            is_private: this.thread.is_private,
          },
          this
        ),
      });
    },

    async submit() {
      if (this.contentIsEmpty) {
        return;
      }

      // refocus
      this.$nextTick(this.focus);

      // add comment
      let entities = await this.addComment();

      // cache previous content
      this.previousContent = this.content;
      this.content = "";

      this.submitting = true;
      this.thread.isNew
        ? this.saveThread()
        : this.saveComment(entities.comments[0]);
    },

    saveThread() {
      this.disabled = true;
      Thread.dispatch("post", this.thread)
        .catch((error) => {
          error === "register" &&
            ph.store.commit("ui/SET_DIALOG", {
              name: "register",
              success: async () => {
                await getAccessToken();
                return this.submit();
              },
            });
          Comment.delete(this.thread.comments[0].$id);
          this.$refs.editor.setContent(this.previousContent);
        })
        .finally(() => (this.disabled = false));
    },

    saveComment(comment) {
      this.disabled = true;
      comment.is_private = this.thread.is_private;
      Comment.dispatch("post", comment)
        .catch((error) => {
          error === "register" &&
            ph.store.commit("ui/SET_DIALOG", {
              name: "register",
              success: async () => {
                await getAccessToken();
                return this.submit();
              },
            });
          Comment.delete(comment.$id);
          this.$refs.editor.setContent(this.previousContent);
        })
        .finally(() => (this.disabled = false));
    },

    focus() {
      this.$refs.editor.focus();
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

    check_access() {
      let ph_auth_user = localStorage.getItem("ph_authorization");
      let ph_auth_user_role = localStorage.getItem("ph_user_role");
      let ph_accessible = parseInt( PH_Settings.comments_status_role_access );
      let all_access = ( "" !== PH_Settings.get_comments_status_access ) ? parseInt(PH_Settings.get_comments_status_access) : false;
      let dashboard_user_role = PH_Settings.current_user_role;
      
      if( ph_accessible || ! all_access) {
        return true;
      }
      
      var accessible = PH_Settings.comments_status_access;

      if ( ph_auth_user == null && ( ph_auth_user_role === null || ph_auth_user_role === undefined ) ) {
        if ( dashboard_user_role !== null && dashboard_user_role !== undefined && Array.isArray( dashboard_user_role ) && dashboard_user_role.length > 0 ) {
          // Normalize each role in the array
          const normalizedRoles = dashboard_user_role.map( role => {
            return /\s/.test(role) ? role.split(" ").join("_").toLowerCase() : role.toLowerCase();
          });

          // Check if any normalized role is included in the accessible array
          if (normalizedRoles.some(role => accessible.includes(role))) {
            return true;
          }
        }
      } else if( ph_auth_user !== null) {

        if (/\s/.test(ph_auth_user_role)) {
          ph_auth_user_role = ph_auth_user_role
            .split(" ")
            .join("_")
            .toLowerCase();
          if (ph_auth_user_role === "project_administrator") {
            ph_auth_user_role = "project_admin";
          }
        } else {
          ph_auth_user_role = ph_auth_user_role.toLowerCase();
        }
        if (accessible.includes(ph_auth_user_role)) {
          return true;
        }
        return false;
      }
      return false;
    },
  }
});
</script>
