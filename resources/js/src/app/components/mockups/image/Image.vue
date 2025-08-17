<template>
  <div
    @wheel="pinch"
    class="ph-project-scroll-container ph-grid ph-overflow-auto ph-h-full ph-select-none"
  >
    <div
      class="ph-mt-auto ph-mb-auto"
      ref="canvas"
      :class="[
      alignment === 'center' ? 'ph-mx-auto' : '', 
      alignment === 'right' ? 'ph-ml-auto' : '',
      alignment === 'left' ? 'ph-mr-auto': '']"
    >
      <div class="ph-relative">
        <ImageMedia
          data-cy="image-media"
          class="ph-mockup-comment-area"
          @click.native="clicked"
          style="cursor: crosshair;"
        />
        <ThreadItem v-for="thread in threads" :key="thread.$id" :thread="thread"></ThreadItem>
      </div>
      <transition name="ph-fade">
        <CursorTip element=".ph-mockup-comment-area" />
      </transition>
    </div>
  </div>
</template>

<script>
// models
import Thread from "@models/MockupThread";
import Image from "@models/Image";

// components
import ImageMedia from "./ImageMedia";
import ThreadItem from "@app/components/mockups/threads/Thread.vue";
import CursorTip from "@app/components/ui/CursorTip";

// functions
import { sync, get } from "vuex-pathify";
import _get from "lodash.get";
import Hammer from "hammerjs";

export default {
  components: {
    ImageMedia,
    ThreadItem,
    CursorTip
  },

  data() {
    return {
      draft: {},
      gestureScale: 1,
      position: {
        x: 0.5,
        y: 0.5
      }
    };
  },

  mounted() {
    this.scale = 1;
    this.grid = false;
    this.gestures();
  },

  hammertime: null,

  beforeDestroy() {
    this.$options.hammertime.off("pinchstart");
    this.$options.hammertime.off("pinch");
  },

  watch: {
    // keep scroll position on scale
    scale() {
      let scrollPercentageY =
        (this.$el.scrollTop + this.$el.clientHeight * this.position.y) /
        this.$el.scrollHeight;
      let scrollPercentageX =
        (this.$el.scrollLeft + this.$el.clientWidth * this.position.x) /
        this.$el.scrollWidth;

      scrollPercentageY = scrollPercentageY || this.position.y;
      scrollPercentageX = scrollPercentageX || this.position.x;

      this.$nextTick(() => {
        this.$el.scrollTop =
          this.$el.scrollHeight * scrollPercentageY -
          this.$el.clientHeight * this.position.y;
        this.$el.scrollLeft =
          this.$el.scrollWidth * scrollPercentageX -
          this.$el.clientWidth * this.position.x;
      });
    }
  },

  computed: {
    hideComments: sync("ui/hideComments"),
    fetching: sync("ui/fetching@comments"),
    showResolved: sync("ui/showResolved"),
    image: get("entities/images/current"),
    scale: sync("ui/scale"),
    grid: sync("ui/grid@open"),
    threads: get("entities/mockup-threads/filtered"),
    alignment() {
      return this.image?.options?.alignment;
    }
  },

  methods: {
    gestures() {
      // gestures
      this.$options.hammertime = new Hammer(this.$el, {
        touchAction: "pan-x pan-y",
        cssProps: {
          userSelect: "auto"
        }
      });

      // pinching
      this.$options.hammertime.get("pinch").set({ enable: true });
      this.$options.hammertime.on("pinchstart", e => {
        this.gestureScale = this.scale;
      });
      this.$options.hammertime.on("pinch", e => {
        this.scale = this.gestureScale * e.scale;
        this.position.x = e.center.x / window.innerWidth;
        this.position.y = e.center.y / window.innerHeight;
      });
    },

    /**
     * Add a new comment
     */
    async clicked(e) {
      e.preventDefault();
      e.stopImmediatePropagation();

      Thread.insert({
        data: {
          parent_id: this.image.id,
          project_id: ph.data.id,
          relativeX: e.layerX / this.$refs.canvas.clientWidth,
          relativeY: e.layerY / this.$refs.canvas.clientHeight
        }
      });

      return false;
    },

    /**
     * Pinch Zoom scale
     */
    pinch(e) {
      if (!this.project.zoom) {
        return;
      }

      if (e.ctrlKey) {
        e.preventDefault();
        this.position.x = e.pageX / window.innerWidth;
        this.position.y = e.pageY / window.innerHeight;
        this.scale = this.scale - (e.deltaY * (this.scale / 15)) / 8;
      }
    }

    // pinchGesture(e) {
    //   e.preventDefault();
    //   this.scale = this.gestureScale * e.scale;
    //   // console.log(e.scale);
    //   this.position.x = e.screenX / window.innerWidth;
    //   this.position.y = e.screenY / window.innerHeight;
    // },

    // pinchGestureStart(e) {
    //   e.preventDefault();
    //   this.gestureScale = this.scale;
    // }
  }
};
</script>