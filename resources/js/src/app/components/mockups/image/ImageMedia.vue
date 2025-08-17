<template>
  <div v-if="image" v-loading="!loaded">
    <MockupImage
      :image="image"
      :loaded.sync="loaded"
      :style="zoomStyle"
      class="ph-max-w-none ph-m-auto"
    />
  </div>
  <div
    class="ph-flex ph-flex-col ph-justify-center ph-items-center ph-text-gray-500"
    v-else
  >
    <div class="ph-text-lg ph-flex ph-items-center">
      <feather class="ph-mr-4" type="alert-triangle" size="18" />
      {{ __("Image not found", "project-huddle") }}
    </div>
  </div>
</template>

<script>
import Mockup from "@models/Mockup";
import Image from "@models/Image";
import Thread from "@models/MockupThread";
import MockupImage from "@app/components/mockup-images/Image";

export default {
  components: {
    MockupImage,
  },
  data() {
    return {
      loaded: false,
      overlap: 0,
    };
  },

  mounted() {
    jQuery(window).resize(() => {
      this.setOverlap();
    });
  },

  watch: {
    loaded(val) {
      let thread;

      thread = Thread.find(PH_Settings?.comment_scroll);
      thread && Thread.dispatch("navigate", thread);
      PH_Settings.comment_scroll = null;
    },
    scale() {
      this.setOverlap();
    },
  },

  computed: {
    mockup() {
      return Mockup.query().first();
    },
    scale() {
      return this.$store.get("ui/scale");
    },
    image() {
      return Image.query().where("slug", this?.$route?.params?.slug).first();
    },
    media() {
      return this?.image?.attached_media;
    },
    url() {
      return this?.image?.url;
    },
    retina() {
      if (this.media?.mime_type === "application/pdf") {
        return 1;
      }
      return this.mockup.retina ? 2 : 1;
    },
    sizing() {
      return this?.currentImage?.options?.size || "normal";
    },
    width() {
      let width = (this.scale * this.image.width) / this.retina;
      if (this.sizing === "scale") {
        return width - this.overlap;
      }
      return width;
    },
    height() {
      let height = (this.scale * this.image.height) / this.retina;
      return _.isNumber(height) ? height : "auto";
    },
    zoomStyle() {
      if (this.sizing == "scale") {
        return this.scale <= 1
          ? `max-width: 100% !important; width: ${this.width}px;`
          : `max-width: none !important; width: ${this.width}px;`;
      }
      return `max-width: none !important; width: ${this.width}px;`;
    },
  },

  methods: {
    setOverlap() {
      this.overlap = Math.max(
        this.scale !== 1
          ? this.image.width / this.retina -
              jQuery(this.$el).closest(".ph-overflow-auto").outerWidth()
          : 0,
        0
      );
    },
  },
};
</script>

<style lang="scss">
.ph-mockup-comment-area .ph-util-loading-mask {
  background: #15181c;
  max-height: 100vh;
  position: fixed;
  z-index: 40;
}
</style>