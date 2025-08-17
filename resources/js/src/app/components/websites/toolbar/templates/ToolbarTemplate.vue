<template>
  <component
    :is="container"
    class="project-huddle-toolbar"
    ref="iframe"
    data-cy="toolbar"
    @resized="resized"
    bodyClass="ph-overflow-hidden"
    styles="toolbar"
    :style="{
      top: frameTop,
      left: frameLeft,
      bottom: frameTop == 'auto' ? `10px` : 'auto',
      right: `auto`,
    }"
  >
    <div class="ph-select-none ph-toolbar">
      <div
        class="ph-toolbar__inner ph-bg-gray-900 ph-text-gray-600 ph-rounded ph-flex"
      >
        <div
          class="ph-toolbar__drag ph-bg-gray-800 ph-p-2 ph-cursor-move ph-text-gray-600 ph-flex ph-items-center"
          style="height: 56px"
          @mousedown="startDrag"
          @mouseup="endDrag"
          @dblclick="hideToolbar"
        >
          <svg
            width="8"
            height="24"
            viewBox="0 0 8 24"
            fill="none"
            stroke="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <line x1="1.25244" y1="23.6548" x2="1.25244" y2="0.654785" />
            <line x1="4.25244" y1="23.6548" x2="4.25244" y2="0.654785" />
            <line x1="7.25244" y1="23.6548" x2="7.25244" y2="0.654785" />
          </svg>
        </div>
        <template v-if="!minimized">
          <ShowHideIcon class="ph-pl-2 ph-icon__show-hide" data-cy="minimize" />
          <slot />
        </template>
        <template v-else>
          <ShowHideIcon class="ph-p-1 ph-icon__show-hide" data-cy="minimize" />
        </template>
      </div>
    </div>
  </component>
</template>

<script>
import iFrame from "@app/components/websites/iframe";
import iframeMouseMove from "@app/utility/iframeMouseMove";
import ShowHideIcon from "../parts/ShowHideIcon";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "toolbarTemplate",

  props: {
    draggable: {
      type: Boolean,
      default: true,
    },
    iframe: {
      type: Boolean,
      default: true,
    },
  },

  components: {
    iFrame,
    ShowHideIcon,
  },

  data() {
    return {
      isDragging: false,
      width: 0,
      windowWidth: parent.window ? parent.window.innerWidth : window.innerWidth,
      windowHeight: parent.window
        ? parent.window.innerHeight
        : window.innerHeight,
      moved: false,
      ui: {
        top: null,
        left: null,
        perm_top: 0,
        perm_left: 0,
      },
      drag: {
        height: 0,
        width: 0,
        y: 0,
        x: 0,
      },
    };
  },

  mounted() {
    if (this.iframe) {
      this.$refs.iframe.$el && iframeMouseMove(this.$refs.iframe.$el);
    } else {
      this.width = this.$el.clientWidth;
    }
    ph.parent.window.on("resize", (e) => {
      this.windowWidth = e.target.innerWidth;
      this.windowHeight = e.target.innerHeight;
    });
    ph.parent.document.on("mouseout", this.endDrag);
  },

  computed: {
    container() {
      return this.iframe ? iFrame : "div";
    },
    minimized() {
      let is_mini = localStorage.getItem( 'phcomment_widget_minimized' );
      if( '' == is_mini ) {
        return this.$store.state.ui.toolbar.minimize;
      }
      let widget_status = ( is_mini == 'true' ) ? true : false;
      return ( widget_status !== this.$store.state.ui.toolbar.minimize ) ? widget_status : this.$store.state.ui.toolbar.minimize;
    },
    windowYPos() {
      return this.ui.top - ph.parent.window.scrollTop();
    },
    frameTop() {
      if (this.ui.top === null) {
        return "auto";
      }

      // don't let overflow bottom
      if (this.windowYPos + this.$el.offsetHeight > this.windowHeight) {
        return this.windowHeight - this.$el.offsetHeight + "px";
      }

      // don't let overflow top
      return this.windowYPos > 0 ? this.windowYPos + "px" : 0;
    },

    frameLeft() {
      // center if not set
      if (this.ui.left === null) {
        return this.windowWidth / 2 - this.width / 2 + "px";
      }

      // don't let overflow right
      if (this.ui.left + this.$el.offsetWidth > this.windowWidth) {
        return this.windowWidth - this.$el.offsetWidth + "px";
      }

      // don't let overflow left
      return this.ui.left > 0
        ? this.ui.left - ph.parent.window.scrollLeft() + "px"
        : 0;
    },
  },

  methods: {
    hideToolbar() {
      this.show = !this.show;
    },
    resized({ width, height }) {
      this.width = width;
    },
    endDrag() {
      this.isDragging = false;
    },

    startDrag(e) {
      if (!this.draggable) {
        return;
      }

      this.moved = true;
      this.isDragging = true;

      this.drag.height = this.$refs.iframe.$el
        ? this.$refs.iframe.$el.scrollHeight
        : this.$refs.iframe.scrollHeight;
      this.drag.width = this.$refs.iframe.$el
        ? this.$refs.iframe.$el.scrollWidth
        : this.$refs.iframe.scrollWidth;

      this.drag.y = this.drag.height - this.pagePos(e, "Y");
      this.drag.x = this.drag.width - this.pagePos(e, "X");

      ph.parent.window.on("mousemove touchmove", this.dragMove);

      ph.parent.window.on("mouseup touchend", () => {
        this.isDragging = false;
        ph.parent.window.off("mousemove touchmove");
      });
    },

    dragMove(e) {
      if (this.isDragging) {
        if (e.originalEvent && e.originalEvent.touches) {
          this.ui.top =
            e.originalEvent.touches[0].screenY -
            drg_h / 2 +
            ph.parent.scrollTop();
          this.ui.left =
            e.originalEvent.touches[0].screenX -
            drg_w / 2 +
            ph.parent.scrollLeft();
          this.ui.perm_top = this.ui.top;
          this.ui.perm_left = this.ui.left;
        } else {
          this.ui.top =
            e.pageY +
            this.drag.y -
            this.drag.height +
            ph.parent.window.scrollTop();
          this.ui.left =
            e.pageX +
            this.drag.x -
            this.drag.width +
            ph.parent.window.scrollLeft();
          this.ui.perm_top = this.ui.top;
          this.ui.perm_left = this.ui.left;
        }
      }
    },

    pagePos: function (e, pos) {
      return e["page" + pos];
    },
  },
});
</script>