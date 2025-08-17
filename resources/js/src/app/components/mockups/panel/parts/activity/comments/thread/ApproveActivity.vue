<template>
  <TimelineItem :time_gmt="comment.date_gmt">
    <template #icon>
      <div
        class="ph-bg-white ph-py-1 ph--my-1"
        :class="comment.approval ? 'ph-text-green-500' : 'ph-text-gray-500'"
      >
        <feather type="check-circle" size="15" stroke-width="3" />
      </div>
    </template>

    <template #content>
      <div>
        <strong>{{comment.author_name}}</strong>
        {{ sprintf( __("%s a task.", "project-huddle"),resolved) }}
      </div>
      <div class="ph-mt-2 ph-text-gray-800 ph-bg-gray-100 ph-p-4 ph-rounded" v-html="content"></div>
      <Controls class="ph-mt-2" :comment="comment" />
    </template>
  </TimelineItem>
</template>

<script>
import time from "@app/mixins/time";
import Tooltip from "@app/components/ui/shared/Tooltip";
import Controls from "../Controls";

import TimelineItem from "@app/components/ui/timeline/TimelineItem";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "panel.activity.thread.approveActivity",
  mixins: [time],
  components: {
    Tooltip,
    Controls,
    TimelineItem
  },
  props: {
    comment: Object
  },
  computed: {
    resolved() {
      return this.comment.approval
        ? this.__("resolved", "project-huddle")
        : this.__("unresolved", "project-huddle");
    },
    content() {
      return this?.comment?._embedded?.up?.[0]?.content?.rendered;
    }
  }
});
</script>