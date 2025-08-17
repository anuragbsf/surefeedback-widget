<template>
  <div class="ph-location-preview" :style="{height: height + 'px'}">
    <div
      class="ph-location-preview__document"
      :style="{ transform : `translateY(-${negativeMargin}%) translateY(${containMargin})` }"
    >
      <MockupImage
        :image="post"
        :loaded.sync="loaded"
        size="full"
        style="width: 100%;"
        class="ph-location-preview__image"
      />
      <div
        class="ph-location-preview__dot"
        :style="{ 
          left: `${task.relativeX * 100}%`, 
          top: `${task.relativeY * 100}%`,
          width: `${dotSize}px`,
          height: `${dotSize}px`,
          marginTop: `-${dotSize/2}px`,
          marginLeft: `-${dotSize/2}px`,
          borderWidth: `${dotSize > 16 ? 3 : 2}px`
          }"
      ></div>
    </div>
  </div>
</template>

<script>
// mixins
import embeds from "@app/mixins/embeds.js";

// components
import { Image } from "element-ui";
import MockupImage from "./Image";

// utility
import _get from "lodash.get";
import { mimeTypes } from "@app/utility/functions";

export default {
  mixins: [embeds],

  components: {
    MockupImage
  },

  props: {
    post: {
      type: Object,
      default() {
        return {};
      }
    },
    width: {
      type: Number,
      default: 420
    },
    height: {
      type: Number,
      default: 200
    },
    dotSize: {
      type: Number,
      default: 16
    },
    task: {
      type: Object,
      default() {
        return {};
      }
    },
    size: {
      type: String,
      default: "medium_large"
    },
    fit: {
      type: String,
      default: "contain"
    }
  },

  data() {
    return {
      loaded: false,
      resource: null
    };
  },

  mounted() {
    this.resource = this._embedded(this.post, "wp:featuredmedia");
  },

  computed: {
    negativeMargin() {
      let margin = this.task.relativeY * 100;
      return margin; //margin > 50 ? margin + 10 : margin - 10;
    },

    containMargin() {
      return this.task.relativeY < 0.5
        ? this.dotSize + 5 + "px"
        : this.height - this.dotSize + 5 + "px";
    },

    attached_media() {
      return _get(this, ["post", "_embedded", "wp:featuredmedia", 0]);
    },

    url() {
      // allows for a custom url to override attached media
      if (this.post._mediaURL) {
        return this.post._mediaURL;
      }

      // we make sure we have embedded media or fetch
      if (!this.attached_media) {
        return "";
      }

      let url = "";

      ph.hooks.doAction("ph.image.getFeaturedMedia", this.post);

      // get it if it's an image
      if (
        _.includes(mimeTypes(), _get(this.attached_media, ["mime_type"])) ||
        _.includes(mimeTypes(), _get(this.attached_media, ["mime"]))
      ) {
        url =
          _get(this.attached_media, [
            "media_details",
            "sizes",
            "medium_large",
            "source_url"
          ]) ||
          _get(
            this.attached_media[
              ("media_details", "sizes", "large", "source_url")
            ]
          ) ||
          _get(this.attached_media, ["url"]) ||
          _get(this.attached_media, ["source_url"]);
      }

      // filter url response
      return ph.hooks.applyFilters("ph.image.getFeaturedMedia", url, this.post);
    }
  }
};
</script>

<style lang="scss">
.ph-location-preview {
  width: 100%;
  height: 200px;
  position: relative;
  overflow: hidden;
  border-radius: 3px;
  box-shadow: 0 0 0 1px rgba(35, 40, 45, 0.05), 0 0 10px rgba(0, 0, 0, 0.08);

  &__document {
    position: absolute;
    width: 100%;
    top: 0;
  }

  &__image {
    display: block;
    max-width: none !important;
    width: 100% !important;
  }

  &__dot {
    position: absolute;
    width: 16px;
    height: 16px;
    margin-top: -8px;
    margin-left: -8px;
    background: var(--ph-accent-color, #4353ff);
    border: 2px solid #fff;
    border-radius: 100%;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
    text-align: center;
    line-height: 10px;
    font-size: 10px;
    color: #fff;
    font-family: Helvetica, Arial, sans-serif;
    box-sizing: border-box;
  }
}
</style>