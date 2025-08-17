<template>
  <TimelineItem
    :class="{
      'ph-timeline-event__is-resolved': commentColor == 'approval',
      'ph-timeline-event__is-unresolved': commentColor == 'unapproval',
      'ph-timeline-event__is-status': commentColor == 'status'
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

    <template v-slot:summary-meta>
      <Popover
        :width="100"
        placement="right"
        trigger="hover"
        v-if="image && (image.type === 'image' || image.type === 'pdf')"
      >
        <ItemBackgroundImage :id="image.id"></ItemBackgroundImage>

        <a :href="image.link" slot="reference" style="margin-bottom:10px" v-html="projectDetails"></a>
      </Popover>

      <a :href="image.link" v-else-if="image" style="margin-bottom:10px" v-html="projectDetails"></a>
    </template>

    <template v-slot:date>
      <Tooltip class="item" effect="dark" :content="localTime(comment.date_gmt)" placement="top">
        <span class="ph-timeline-event__time">{{ humanTime(comment.date_gmt) }}</span>
      </Tooltip>
    </template>

    <template v-slot:content>
      <div class="ph-timeline-event__quote">
        <div v-html="commentPreview"></div>
        <a :href="comment.link" class="ph-timeline-event__link-overlay"></a>
      </div>
    </template>
  </TimelineItem>
</template>

<script>
import Vue from "vue";
import { get } from "@app/utility/functions";
import time from "@app/mixins/time";

import TimelineItem from "@app/components/activity/base/timeline-item.vue";
import ItemBackgroundImage from "@app/components/images/image-background-image.vue";
import {
  Tooltip,
  Popover
} from "element-ui";

import phAjax from "@app/store/ajax/ph-ajax";

export default {
  mixins: [time],

  props: ["comment"],

  data() {
    return {
      newCommentText: "",
      loading: false,
      commentColor: null
    };
  },

  components: {
    ItemBackgroundImage,
    TimelineItem,
    Popover,
    Tooltip
  },

  mounted() {
    if(this.comment.approval) {
      this.commentColor = 'approval'
    } else {
      this.commentColor = 'unapproval'
    } 

    if(this.comment.type == 'ph_status') {
      this.comment.approval ?  this.commentColor = 'approval' 
      : this.commentColor = 'status'
    }
  },

  computed: {
    thread() {
      return get(["_embedded", "up", 0], this.comment);
    },

    itemName() {
      return (
        get(["_embedded", "item", 0, "title", "rendered"], this.comment) ||
        this.__("Untitled", "project-huddle")
      );
    },

    commentPreview() {
      return get(["_embedded", "up", 0, "content", "rendered"], this.comment);
    },

    pageURL() {
      return encodeURI(
        "https://s0.wordpress.com/mshots/v1/" + this.image.page_url
      );
    },

    image() {
      return get(["comment", "_embedded", "item", 0], this);
    },

    projectName() {
      return (
        get(["_embedded", "project", 0, "title", "rendered"], this.comment) ||
        this.__("Untitled", "project-huddle")
      );
    },

    projectDetails() {
      return this.sprintf(
        this.__("on %1s | %2s", "project-huddle"),
        this.itemName,
        this.projectName
      );
    },

    summary() {
      if(this.comment.type == 'ph_status') {
        return this.sprintf(
        this.comment.content.rendered
      );
      }
      return this.sprintf(
        this.__("%1s %2s a conversation.", "project-huddle"),
        this.comment.author_name,
        this.comment.approval 
          ? this.__("resolved", "project-huddle")
          : this.__("unresolved", "project-huddle")
      );
    }
  }
};
</script>

<style lang="scss">
@import "@app/ui/element-theme.scss";

.ph-timeline-event {
  &__is-resolved {
    .ph-timeline-event__summary {
      color: $--color-success;
    }
  }
  &__is-unresolved {
    .ph-timeline-event__summary {
      color: $--color-warning;
    }
  }
   &__is-status {
    .ph-timeline-event__summary {
      color: var(--ph-accent-color, #4353ff);
    }
  }

  &__quote {
    padding: 18px;
    background: #f3f3f3;
    border-radius: 4px;
    position: relative;

    &:after {
      content: "";
      position: absolute;
      bottom: -10px;
      left: 20px;
      border-width: 0 0 13px 13px;
      border-style: solid;
      border-color: transparent #f3f3f3;
      display: block;
      width: 0;
    }
  }

  &__link-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
  }

  .ph-timeline-event__summary strong{
    font-weight: 700;
    font-style: italic;
  }
}
</style>
