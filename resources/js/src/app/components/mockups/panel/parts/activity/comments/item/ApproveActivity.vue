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
      <div class="ph-cursor-pointer" @click="navigate">
        <strong>{{comment.author_name}}</strong>
        {{ sprintf( __("%s an image.", "project-huddle"),resolved) }}
        <div
          class="ph-my-2 ph-p-4 ph-rounded"
          :class="comment.approval ? 'ph-text-green-700 ph-bg-green-100' : 'ph-text-gray-800 ph-bg-gray-100'"
        >
          <div class="ph-font-bold ph-truncate ph-mb-1 ph-block">{{ itemTitle }}</div>
          <MockupImage
            v-loading="!loaded"
            :image="image"
            :loaded.sync="loaded"
            size="thumb"
            class="ph-object-cover ph-h-64 ph-w-full ph-bg-dark-gray-700 ph-rounded-md ph-shadow-lg ph-overflow-hidden ph-max-w-full"
          />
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
import MockupImage from "@app/components/mockup-images/Image";
import Controls from "../Controls";
import Image from "@models/Image";
import comment from "../mixins/comment";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "panel.activity.item.approveActivity",
  mixins: [time, comment],
  components: {
    Tooltip,
    Controls,
    TimelineItem,
    MockupImage
  },
  data() {
    return {
      loaded: false
    };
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
    item() {
      return Image.find(this.comment.post);
    },
    itemTitle() {
      return this?.item?.title?.rendered;
    }
  },
  methods: {
    navigate() {
      this.$router.push({ name: "image", params: { slug: this.item.slug } });
    }
  }
});
</script>