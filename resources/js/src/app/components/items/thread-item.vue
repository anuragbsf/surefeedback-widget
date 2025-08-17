<template>
  <a
    :href="thread.link"
    @click.prevent="maybeOpenPanel"
    class="ph-thread-item"
    :class="{ 'is-resolved': resolved }"
  >
    <span class="ph-thread-item__left">
      <span class="ph-thread-item__avatar-wrap">
        <div class="ph-thread-item__order-number" v-if="thread.menu_order">{{ thread.menu_order }}</div>
        <span class="ph-thread-item__avatar">
          <img :src="avatar" />
        </span>
      </span>

      <span class="ph-thread-item__content">
        <span class="ph-thread-item__author">
          {{ author }}
          <span class="ph-thread-item__date">
            <Tooltip
              class="ph-time-tooltip"
              effect="dark"
              :content="localTime(thread.date_gmt)"
              placement="top"
            >
              <span class="ph-thread-item__time">{{ humanTime(thread.date_gmt) }}</span>
            </Tooltip>
          </span>
        </span>
        <span v-html="content" class="ph-thread-item__text"></span>
      </span>
    </span>
    <span class="ph-thread-item__right">
      <Tooltip
        v-if="assignedName"
        effect="dark"
        :content="sprintf(__('Assigned to %s', 'project-huddle'), assignedName)"
        placement="top"
      >
        <div class="ph-thread-item__assigned-avatar">
          <img :src="assignedAvatar" />
        </div>
      </Tooltip>
      <Tooltip v-else effect="dark" :content="__('Unassigned', 'project-huddle')" placement="top">
        <div class="ph-thread-item__assigned-avatar">
          <div class="ph-thread-item__assigned-avatar--placeholder"></div>
        </div>
      </Tooltip>
      <Tooltip
        class="ph-time-tooltip"
        effect="dark"
        :content="
          sprintf(__('%s replies', 'project-huddle'), replies)
        "
        placement="top"
      >
        <CommentIcon>{{ replies }}</CommentIcon>
      </Tooltip>
    </span>
  </a>
</template>

<script>
import time from "@app/mixins/time";
import { EventBus } from "@app/utility/event-bus";
import { Tooltip } from "element-ui";
import CommentIcon from "@app/components/ui/comment-icon.vue";
import { get } from "@app/utility/functions";

export default {
  mixins: [time],

  props: ["thread", "resolved"],

  components: {
    Tooltip,
    CommentIcon
  },

  methods: {
    maybeOpenPanel(e) {
      let id = this.thread.id;

      if (!this.$router) {
        EventBus.$emit("open-task", id);
        return true;
      }

      this.$router.push({
        name: this.$route.meta.type + ":item:task",
        params: { taskId: id }
      });
      e.preventDefault();
      return false;
    }
  },

  computed: {
    // avatar
    avatar() {
      return get(["thread", "_embedded", "author", 0, "avatar_urls", 96], this);
    },
    
    replies() {
      var comments = this.thread.comments_count - 1;
      return comments == -1 ? 0 : comments;
    },

    author() {
      return get(["thread", "_embedded", "author", 0, "name"], this);
    },

    assignedName() {
      return get(["thread", "_embedded", "assigned", 0, "name"], this);
    },

    assignedAvatar() {
      return get(
        ["thread", "_embedded", "assigned", 0, "avatar_urls", 48],
        this
      );
    },

    // plain text content
    content() {
      let content = get(["thread", "content", "rendered"], this);
      return jQuery("<span/>")
        .html(content)
        .text();
    }
  }
};
</script>

<style lang="scss">
.ph-thread-item {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: #222;
  transition: background 0.35s ease;
  border-radius: 3px;
  padding: 0 0.5em;
  margin-bottom: 10px;
  text-decoration: none;
  border: none;

  .el-loading-spinner .circular {
    width: 20px;
    height: 20px;
  }

  &.is-resolved {
    .ph-thread-item__content {
      text-decoration: line-through;
    }

    .ph-thread-item__order-number {
      background: #5cb85c;
    }

    .ph-comment-count-icon {
      background: #5cb85c;

      &:after {
        border-color: transparent #5cb85c;
      }
    }
  }

  &__order-number {
    position: absolute;
    margin: 0;
    top: 50%;
    bottom: auto;
    right: auto;
    left: -9px;
    margin-top: -9px;
    opacity: 0;
    transition: opacity 0.35s ease;
    display: inline-block;
    min-width: 20px;
    height: 20px;
    border: 2px solid #fff;
    box-sizing: border-box;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    line-height: 16px;
    text-align: center;
    border-radius: 50%;
    color: #fff;
    font-size: 8px;
    font-weight: bold;
    background: var(--ph-accent-color);
    color: #fff;
  }

  &:hover {
    background: #f8f8f8;
    color: #222;
    border: none;
  }

  &:hover {
    .ph-thread-item__order-number {
      opacity: 1;
    }
  }

  &__avatar-wrap {
    position: relative;
  }

  &__avatar {
    width: 35px !important;
    height: 35px !important;
    border-radius: 999px;
    overflow: hidden;
    flex: 0 0 auto;
    display: block;
    background: #f3f3f3;

    img {
      display: block;
      max-width: 100% !important;
      height: auto !important;
    }
  }

  &__date {
    opacity: 0.5;
    font-weight: normal;
    font-size: 10px;
    margin: 0 0.5em;
  }

  &__author {
    white-space: nowrap;
    color: #222;
    font-weight: bold;
    line-height: 1em;
    margin-bottom: 0.15em;
  }

  &__assigned-avatar {
    width: 20px;
    overflow: hidden;
    border-radius: 999px;
    margin: 0 0.5em;

    img {
      display: block;
      max-width: 100% !important;
      height: auto !important;
    }

    &--placeholder {
      border: 1px dashed #dcdcdc;
      width: 18px;
      height: 18px;
      border-radius: 999px;
    }
  }

  &__content {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    opacity: 0.75;
    font-size: 13px;
  }

  &__author,
  &__text {
    display: block;
  }

  &__text {
    text-overflow: ellipsis;
    overflow: hidden;
  }

  &__left,
  &__right {
    display: flex;
    align-items: center;

    > * {
      margin: 0.5rem;
    }
  }

  &__left {
    align-items: flex-start;
    flex: 1 1 auto;
    overflow: hidden;
  }
  &__right {
    max-width: 25%;
    justify-content: flex-end;
    flex-wrap: nowrap;
    align-items: center;

    > :not(:last-child) {
      margin: 0.75rem;
    }
  }
}
</style>
