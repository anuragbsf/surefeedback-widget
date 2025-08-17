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
      <div>
        <strong>{{comment.author_name}}</strong>
        <template v-if="isOnPage">{{ sprintf( __("%s this page.", "project-huddle"),resolved) }}</template>
        <template v-else>{{ sprintf( __("%s a page.", "project-huddle"),resolved) }}</template>
        <div
          class="ph-my-2 ph-p-4 ph-rounded"
          :class="comment.approval ? 'ph-text-green-700 ph-bg-green-100' : 'ph-text-gray-800 ph-bg-gray-100'"
        >
          <div class="ph-font-bold ph-truncate ph-mb-1 ph-block">{{ pageTitle }}</div>
          <div class="ph-opacity-75 ph-block ph-truncate">{{ pageURL }}</div>
        </div>
        <Controls class="ph-mt-2" :comment="comment" />
      </div>
    </template>
  </TimelineItem>
</template>

<script>
import time from "@app/mixins/time";
import currentPage from "@app/components/websites/mixins/currentPage";
import Tooltip from "@app/components/ui/shared/Tooltip";
import TimelineItem from "@app/components/ui/timeline/TimelineItem";
import Controls from "../Controls";
import Page from "@models/Page";
import comment from "../mixins/comment";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "panel.activity.item.approveActivity",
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
    resolved() {
      return this.comment.approval
        ? this.__("approved", "project-huddle")
        : this.__("unapproved", "project-huddle");
    },
    page() {
      return Page.find(this.comment.post);
    },
    pageTitle() {
      return this?.page?.title?.rendered;
    },
    pageURL() {
      return this?.page?.page_url;
    }
  }
});
</script>