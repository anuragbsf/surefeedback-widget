This template controls the visibilty and positioning of the comment bubble.
Content is passed through.

<template>
  <div
    class="ph-comment ph-website-comment"
    :class="{
      'ph-active-dot': visible,
      'ph-hover-dot': hovered,
      'ph-right-overflow': bounds.right,
      'ph-left-overflow': bounds.left,
    }"
    @mouseenter="mouseenter"
    @mouseleave="mouseleave"
    @click.stop.prevent="toggleShow"
    @touchstart.stop.prevent="toggleShow"
  >
    <div
      class="ph-comment-thread"
      :style="{ left: left + 'px', top: top + 'px' }"
    >
      <div
        class="ph-annotation-dot"
        ref="dot"
        data-cy="thread-dot"
        :style="{ background: customPinColor + ' !important' }"
        @mousedown="dragStart"
        @mouseup="dragEnd"
      >
        {{ number }}
      </div>

      <i-frame
        allowfullscreen
        v-if="visible"
        styles="thread"
        ref="frame"
        data-cy="thread-bubble"
        class="project-huddle-comment-bubble"
        :style="{ width, transform: `translate(${xPos}px, ${yPos}px)` }"
      >
        <slot />
      </i-frame>
    </div>
  </div>
</template>

<script>
import iFrame from "@app/components/websites/iframe.vue";
import isOut from "@app/utility/viewport";
import { EventBus } from "@app/utility/event-bus";
import { get } from "vuex-pathify";
import Thread from "../Thread";
let { registerComponent } = ph.components;

export default registerComponent({
  name: "threadTemplate",
  components: {
    iFrame,
    Thread,
  },

  props: {
    number: {
      type: Number,
      default: 0,
    },
    pinColor: {
      type: String,
      default: PH_Settings.ph_highlight_color,
    },
    resolved: Boolean,
    getStatus: String,
    getThread: Object,
    left: Number | String,
    top: Number | String,
    show: Boolean,
    hover: Boolean,
  },

  data() {
    return {
      showing: false,
      hovered: false,
      hoverTimer: null,
      customPinColor: this.pinColor,
      currentDot: null,
      threadId: null,
      width: 0,
      x: 0,
      y: 0,
      xPos: 0,
      yPos: 0,
      dragging: false,
      iframe: {},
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
    };
  },

  mounted() {
    this.setWidth();
    ph.parent.window.on("scroll resize", this.setOffset);
    this.$on("toggle", this.toggleShow);
    this.x = this.left;
    this.y = this.top;
    this.showing = this.show;
    this.hovered = this.hover;
    this.iframe = jQuery(this.$el).find("iframe");
    this.customPinColor = PH_Settings.comment_status_colors[this.getStatus];
    

  },

  created() {
    EventBus.$on("threadStatus", (data) => {
     let getNumber = parseInt(this.index + 1);
      if (getNumber == this.currentDot) { 
        this.customPinColor =
        PH_Settings.comment_status_colors[data];
      }
    });
    EventBus.$on("threadId", (data) => {
     this.threadId = data;
    });
  },

  computed: {
    current: get("entities/website-threads/currentPageUnfiltered"),
    visible() {
      return this.showing || this.hovered;
    },

    index() {
      return _.findIndex(this.current, (thread) => {
        return thread.id == this.threadId;
      });
    },
  },

  watch: {
    x(val) {
      this.$emit("update:left", val);
    },
    left(val) {
      this.x = val;
    },
    y(val) {
      this.$emit("update:top", val);
    },
    top(val) {
      this.y = val;
    },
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
          this.iframe = jQuery(this.$el).find("iframe");
          this.setOffset();
          _.defer(this.setOffset);
          _.delay(this.setOffset, 50);
        });
      }
    },
  },

  methods: {
    setOffset() {
      if (!this.visible || !this.iframe) {
        return;
      }
      // set bounds
      this.bounds.right = Math.max(
        0,
        this.left +
          38 +
          this.iframe.outerWidth() -
          (parent.window.innerWidth ||
            parent.document.documentElement.clientWidth)
      );
      this.bounds.left = Math.min(
        0,
        this.left - this.iframe.outerWidth() - 38 - 36
      );
      this.bounds.bottom = Math.max(
        0,
        this.iframe.outerHeight() +
          parseInt(this.top - ph.parent.window.scrollTop() - 48) -
          ph.parent.window.outerHeight()
      );

      // force bottom and shift to left
      if (this.bounds.left && this.bounds.right) {
        this.yPos = 0;
        this.xPos = this.bounds.right < 66 ? 0 : -(this.bounds.right - 66);
      } else {
        this.yPos = -Math.min(
          this.iframe.outerHeight() - 75,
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

      ph.parent.window.on("mousemove", this.dragMove);
    },

    dragEnd() {
      jQuery(parent.window).off("mousemove");
      if (!this.dragging) {
        return;
      }

      this.dragging = false;
      this.showing = false;
      this.hovered = false;

      let container = ph.parent.body.find(".ph-comment-container"),
        elementXpos = this.drag.current.left - window.parent.pageXOffset,
        elementYpos = this.drag.current.top - window.parent.pageYOffset,
        element;

      container.hide();
      element = parent.document.elementFromPoint(elementXpos, elementYpos);
      container.show();

      // verify element
      if (!element) {
        return;
      }

      // make sure it's not a tag within an embedded svg
      if (jQuery(element).closest("svg").length) {
        element = jQuery(element).closest("svg")[0];
      }

      this.$emit("dropped", element);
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

      this.drag.current.left = parseInt(e.pageX, 10);
      this.drag.current.top = parseInt(e.pageY, 10);
      this.dragging = true;
      this.showing = false;
      this.hovered = false;

      this.$emit("move");

      this.y = e.pageY;
      this.x = e.pageX;
    },

    setWidth() {
      this.width = ph.parent.window.width();
      ph.parent.window.on(
        "resize",
        _.debounce(() => {
          this.width = ph.parent.window.width();
        }, 100)
      );
    },
  },
});
</script>
