<template>
  <Popover placement="top" trigger="hover" popper-class="ph-comment-status" width="250">
    <div class="ph-comment-status__body">
      <span class="ph-comment-status__progress-text">
        <Tag v-if="total" :type="tagStatus" size="mini">{{ resolveProgressText }}</Tag>
        <span class="ph-no-comments" v-else>No comments.</span>
      </span>

      <Progress
        class="ph-comment-status__progress-bar"
        :percentage="parseInt(percentage)"
        :show-text="false"
        :status="progressStatus"
      ></Progress>

      <span class="ph-comment-status__last-resolved-text" v-if="by" v-html="lastResolvedText"></span>
    </div>

    <div slot="reference">
      <slot name="reference">
        <TagStatus :total="total" :resolved="resolved"></TagStatus>
      </slot>
    </div>
  </Popover>
</template>

<script>
import Vue from "vue";
import time from "@app/utility/time.js";
import { __, sprintf } from "@wordpress/i18n";
import TagStatus from "@app/components/status/tag-status.vue";
import { Popover, Progress, Tag } from "element-ui";

export default Vue.extend({
  props: {
    total: {
      type: Number,
      default: 0
    },
    resolved: {
      type: Number,
      default: 0
    },
    on: {
      default: ""
    },
    by: {
      default: ""
    }
  },

  components: {
    TagStatus,
    Popover,
    Progress,
    Tag
  },

  computed: {
    unresolved() {
      return this.total - this.resolved;
    },
    percentage() {
      return this.total ? (this.resolved / this.total) * 100 : 0;
    },
    localTime() {
      return time(this.on + "+00:00");
    },
    isResolved() {
      return this.total > 0 && this.resolved == this.total ? true : false;
    },
    tagStatus() {
      return this.isResolved > 0 ? "success" : "info";
    },
    progressStatus() {
      return this.isResolved > 0 ? "success" : null;
    },
    lastResolvedText() {
      return (
        this.by &&
        sprintf(
          __("Last comment resolved by %1s on %2s.", "project-huddle"),
          "<strong>" + this.by + "</strong>",
          "<strong>" + this.localTime + "</strong>"
        )
      );
    },
    resolveProgressText() {
      return sprintf(
        __("%1s of %2s Conversations Resolved", "project-huddle"),
        this.resolved,
        this.total
      );
    }
  }
});
</script>

<style lang="scss">
.el-popover__reference {
  cursor: pointer;
}
.ph-comment-status__body {
  padding: 15px;

  > * {
    margin-bottom: 15px;
    display: block;

    &:last-child {
      margin-bottom: 0;
    }
  }
}
</style>
