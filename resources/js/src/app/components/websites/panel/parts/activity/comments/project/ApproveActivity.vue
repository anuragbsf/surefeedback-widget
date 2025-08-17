<template>
  <TimelineItem :time_gmt="comment.date_gmt">
    <template #icon>
      <div
        class="ph-bg-white ph-py-1 ph--my-1"
        :class="comment.approval ? 'ph-text-green-500' : 'ph-text-gray-500'"
      >
        <!--prettyhtml-ignore-->
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="feather feather-check-circle">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      </div>
    </template>
    <template #content>
      <div
        class="ph-mb-2 ph-p-4 ph-rounded ph-border-2"
        :class="comment.approval ? 'ph-text-green-700 ph-bg-green-100 ph-border-green-200' : 'ph-text-gray-800 ph-bg-gray-100 ph-border-gray-200'"
      >
        <strong>{{comment.author_name}}</strong>
        {{ sprintf( __("%s this project.", "project-huddle"),resolved) }}
      </div>
    </template>
  </TimelineItem>
</template>

<script>
import time from "@app/mixins/time";
import Tooltip from "@app/components/ui/shared/Tooltip";
import TimelineItem from "@app/components/ui/timeline/TimelineItem";
import comment from "../mixins/comment";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "panel.activity.project.approveActivity",
  mixins: [time, comment],
  components: {
    Tooltip,
    TimelineItem
  },
  props: {
    comment: Object
  },
  computed: {
    resolved() {
      return this.comment.approval
        ? this.__("approved", "project-huddle")
        : this.__("unapproved", "project-huddle");
    }
  }
});
</script>