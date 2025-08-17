This template controls the visibilty and positioning of the comment bubble.
Content is passed through.

<template>
  <div
    class="ph-comment-thread ph-absolute"
    :style="{
      left: x + '%',
      top: y + '%',
    }"
    :class="{
      'ph-active-dot': visible,
      'ph-z-40': visible,
      'ph-hover-dot': hovered,
      'ph-z-50': hovered,
      'ph-z-30': !hovered && !visible,
      'ph-right-overflow': bounds.right,
      'ph-left-overflow': bounds.left,
    }"
    @mouseenter="mouseenter"
    @mouseleave="mouseleave"
  >
    <div
      class="
        ph-annotation-dot
        ph-transition
        ph-transition-opacity
        ph-duration-200
        ph-transition-bg
        ph-border-2
        ph-border-white
        ph-rounded-full
        ph-w-10
        ph-h-10
        ph--ml-5
        ph--mt-5
        ph-text-white
        ph-shadow
        ph-flex
        ph-items-center
        ph-justify-center
      "
      ref="dot"
      data-cy="thread-dot"
      :style="{ background: customPinColor }"
      @mousedown="dragStart"
      @mouseup="dragEnd"
      @click.stop.prevent="toggleShow"
      @touchstart.stop.prevent="toggleShow"
    >
      {{ number }}
    </div>

    <div
      v-if="visible"
      ref="thread"
      data-cy="thread-bubble"
      class="ph-comment"
      :style="{ transform: `translate(${xPos}px, ${yPos}px)` }"
    >
      <slot />
    </div>
  </div>
</template>

<script>
let { registerComponent } = ph.components;
import { get } from "vuex-pathify";
import { EventBus } from "@app/utility/event-bus";

export default registerComponent({
  name: "threadTemplate",

  props: {
    number: {
      type: Number,
      default: 0,
    },
    getStatus: String,
    getThread: Object,
    resolved: Boolean,
    left: Number | String,
    top: Number | String,
    show: Boolean,
    hover: Boolean,
  },

  data() {
    return {
      showing: false,
      hovered: false,
      customPinColor: this.pinColor,
      hoverTimer: null,
      updateColor: null,
      currentDot: null,
      threadId: null,
      x: 0,
      y: 0,
      xPos: 0,
      yPos: 0,
      dragging: false,
      bounds: {
        left: 0,
        bottom: 0,
        right: 0,
      },
      drag: {
        start: {
          top: 0,
          left: 0,
        },
        current: {
          top: 0,
          left: 0,
        },
      },
      scroller: null,
    };
  },

  mounted() {
    this.scroller = jQuery(".ph-project-scroll-container");
    jQuery(window).on("resize", this.setOffset);
    this.scroller.on("scroll", this.setOffset);
    this.$on("toggle", this.toggleShow);
    this.showing = this.show;
    this.hovered = this.hover;
    this.x = this.left;
    this.y = this.top;
    this.customPinColor = PH_Settings.comment_status_colors[this.getStatus];
    
  },

  created() {
    EventBus.$on("mockupThreadStatus", (data) => {
     let getNumber = parseInt(this.index + 1);
      if (getNumber == this.currentDot) { 
        this.customPinColor =
        PH_Settings.comment_status_colors[data];
      }
    });
    EventBus.$on("mockupThreadId", (data) => {
     this.threadId = data;
    });
  },

  computed: {
    current: get("entities/mockup-threads/current"),
    visible() {
      return this.showing || this.hovered;
    },
    toolbarHeight: get("ui/toolbarHeight"),

    index() {
      return _.findIndex(this.current, (thread) => {
        return thread.id == this.threadId;
      });
    },
  },

  watch: {
    dragging(val) {
      this.$emit("update:dragging", val);
    },
    showing(val) {
      this.$emit("update:show", val);
    },
    show(val) {
      this.showing = val;
    },
    hovered(val) {
      this.$emit("update:hover", val);
    },
    hover(val) {
      this.hovered = val;
    },
    visible(val) {
      if (val) {
        this.$nextTick(() => {
          this.setOffset();
          _.defer(this.setOffset);
          _.delay(this.setOffset, 50);
        });
      }
    },
  },

  methods: {
    changeColor(val) {
      let getNumber = parseInt(this.index + 1);
      if (getNumber == val) {
        this.customPinColor =
          PH_Settings.comment_status_colors[this.updateColor];
      }
    },

    setOffset() {
      if (!this.visible || !this.$refs.dot || !this.$refs.thread) {
        return;
      }

      let rect = this.$refs.dot.getBoundingClientRect();
      let threadRect = this.$refs.thread.getBoundingClientRect();

      this.bounds.right = Math.max(
        0,
        rect.left + this.$refs.thread.clientWidth + 48 - window.innerWidth
      );
      this.bounds.left = Math.min(
        rect.left - (this.$refs.thread.clientWidth + 20),
        0
      );
      this.bounds.bottom = Math.min(
        window.innerHeight -
          this.toolbarHeight -
          (rect.top + this.$refs.thread.clientHeight - 48),
        0
      );

      // force bottom and shift to left
      if (this.bounds.left && this.bounds.right) {
        this.yPos = 0;
        this.xPos = this.bounds.right < 66 ? 0 : -(this.bounds.right - 66);
      } else {
        this.yPos = this.bounds.bottom;
        this.yPos = Math.max(
          -(this.$refs.thread.clientHeight - 75),
          this.bounds.bottom
        );
        this.xPos = 0;
      }
    },

    mouseenter() {
      this.currentDot = this.number;
      clearTimeout(this.hoverTimer);
      this.hovered = true;
      this.$event.$emit("hovered", this);
    },

    mouseleave() {
      this.hoverTimer = _.delay(() => {
        this.hovered = false;
        this.$event.$emit("unhovered", this);
      }, 750);
    },

    toggleShow() {
      this.showing = !this.showing;
      this.hovered = false;
    },

    dragStart(e) {
      if (e.type === "touch") {
        this.toggleShow();
        return false;
      }

      // store start
      this.drag.start.top = Math.max(0, e.clientY);
      this.drag.start.left = Math.max(0, e.clientX);

      // prevent text highlighting
      if (e.stopPropagation) e.stopPropagation();
      if (e.preventDefault) e.preventDefault();

      this.scroller.on("mousemove", this.dragMove);
    },

    dragEnd() {
      this.scroller.off("mousemove");
      if (!this.dragging) {
        return;
      }

      this.dragging = false;
      this.showing = false;
      this.hovered = false;

      this.$emit("dropped", {
        x: this.x / 100,
        y: this.y / 100,
      });
    },

    dragMove(e) {
      var math = Math.round(
        Math.sqrt(
          Math.pow(this.drag.start.top - e.clientY, 2) +
            Math.pow(this.drag.start.left - e.clientX, 2)
        )
      );

      // need to drag at least 10px
      if (math <= 10) {
        return;
      }

      this.dragging = true;
      this.showing = false;
      this.hovered = false;

      let rect = jQuery(".ph-mockup-comment-area")
        .get(0)
        .getBoundingClientRect();

      this.x = ((e.originalEvent.pageX - rect.x) / rect.width) * 100;
      this.y = ((e.originalEvent.pageY - rect.y) / rect.height) * 100;
      this.$emit("move");
    },
  },
});
</script>
