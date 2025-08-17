<template>
  <TimelineItem
    :class="{
      'ph-timeline-event__is-approved': comment.approval,
      'ph-timeline-event__is-unapproved': !comment.approval
    }"
  >
    <template slot="label">
      <img :src="comment.author_avatar_urls[96]" />
    </template>

    <template v-slot:icon>
      <i class="el-icon-success" v-if="comment.approval"></i>
      <i class="el-icon-info" v-else></i>
    </template>

    <template slot="summary">
      <div v-html="summary"></div>
    </template>

    <template slot="date">
      <Tooltip class="item" effect="dark" :content="localTime(comment.date_gmt)" placement="top">
        <span class="ph-timeline-event__time">{{ humanTime(comment.date_gmt) }}</span>
      </Tooltip>
    </template>

    <template v-slot:content>
      <a
        :href="comment.link"
        class="ph-timeline-event__image"
        v-if="project && project.type === 'ph-project'"
      >
        <MockupBackgroundImage :id="project.id"></MockupBackgroundImage>
      </a>
    </template>
  </TimelineItem>
</template>

<script>
import TimelineItem from "@app/components/activity/base/timeline-item.vue";
import MockupBackgroundImage from "@app/components/images/mockup-background-image.vue";
import { get } from "@app/utility/functions";
import { Tooltip } from "element-ui";
import time from "@app/mixins/time";

export default {
  mixins: [time],
  props: ["comment"],

  components: {
    Tooltip,
    TimelineItem,
    MockupBackgroundImage
  },

  computed: {
    itemName() {
      return (
        get(["_embedded", "item", 0, "title", "rendered"], this.comment) ||
        this.__("Untitled", "project-huddle")
      );
    },

    project() {
      return get(["_embedded", "project", 0], this.comment);
    },

    projectName() {
      return this.project && get(["title", "rendered"], this.project);
    },

    approvalText() {
      return this.comment.approval
        ? this.__("approved", "project-huddle")
        : this.__("unapproved", "project-huddle");
    },

    summary() {
      return this.sprintf(
        this.__('%1s %2s the project "%3s"', "project-huddle"),
        this.comment.author_name,
        this.approvalText,
        this.projectName
      );
    }
  }
};
</script>

<style lang="scss">
@import "@app/ui/element-theme.scss";
.ph-timeline-event {
  &__image {
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.05);
  }
  &__is-approved {
    .ph-timeline-event__summary {
      color: $--color-success;
    }
  }
  &__is-unapproved {
    .ph-timeline-event__summary {
      color: $--color-warning;
    }
  }
}
</style>
