<template>
  <TimelineItem class="ph-timeline-event__is-comment">
    <template #label>
      <img :src="comment.author_avatar_urls[96]" />
    </template>

    <template #icon>
      <CommentIcon class="ph-timeline-event__comment-icon">+</CommentIcon>
    </template>

    <template #summary>
      <div v-html="summary"></div>
    </template>

    <template #summary-meta>
      <Popover
        :width="100"
        placement="right"
        trigger="hover"
        v-if="image && (image.type === 'image' || image.type === 'pdf')"
      >
        <ItemBackgroundImage :id="image.id"></ItemBackgroundImage>

        <a
          :href="image.link"
          slot="reference"
          style="margin-bottom: 10px"
          v-html="projectDetails"
        ></a>
      </Popover>

      <a
        :href="image.link"
        v-else-if="image"
        style="margin-bottom: 10px"
        v-html="projectDetails"
      ></a>
    </template>

    <template #date>
      <Tooltip
        class="item"
        effect="dark"
        :content="localTime(comment.date_gmt)"
        placement="top"
      >
        <span class="ph-timeline-event__time">{{
          humanTime(comment.date_gmt)
        }}</span>
      </Tooltip>
    </template>

    <template #content>
      <div v-html="comment.content.rendered"></div>
    </template>

    <template #meta-left>
      <a :href="comment.link" class="ph-timeline-event__action">
        <Tooltip class="item" effect="dark" placement="top">
          <template #content>
            {{ __("View Location", "project-huddle") }}
            <svg
              style="opacity: 0.5"
              xmlns="http://www.w3.org/2000/svg"
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="feather feather-arrow-right"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </template>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="feather feather-map-pin"
          >
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
        </Tooltip>
      </a>

      <div class="ph-timeline-event__action" @click="reply = !reply">
        <Tooltip class="item" effect="dark" placement="top">
          <template #content>{{
            __("Quick Reply", "project-huddle")
          }}</template>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="feather feather-corner-up-left"
          >
            <polyline points="9 14 4 9 9 4" />
            <path d="M20 20v-7a4 4 0 0 0-4-4H4" />
          </svg>
        </Tooltip>
      </div>
    </template>
    <template #meta>
      <transition name="el-fade-in">
        <Form class="ph-quick-reply" v-if="reply" v-loading="loading">
          <Editor
            :placeholder="__('Leave a comment', 'project-huddle')"
            ref="editor"
            :projectMembers="projectMembers"
            v-model="newCommentText"
          ></Editor>
          <FormItem>
            <Button type="primary" @click="submitReply">{{
              __("Add Comment", "project-huddle")
            }}</Button>
            <Button type="text" @click="reply = false">{{
              __("Cancel", "project-huddle")
            }}</Button>
          </FormItem>
        </Form>
      </transition>
    </template>
  </TimelineItem>
</template>

<script>
import Vue from "vue";
import { get } from "@app/utility/functions";
import time from "@app/mixins/time";
import Activity from "@app/store/models/Activity";
import TimelineItem from "@app/components/activity/base/timeline-item.vue";
import CommentIcon from "@app/components/ui/comment-icon.vue";
import ItemBackgroundImage from "@app/components/images/image-background-image.vue";
import {
  Tooltip,
  Popover,
  Form,
  FormItem,
  Button,
} from "element-ui";

import phAjax from "@app/store/ajax/ph-ajax";
import Editor from "@app/components/ui/AdminEditor";

export default {
  mixins: [time],

  props: ["comment"],

  data() {
    return {
      reply: false,
      newCommentText: "",
      loading: false,
      editorOption: {
        modules: {
          toolbar: [
            "bold",
            "italic",
            "blockquote",
            "code-block",
            "link",
            { list: "ordered" },
            { list: "bullet" },
          ],
        },
        formats: [
          "bold",
          "italic",
          "blockquote",
          "code-block",
          "link",
          "list",
          "code",
          "image",
        ],
        placeholder: this.__("Leave A Comment", "project-huddle"),
        theme: "bubble",
      },
    };
  },

  components: {
    Button,
    CommentIcon,
    Editor,
    ItemBackgroundImage,
    TimelineItem,
    Popover,
    Tooltip,
    Form,
    FormItem
  },

  computed: {
    thread() {
      return get(["_embedded", "up", 0], this.comment);
    },

    projectMembers() {
      return get(["_embedded", "project", 0, "users"], this.comment);
    },

    itemName() {
      return (
        get(["_embedded", "item", 0, "title", "rendered"], this.comment) ||
        this.__("Untitled", "project-huddle")
      );
    },

    image() {
      return get(["comment", "_embedded", "item", 0], this);
    },

    projectName() {
      return (
        get(["_embedded", "project", 0, "title", "rendered"], this.comment) ||
        this.__("Untitled", "project-huddle")
      );
    },

    projectDetails() {
      return this.sprintf(
        this.__("on %1s | %2s", "project-huddle"),
        this.itemName,
        this.projectName
      );
    },

    summary() {
      if( this.comment.is_private ) {
        return this.sprintf(
          this.__("%1s left a private comment.%2s", "project-huddle"),
          this.comment.author_name,
          "<svg id='Layer_1' style='width: 14px; margin-bottom: -2px; margin-left: 5px;' version='1.1' viewBox='0 0 64 64' xml:space='preserve' xmlns='http://www.w3.org/2000/svg'><g><g id='Icon-Lock' transform='translate(284.000000, 430.000000)'><path d='M-237.7-401.3h-3v-6.4c0-6.2-5.1-11.3-11.3-11.3c-6.2,0-11.3,5.1-11.3,11.3v6.4h-3v-6.4 c0-7.9,6.4-14.3,14.3-14.3s14.3,6.4,14.3,14.3V-401.3' id='Fill-66'/><path d='M-239.2-374.1h-25.6c-2.6,0-4.8-2.2-4.8-4.8v-19.2c0-2.6,2.2-4.8,4.8-4.8h25.6 c2.6,0,4.8,2.2,4.8,4.8v19.2C-234.4-376.2-236.6-374.1-239.2-374.1L-239.2-374.1z M-264.8-399.7c-0.9,0-1.6,0.7-1.6,1.6v19.2 c0,0.9,0.7,1.6,1.6,1.6h25.6c0.9,0,1.6-0.7,1.6-1.6v-19.2c0-0.9-0.7-1.6-1.6-1.6H-264.8L-264.8-399.7z' id='Fill-67'/><path d='M-248.8-393.3c0,1.8-1.4,3.2-3.2,3.2s-3.2-1.4-3.2-3.2s1.4-3.2,3.2-3.2S-248.8-395-248.8-393.3' id='Fill-68'/><polyline id='Fill-69' points='-251.2,-393.3 -252.8,-393.3 -254.4,-383.7 -249.6,-383.7 -251.2,-393.3'/></g></g></svg>",
          "<a href='" +
            this.comment.link +
            "' class='ph-user'>" +
            this.itemName +
            "</a>"
        );
      }

      return this.sprintf(
        this.__("%1s left a comment.", "project-huddle"),
        this.comment.author_name,
        "<a href='" +
          this.comment.link +
          "' class='ph-user'>" +
          this.itemName +
          "</a>"
      );
     
    },

    editor() {
      return this.$refs.editor.editor;
    },
  },

  watch: {
    reply(val) {
      if (!val) {
        return;
      }

      _.defer(() => {
        this.editor.focus();
      });
    },
  },

  methods: {
    submitReply() {
      let newURL = get(["comment", "_links", "collection", 0, "href"], this);

      if (!newURL) {
        Vue.prototype.$message.error(
          this.__("Hmmm... something went wrong.", "project-huddle")
        );
      }

      this.loading = true;

      jQuery.ajax(
        _.defaults(
          {
            url: newURL + "?_embed=true",
            method: "POST",
            data: {
              post: this.thread.id,
              content: this.newCommentText,
            },
            success: (data, textStatus, request) => {
              Activity.insert({
                data,
              });
              this.loading = false;
              this.newCommentText = "";
              this.reply = false;
              Vue.prototype.$message({
                message: this.__("Comment reply added!", "project-huddle"),
                type: "success",
              });
            },
            error: (a, b, c) => {
              Vue.prototype.$message.error(
                this.__("Hmmm... something went wrong.", "project-huddle")
              );
            },
          },
          phAjax
        )
      );
    },
  },
};
</script>

<style lang="scss">
@import "@sass/global/_editor.scss";
.ql-bubble .ql-tooltip {
  z-index: 2;
}
.ph-timeline-event {
  &__is-comment {
    .ph-timeline-event__summary {
      color: var(--ph-accent-color, #4353ff);
    }
  }

  &__comment-icon.ph-comment-count-icon {
    padding: 2px 4px;
    line-height: 9px;
  }
}
.ph-quick-reply {
  width: 100%;
  display: block;

  textarea {
    margin: 1em 0;
  }

  .editor__content {
    background: #f8f8f8;
    margin: 1em 0;
    padding: 1.5em;
  }
}
</style>
