<template>
  <div
    class="ph-flex ph-flex ph-items-baseline ph-text-sm"
    v-if="comment.content"
  >
    <div class="ph-mr-5 ph-w-12 ph-flex ph-justify-end">
      <Tooltip class="ph-text-sm ph-text-gray-600" position="top left">
        <template #reference>
          <span>{{ humanTime(comment.date_gmt) }}</span>
        </template>
        {{ localTime(comment.date_gmt) }}
      </Tooltip>
    </div>

    <div
      class="ph-comment-item__text ph-text-gray-600"
      v-html="comment.content.rendered"
    ></div>
  </div>
</template>
<script>
import Tooltip from "@app/components/ui/shared/Tooltip";
import time from "@app/mixins/time";
import _get from "lodash.get";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "shared.commentMinimal",
  mixins: [time],
  props: {
    comment: Object,
    tooltipPosition: {
      type: String,
      default: "top",
    },
  },

  components: {
    Tooltip,
  },

  computed: {
    user() {
      return {
        name: _get(this, "comment.author_name") || "User",
        avatar_urls: _get(this, "comment.author_avatar_urls"),
      };
    },
  },
});
</script>