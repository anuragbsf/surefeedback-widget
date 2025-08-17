<template>
  <div
    class="ph-image-tip"
    v-if="enabled && showing"
    :style="{top: top + 'px', left : left + 'px'}"
  >{{ __('Click to leave a comment.', 'project-huddle')}}</div>
</template>

<script>
import { get } from "vuex-pathify";
export default {
  computed: {
    enabled: get("ui/commentMode")
  },

  data() {
    return {
      canvas: {},
      left: -100,
      top: -100,
      showing: false
    };
  },

  props: ["element"],

  watch: {
    enabled(val) {
      if (val) {
        this.listen();
      } else {
        this.top = -100;
        this.left = -100;
        this.unlisten();
      }
    }
  },

  mounted() {
    this.canvas = this.element
      ? jQuery(this.element)
      : jQuery(this.$parent.$el);
    if (this.enabled) {
      this.listen();
    }
  },

  methods: {
    listen() {
      this.canvas.on("mousemove", this.track);
      this.canvas.on("mouseenter", this.show);
      this.canvas.on("mouseleave", this.hide);
    },

    unlisten() {
      this.canvas.off("mousemove", this.track);
      this.canvas.off("mouseenter", this.show);
      this.canvas.off("mouseleave", this.hide);
    },

    show() {
      this.showing = true;
    },

    hide() {
      this.showing = false;
    },

    track(e) {
      this.showing = true;
      this.left = e.pageX;
      this.top = e.pageY;
    }
  }
};
</script>