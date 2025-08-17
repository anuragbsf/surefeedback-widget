<template>
  <div class="ph-approval-badge">
    <Tooltip
      class="item"
      effect="dark"
      :content="lastApprovedText"
      :placement="placement"
      v-if="on && by"
    >
      <Tag :size="this.size" type="success" v-on:click="$emit('click')">Approved</Tag>
    </Tooltip>

    <Tag :size="this.size" type="success" v-on:click="$emit('click')" v-else>Approved</Tag>
  </div>
</template>

<script>
import { __, sprintf } from "@wordpress/i18n";
import time from "@app/utility/time.js";
import { Tag, Tooltip } from "element-ui";

export default {
  props: {
    on: {
      default: ""
    },
    by: {
      default: ""
    },
    size: {
      type: String,
      default: "small"
    },
    placement: {
      type: String,
      default: "top"
    }
  },

  components: {
    Tooltip,
    Tag
  },
  computed: {
    localTime() {
      return time(this.on + "+00:00");
    },
    lastApprovedText() {
      return (
        this.by &&
        sprintf(__("By %1s on %2s", "project-huddle"), this.by, this.localTime)
      );
    }
  }
};
</script>

<style>
.ph-approval-badge {
  cursor: pointer;
}
.el-tooltip__popper {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen,
    Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
}
</style>