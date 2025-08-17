<template>
  <div>
    <div class="activity-item" :class="comment.type" v-if="comment.type == 'ph_approval'">
      <div class="activity-item__header">
        <img class="activity-item__avatar" :src="comment.author_avatar_urls[24]" />

        <div class="activity-item__minimal-content" v-if="commentContent">{{ commentContent }}</div>
        <div class="activity-item__minimal-content" v-else v-html="comment.content.rendered"></div>

        <Tooltip effect="dark" :content="localTime(comment.date_gmt)" placement="top">
          <div class="activity-item__time">{{ humanTime(comment.date_gmt) }}</div>
        </Tooltip>
      </div>

      <a :href="comment.link" target="_blank" class="activity-item__link"></a>
    </div>

    <div class="activity-item" :class="comment.type" v-else>
      <div class="activity-item__header">
        <img class="activity-item__avatar" :src="comment.author_avatar_urls[24]" />
        <div class="activity-item__author-time">
          <span class="activity-item__name">{{ comment.author_name }}</span>
          <Tooltip effect="dark" :content="localTime(comment.date_gmt)" placement="top">
            <div class="activity-item__time">{{ humanTime(comment.date_gmt) }}</div>
          </Tooltip>
          <PrivateIcon class="activity-item__private" :comment="comment" />
        </div>
      </div>

      <div class="activity-item__content" v-html="filteredContent"></div>

      <a :href="comment.link" class="activity-item__link"></a>
    </div>
  </div>
</template>

<script>
import time from "@app/mixins/time";
import hooks from "@app/utility/hooks.js";
import { __ } from "@wordpress/i18n";
import _get from "lodash.get";
import { Tooltip } from "element-ui";
import PrivateIcon from "@app/components/ui/shared/PrivateIcon";

export default hooks.applyFilters("ph.components.activity-item", {
  mixins: [time],
  props: ["comment"],

  components: {
    Tooltip,
    PrivateIcon
  },

  computed: {
    filteredContent: function() {
      return this.comment.content.rendered.replace("<p></p>", "");
    },

    commentText() {
      return _get(this, "comment.content.rendered") || this.minimalText;
    },

    itemContent() {
      if (_get(this, "comment.type") === "ph_approval") {
        return sprintf(
          __("%1s %2s a conversation thread.", "project-huddle"),
          this.comment.author_name,
          this.approvalText
        );
      }
    },

    resolveText: function() {
      return this.comment.approval
        ? __("resolved", "project-huddle")
        : __("unresolved", "project-huddle");
    },

    approvalText: function() {
      return this.comment.approval
        ? __("approved", "project-huddle")
        : __("unapproved", "project-huddle");
    },

    commentContent: function() {
      switch (this.comment.comment_post_type) {
        case "ph_comment_location":
        case "phw_comment_loc":
        case "thread":
          return sprintf(
            __("%1s %2s a conversation thread.", "project-huddle"),
            this.comment.author_name,
            this.resolveText
          );
          break;
        case "ph-webpage":
          return sprintf(
            __("%1s %2s a page.", "project-huddle"),
            this.comment.author_name,
            this.approvalText
          );
        case "project_image":
          return sprintf(
            __("%1s %2s an image.", "project-huddle"),
            this.comment.author_name,
            this.approvalText
          );
          break;
        case "ph-website":
        case "ph-project":
        case "project":
          return sprintf(
            __("%1s %2s the project.", "project-huddle"),
            this.comment.author_name,
            this.approvalText
          );
          break;
        default:
          return false;
          break;
      }
    }
  },

  methods: {
    threadPostType(comment) {
      return (
        comment.post_type == "ph_comment_location" ||
        comment.post_type == "phw_comment_loc"
      );
    },
    itemPostType(comment) {
      return (
        comment.post_type == "ph-webpage" ||
        comment.post_type == "project_image"
      );
    },
    projectPostType(comment) {
      return (
        comment.post_type == "ph-website" || comment.post_type == "ph-project"
      );
    }
  }
});
</script>

<style lang="scss">
$bubble-color: #f6f6f6;

.activity-item {
  padding: 12px 12px 8px 12px;
  background: $bubble-color;
  border: 1px solid transparent;
  margin-bottom: 10px;
  border-radius: 3px;
  position: relative;
  transition: background 0.35s ease, border 0.35s ease, box-shadow 0.35s ease;

  &__minimal-content {
    margin-right: 10px;
  }

  &__content {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;

    p {
      margin: 0.5em 0;
    }

    img {
      max-width: 100% !important;
      height: auto !important;
    }

    > *:not(:first-child) {
      display: none;
    }
  }

  &.ph_approval {
    background: transparent;
  }

  &.ph_comment {
    &:after {
      content: "";
      position: absolute;
      bottom: 1px;
      left: 50%;
      width: 0;
      height: 0;
      border: 7px solid transparent;
      border-top-color: $bubble-color;
      border-bottom: 0;
      margin-left: -7px;
      margin-bottom: -7px;
    }

    &:before {
      content: "";
      position: absolute;
      bottom: -1px;
      opacity: 0;
      left: 50%;
      width: 0;
      height: 0;
      border: 7px solid transparent;
      border-top-color: rgba(0, 0, 0, 0.1);
      border-bottom: 0;
      margin-left: -7px;
      margin-bottom: -7px;
      transition: opacity 0.35s ease;
    }

    &:hover {
      &:before {
        opacity: 1;
      }
    }
  }

  &:hover {
    border-color: #dcdcdc;
    box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
  }

  &__header {
    display: flex;
    flex-wrap: nowrap;
    align-items: flex-start;
    font-size: 12px;
  }

  &__author-time {
    display: flex;
    align-items: center;
  }

  &__avatar {
    margin-right: 8px;
    margin-left: 0;
    border-radius: 999px;
    flex: 0 0 auto;
  }

  &__name {
    font-weight: bold;
    color: #222;
    margin-right: 5px;
    margin-top: 5px;
    margin-bottom: 5px;
    white-space: nowrap;
  }

  &__private {
    padding-left: 8px;
    line-height: 1em;
  }

  &__time {
    color: #999;
    position: relative;
    z-index: 2;
  }

  &__link {
    position: absolute;
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
    z-index: 1;
  }
}
</style>