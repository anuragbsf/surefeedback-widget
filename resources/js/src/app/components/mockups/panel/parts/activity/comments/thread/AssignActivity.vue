<template>
  <TimelineItem :time_gmt="comment.date_gmt">
    <template #icon>
      <div
        class="ph-bg-white ph-py-1 ph--my-1"
        :class="assignee ? 'ph-text-purple-500' : 'ph-text-yellow-500'"
      >
        <feather v-if="assignee" type="user-plus" size="16" stroke-width="3" />
        <feather v-else type="user-minus" size="16" stroke-width="3" />
      </div>
    </template>

    <template #content>
      <div>
        <template v-if="assignee">
          <strong>{{comment.author_name}}</strong>
          {{ sprintf( __("assigned %s to a task.", "project-huddle"),assignee) }}
        </template>
        <template v-else>
          <strong>{{comment.author_name}}</strong>
          {{ __("unassigned a task.", "project-huddle") }}
        </template>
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
import comment from "../mixins/comment";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "panel.activity.thread.assignActivity",
  mixins: [time, comment],
  components: {
    Tooltip,
    Controls,
    TimelineItem
  },
  props: {
    comment: Object
  },
  computed: {
    assignee() {
      return this?.comment?._embedded?.assigned?.[0]?.name;
    }
  }
});
</script>