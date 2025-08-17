<template>
  <div class="ph-h-full ph-flex ph-flex-col">
    <div
      class="ph-panel-subheading ph-bg-gray-100 ph-py-3 ph-px-12 ph-flex ph-justify-between ph-border-b ph-border-gray-200"
      style="font-size: 12px; z-index: 2001"
    >
      <div>
        <ActivityAuthorFilter class="ph-z-50" tooltipPosition="bottom left" />
      </div>
      <div class="ph-flex ph-items-center">
        <ActivityImageFilter class="ph-z-50 ph-mr-4" />
        <ActivityTypeFilter class="ph-z-50" />
      </div>
    </div>

    <transition-group
      tag="div"
      ref="container"
      @scroll.native="scroll"
      v-loading="loading"
      class="ph-flex-1 ph-overflow-x-hidden ph-overflow-y-auto ph-scrollbar-min-darker"
      name="ph-shuffle-list"
      v-keep-scroll-position
    >
      <component
        :is="type(comment)"
        v-for="comment in activity"
        :comment="comment"
        :id="comment.id"
        :key="comment.id"
      />
    </transition-group>

    <div
      class="ph-text-gray-500 ph-relative ph-h-full ph-flex ph-items-center ph-justify-center"
      v-if="!loading && activity.length < 1"
    >
      {{ __("No activity", "project-huddle") }}
    </div>

    <div class="ph-util-loading-dots light ph-w-full ph-py-6" v-if="fetching">
      <div class="ph-util-loading-dots__items"></div>
    </div>
  </div>
</template>

<script>
import Activity from "@models/Activity";
import ImageApprove from "./comments/item/ApproveActivity";
import ProjectApprove from "./comments/project/ApproveActivity";
import Thread from "./comments/thread/CommentActivity";
import Assign from "./comments/thread/AssignActivity";
import ThreadApprove from "./comments/thread/ApproveActivity";

import ActivityImageFilter from "./parts/ActivityImageFilter";
import ActivityTypeFilter from "./parts/ActivityTypeFilter";
import ActivityAuthorFilter from "./parts/ActivityAuthorFilter";

import { get, call } from "vuex-pathify";

import saveScroll from "../../mixins/save-scroll-position";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "panel.activity.ActivityList",

  mixins: [saveScroll],

  components: {
    ThreadApprove,
    ImageApprove,
    ActivityImageFilter,
    ActivityTypeFilter,
    ActivityAuthorFilter,
    ProjectApprove,
    Thread,
    Assign,
  },

  props: {
    position: Number,
  },

  mounted() {
    if (!this.activity.length) {
      this.fetch();
    }
  },

  computed: {
    loading: get("entities/activity/loading"),
    fetching: get("entities/activity/fetching"),
    activity() {
      return Activity.query().orderBy("date_gmt", "desc").get();
    },
  },

  methods: {
    fetch: call("entities/activity/fetch"),
    more: call("entities/activity/more"),
    type(comment) {
      switch (comment.type) {
        case "ph_approval":
          switch (comment.post_type) {
            case "ph-project":
              return ProjectApprove;
              break;
            case "project_image":
              return ImageApprove;
              break;
            case "ph_comment_location":
              return ThreadApprove;
              break;
          }
          break;
        case "ph_assign":
          return Assign;
          break;
        default:
          return Thread;
          break;
      }
    },
    scroll(e) {
      if (this.fetching) {
        return;
      }
      this.$emit("scroll", e);
      let pos =
        e.target.scrollHeight - e.target.offsetHeight - e.target.scrollTop;
      if (pos <= 200) {
        this.more();
      }
    },
  },
});
</script>