<template>
  <TimelineItem>
    <template #time>
      <Badge :type="current ? 'info' :  ''">v{{number}}</Badge>
    </template>
    <template #icon>
      <div
        class="ph-rounded-full ph-border-2 ph-border-gray-300 ph-w-4 ph-h-4"
        :class="selected ? 'ph-border-primary' : 'ph-border-gray-300'"
      ></div>
    </template>
    <template #content>
      <div
        class="ph-text-lg ph-font-bold ph-select-none"
        :class="selected ? 'ph-text-primary' : 'ph-text-gray-700'"
      >{{ date }}</div>
      <div class="ph-text-gray-500">at {{ time }}</div>
    </template>
  </TimelineItem>
</template>
<script>
import Badge from "@app/components/ui/shared/Badge";
import TimelineItem from "@app/components/ui/timeline/TimelineItem";

import { date, time } from "@app/utility/time";

export default {
  components: {
    Badge,
    TimelineItem
  },
  props: {
    number: Number,
    version: Object,
    selected: Boolean,
    current: Boolean
  },
  computed: {
    date() {
      return date(this.version.date_gmt);
    },
    time() {
      return time(this.version.date_gmt);
    }
  }
};
</script>