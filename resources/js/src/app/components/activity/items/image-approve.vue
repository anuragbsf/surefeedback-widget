<template>
  <TimelineItem
    :class="{
      'ph-timeline-event__is-approved': comment.approval,
      'ph-timeline-event__is-unapproved': !comment.approval
    }"
  >
    <template v-slot:label>
      <img :src="comment.author_avatar_urls[96]" />
    </template>

    <template v-slot:icon>
      <i class="el-icon-success" v-if="comment.approval"></i>
      <i class="el-icon-info" v-else></i>
    </template>

    <template v-slot:summary>
      <div v-html="summary"></div>
    </template>

    <template slot="date">
      <Tooltip class="item" effect="dark" :content="localTime(comment.date_gmt)" placement="top">
        <span class="ph-timeline-event__time">{{ humanTime(comment.date_gmt) }}</span>
      </Tooltip>
    </template>

    <template v-slot:content>
      <a
        v-if="item && (item.type === 'image' || item.type === 'pdf')"
        :href="comment.link"
        v-loading="!loaded"
        class="ph-timeline-event__image"
      >
        <MockupImage :image="item" :loaded.sync="loaded" size="thumb" style="max-width: 100%" />
      </a>
    </template>
  </TimelineItem>
</template>

<script>
import TimelineItem from "@app/components/activity/base/timeline-item.vue";
import MockupImage from "@app/components/mockup-images/Image";
import { get } from "@app/utility/functions";
import { Tooltip } from "element-ui";
import time from "@app/mixins/time.js";
import Image from "@models/Image";
import Page from "@models/Page";

export default {
  mixins: [time],
  props: ["comment"],

  components: {
    Tooltip,
    TimelineItem,
    MockupImage
  },

  data() {
    return {
      loaded: false
    };
  },

  async mounted() {
    this.component.insertOrUpdate({ data: this.comment.embedded("item") });
  },

  computed: {
    component() {
      return this.comment?.parent_post_type === "project_image" ? Image : Page;
    },
    item() {
      return this.component.find(this.comment.post);
    },
    itemName() {
      return (
        get(["_embedded", "item", 0, "title", "rendered"], this.comment) ||
        this.__("Untitled", "project-huddle")
      );
    },

    projectName() {
      return (
        get(["_embedded", "project", 0, "title", "rendered"], this.comment) ||
        this.__("Untitled", "project-huddle")
      );
    },

    approvalText() {
      return this.comment.approval
        ? this.__("approved", "project-huddle")
        : this.__("unapproved", "project-huddle");
    },

    summary() {
      return this.sprintf(
        this.__('%1s %2s "%3s" in %4s', "project-huddle"),
        this.comment.author_name,
        this.approvalText,
        this.itemName,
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
