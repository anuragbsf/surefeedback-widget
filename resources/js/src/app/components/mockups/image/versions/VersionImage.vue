<template>
  <div class="ph-flex ph-flex-col ph-relative ph-overflow-hidden" v-if="image" @mousemove="drag">
    <div
      v-if="mode == 'compare'"
      data-cy="curtain"
      @mousedown="dragging = true"
      @mouseup="dragging = false"
      :style="`cursor: ew-resize; left: ${left - 20}px; width: 40px;`"
      class="ph-top-0 ph-z-50 ph-bottom-0 ph-absolute ph-flex ph-flex-col ph-items-center ph-justify-center"
    >
      <div
        class="ph-bg-dark-gray-400 ph-bg-opacity-75 ph-h-full ph-flex-1 ph-relative"
        style="width: 2px"
      ></div>
      <div
        class="ph-h-12 ph-w-16 ph-relative ph-rounded-full ph-text-white ph-flex ph-items-center ph-justify-between ph-text-left"
      >
        <div class="ph-p-1 ph-rounded-full ph-text-gray-700 ph-bg-gray-200 ph-bg-opacity-75">
          <feather type="chevron-left" size="16" style="display:block;" />
        </div>
        <div class="ph-p-1 ph-rounded-full ph-text-gray-700 ph-bg-gray-200 ph-bg-opacity-75">
          <feather type="chevron-right" size="16" style="display:block;" />
        </div>
        <div
          class="ph-bg-dark-gray-400 ph-bg-opacity-75 ph-h-full ph-flex-1 ph-absolute ph-top-0 ph-bottom-0"
          style="width: 2px; margin-left: -1px; left: 50%;"
        ></div>
      </div>
      <div
        class="ph-bg-dark-gray-400 ph-bg-opacity-75 ph-h-full ph-flex-1 ph-relative"
        style="width: 2px"
      ></div>
    </div>
    <div class="ph-overflow-auto ph-h-full">
      <MockupImage
        class="ph-mt-auto ph-select-none ph-max-w-full"
        v-if="mode === 'view'"
        v-loading="!loaded.image"
        :image="image"
        :loaded.sync="loaded.image"
      />
      <div class="ph-relative ph-w-full ph-flex-1" :style="`min-height: ${minHeight}px`" v-else>
        <MockupImage
          class="ph-top-0 ph-left-0 ph-select-none ph-max-w-full"
          ref="versionImage"
          v-loading="!loaded.image"
          :image="image"
          :loaded.sync="loaded.image"
        />
        <Badge
          class="ph-absolute ph-top-0 ph-right-0 ph-opacity-75 ph-m-6"
        >{{ sprintf(__('Version %d', 'project-huddle'), versionNumber) || __('Version', 'project-huddle') }}</Badge>
        <div
          class="ph-absolute ph-bg-dark-gray-700 ph-top-0 ph-left-0 ph-overflow-hidden ph-select-none ph-max-w-full ph-h-full"
          :style="`clip: rect(auto, ${left}px, auto, auto)`"
        >
          <Badge class="ph-absolute ph-top-0 ph-left-0 ph-z-50 ph-opacity-75 ph-m-6">Current</Badge>
          <MockupImage
            ref="currentImage"
            class="ph-max-w-full"
            v-loading="!loaded.current"
            :image="current"
            :loaded.sync="loaded.current"
          />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import MockupImage from "@app/components/mockup-images/Image";
import Badge from "@app/components/ui/shared/Badge";
export default {
  components: {
    MockupImage,
    Badge
  },
  props: {
    image: Object,
    current: Object,
    mode: String,
    versionNumber: Number
  },
  data() {
    return {
      dragging: false,
      loaded: {
        image: false,
        current: false
      },
      left: 0,
      minHeight: "none"
    };
  },
  watch: {
    "loaded.current"(val) {
      if (val) {
        this.resize();
      }
    },
    dragging(val) {
      if (val) {
        window.addEventListener("mousemove", this.drag);
      } else {
        window.removeEventListener("mousemove", this.drag);
      }
    }
  },
  mounted() {
    window.addEventListener("mouseup", this.end);
    jQuery(window).on("resize", this.resize);
  },
  beforeDestroy() {
    window.removeEventListener("mouseup", this.end);
    window.removeEventListener("mousemove", this.drag);
    jQuery(window).off("resize", this.resize);
  },
  methods: {
    end() {
      this.draging = false;
    },
    start() {
      this.dragging = true;
    },
    drag(e) {
      if (!this.dragging) {
        return;
      }
      let offset = jQuery(this.$refs.currentImage.$el).offset();
      this.left = Math.max(
        0,
        Math.min(e.pageX - offset.left, this.$refs.currentImage.$el.clientWidth)
      );
    },
    resize() {
      this.left = this.$refs.currentImage.$el.clientWidth / 2;
      this.minHeight = Math.max(
        this.$refs.currentImage.$el.clientHeight,
        this.$refs.versionImage.$el.clientHeight
      );
    }
  }
};
</script>

<style scoped>
.ph-version-arrow {
  filter: drop-shadow(0px 1px 1px #fff);
}
</style>