<template>
  <div class="ph-flex ph-flex-start ph-px-12">
    <div
      class="ph-w-16 ph-text-right ph-pr-8 ph-py-6 ph-text-sm ph-text-gray-600 ph-flex-shrink-0"
      style="margin-top: 4px"
    >
      <slot name="time">
        <TimelineDate :time_gmt="time_gmt" />
      </slot>
    </div>
    <div class="ph-w-full ph-border-l ph-border-gray-200 ph-px-8 ph-py-6 ph-relative">
      <div
        class="ph-absolute ph-w-4 ph-h-4 ph-rounded-full ph-bg-white"
        style="top:24px; left: -7px;"
      >
        <slot name="icon" />
      </div>
      <div>
        <slot name="content" />
      </div>
    </div>
  </div>
</template>

<script>
import TimelineDate from "./TimelineDate";
export default {
  components: { TimelineDate },
  props: {
    time_gmt: String
  },
};
</script>