<template>
  <div
    class="ph-image-wrapper"
    :style="{ paddingTop: this.ratio * 100 + '%'}"
    ref="imageWrapper"
    v-loading="!loaded"
  >
    <div class="ph-image">
      <MockupImage
        :loaded.sync="loaded"
        :image="image"
        size="thumb"
        style="object-fit: cover; width: 100%; height: 100%;"
      />
    </div>
  </div>
</template>

<script>
import lozad from "lozad";
import MockupImage from "@app/components/mockup-images/Image";

export default {
  components: {
    MockupImage
  },

  inheritAttrs: false,

  props: {
    image: Object,
    ratio: {
      type: Number,
      default: 0.75 /* 4:3 Aspect Ratio */
    }
  },

  data() {
    return {
      loaded: false
    };
  }

  // mounted: function() {
  //   this.observer = lozad(this.$el, {
  //     load: el => {
  //       this.load = true;
  //     }
  //   });
  //   this.observer.observe();
  // }
};
</script>

<style lang="scss">
@import "@app/ui/components/spinners.scss";
.ph-image-wrapper {
  width: 100%;
  position: relative;
  background: #000;
  overflow: hidden;

  .ph-spinner {
    position: absolute;
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
  }

  .ph-image {
    background-size: cover;
    background-position: center center;
    transition: opacity 0.5s ease;
    position: relative;
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;

    .ph-badge {
      background: #000;
      display: inline-block;
      position: absolute;
      top: 8px;
      left: 8px;
      z-index: 2;
      color: #fff;
      line-height: 0;
      padding: 10px;
      border-radius: 4px;
      font-size: 10px;

      &.right {
        left: auto;
        right: 8px;
      }
    }
  }

  .ph-overlay {
    background-color: rgba(0, 0, 0, 0.75);
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    transition: opacity 0.5s ease;
    opacity: 0;
  }

  &:hover {
    .ph-image-view,
    .ph-overlay {
      opacity: 1;
    }
  }

  &:active {
    cursor: -webkit-grabbing;
    cursor: -moz-grabbing;
  }
}
</style>