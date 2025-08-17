<template>
  <Tooltip :position="position" class="ph-text-sm ph-text-gray-700 ph-leading-none">
    <template #reference>
      <span>{{ humanTime(time_gmt) }}</span>
    </template>
    {{ localTime(time_gmt)}}
  </Tooltip>
</template>

<script>
import time from "@app/mixins/time";
import Tooltip from "@app/components/ui/shared/Tooltip";
export default {
  mixins: [time],
  components: {
    Tooltip
  },
  props: {
    time_gmt: String,
    position: {
      type: String,
      default: "top left"
    }
  }
};
</script>