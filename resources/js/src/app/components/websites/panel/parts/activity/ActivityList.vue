<template>
  <div v-loading="loading" ref="container" @scroll="scroll">
    <component
      :is="type(comment)"
      v-for="comment in activity"
      :comment="comment"
      :id="comment.id"
      :key="comment.id"
    />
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
import PageApprove from "./comments/item/ApproveActivity";
import ProjectApprove from "./comments/project/ApproveActivity";
import Thread from "./comments/thread/CommentActivity";
import Assign from "./comments/thread/AssignActivity";
import ThreadApprove from "./comments/thread/ApproveActivity";
let { registerComponent } = ph.components;

export default registerComponent({
  name: "panel.activity.ActivityList",

  components: {
    ThreadApprove,
    PageApprove,
    ProjectApprove,
    Thread,
    Assign,
  },
  props: {
    position: Number,
  },
  mounted() {
    if (this.position) {
      jQuery(this.$el).scrollTop(this.position);
    }
    if (!this.activity.length) {
      this.fetch();
    }
  },
  computed: {
    loading() {
      return this.$store.state.entities.activity.loading;
    },
    fetching() {
      return this.$store.state.entities.activity.fetching;
    },
    activity() {
      return Activity.query().orderBy("date_gmt", "desc").get();
    },
  },
  methods: {
    fetch() {
      this.$store.dispatch("entities/activity/fetch");
    },
    more() {
      this.$store.dispatch("entities/activity/more");
    },
    type(comment) {
      switch (comment.type) {
        case "ph_approval":
          switch (comment.post_type) {
            case "ph-website":
              return ProjectApprove;
              break;
            case "ph-webpage":
              return PageApprove;
              break;
            case "phw_comment_loc":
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
    }
  },
});
</script>
