<template>
  <div v-if="comments && comments.length" ref="container" @scroll="scrollHandler">
    <slot>
      <template v-for="(comment, index) in comments">
        <CommentItemMinimal
          v-if="isMinimal(comment)"
          :key="comment.id"
          :comment="comment"
          class="last:ph-mb-0"
          :class="isMinimal(comments[index+1]) ? 'ph-mb-3': 'ph-mb-8'"
        />
        <CommentItem
          v-else
          :key="comment.id"
          :comment="comment"
          class="ph-mb-8 last:ph-mb-0"
        />
      </template>
    </slot>
  </div>
</template>

<script>
import CommentItem from "@app/components/ui/shared/Comment.vue";
import CommentItemMinimal from "@app/components/ui/shared/CommentMinimal.vue";
import LoadingDots from "@app/components/ui/loading-dots";

import _get from "lodash.get";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "shared.commentsList",
  props: {
    comments: Array,
    hasMore: Boolean,
    fetching: Boolean
  },

  components: {
    CommentItem,
    CommentItemMinimal,
    LoadingDots
  },

  mounted() {
    this.scrollBottom();
  },

  watch: {
    comments(val, prev) {
      // added and not fetching
      if (prev.length < val.length && !this.fetching) {
        this.$nextTick(() => {
          this.scrollBottom();
        });
      }
    }
  },

  methods: {
    scrollHandler(e) {
      if (e.target.scrollTop < 150) {
        this.$emit("top", e);
      }
    },

    scrollBottom() {
      this.$refs.container &&
        jQuery(this.$refs.container).scrollTop(
          this.$refs.container.scrollHeight
        );
    },

    isMinimal(comment) {
      return !_.contains(["ph_comment", "comment"], _get(comment, "type"));
    }
  }
});
</script>