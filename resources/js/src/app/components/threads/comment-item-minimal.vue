<template>
  <div class="ph-comment-item is-minimal">
    <div class="ph-comment-item__content">
      <div class="ph-comment-item__date">
        <ph-tooltip
          class="item"
          effect="dark"
          :content="localTime(comment.date_gmt)"
          placement="top"
        >
          <span>{{ humanTime(comment.date_gmt) }}</span>
        </ph-tooltip>
      </div>
      <div class="ph-comment-item__text" v-html="comment.content.rendered"></div>
    </div>
  </div>
</template>

<script>
import _get from "lodash.get";
import time from "@app/mixins/time";
import { Tooltip } from "element-ui";

export default {
  mixins: [time],

  data() {
    return {
      edit: false
    };
  },

  components: {
    "ph-tooltip": Tooltip
  },

  props: {
    comment: Object
  },

  computed: {
    user() {
      return {
        name: _get(this, "comment.author_name") || "User",
        avatar_urls: _get(this, "comment.author_avatar_urls")
      };
    }
  }
};
</script>

<style lang="scss">
@import "@sass/global/_mixins.scss";
.ph-comment-item {
  padding: 0 20px 25px 0;
  word-break: break-word;
  position: relative;
  margin-right: 15px;
  font-size: 14px;
  line-height: 1.4em;
  display: flex;

  &__content {
    flex: 1 1 auto;
  }

  &.is-minimal {
    padding-bottom: 8px;
    .ph-comment-item__content {
      display: flex;
    }

    + .ph-comment-item:not(.is-minimal) {
      margin-top: 20px;
    }
  }

  &__controls {
    flex: 0 0 auto;
    opacity: 0;
    transition: opacity 0.35s ease;

    .ph-icon {
      color: #51595f;
      display: inline-block;
      width: 18px;
      height: 25px;
      line-height: 25px;
      text-align: center;
      cursor: pointer;
      opacity: 0.4;
      font-size: 14px;
    }
  }

  &:hover .ph-comment-item__controls {
    opacity: 1;
  }

  &__date {
    color: #b1b1b1;
    font-size: 12px;
    line-height: 20px;
    display: inline-block;
    flex: 0 1 45px;
    text-align: right;
    margin-right: 5px;
  }

  &__text {
    color: #9c9c9c;
  }
}
</style>