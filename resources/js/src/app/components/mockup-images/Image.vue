<template>
  <img data-cy="mockup-image" v-if="isImage" :src="url" @load="imageLoaded" />
  <canvas data-cy="mockup-canvas" v-else ref="canvas" />
</template>

<script>
import lozad from "lozad";
let { registerComponent } = ph.components;

export default registerComponent({
  name: "mockup.image",

  props: {
    image: Object,
    loaded: Boolean,
    size: {
      type: String,
      default: "full"
    }
  },

  data() {
    return {
      load: false,
      isLoaded: false
    };
  },

  mounted: function() {
    this.isLoaded = this.loaded;
    this.observer = lozad(this.$el, {
      load: el => {
        this.load = true;
      }
    });
    this.observer.observe();
  },

  watch: {
    image(val, prev) {
      if (val && !prev) {
        this.load = false;
        this.$nextTick(() => {
          this.load = true;
        });
      }
    },

    // maybe fetch embedded resource if not loaded yet
    async load(val) {
      if (!val) {
        return;
      }
      if (
        !this.image?._embedded?.["wp:featuredmedia"] &&
        this.image?._links?.["self"]?.[0]?.href
      ) {
        let [data] = await this.$http.get(
          this.image?._links?.["self"]?.[0]?.href,
          {
            params: {
              _embed: 1
            }
          }
        );
        if (_.isFunction(this.image.$update)) {
          this.image.$update(data);
        } else {
          this.image = data;
        }
        this.load = false;
        this.$nextTick(() => {
          this.load = true;
        });
      }
    }
  },

  computed: {
    media() {
      return this.image?._embedded?.["wp:featuredmedia"]?.[0];
    },
    isImage() {
      return this.image?.type === "image";
    },
    url() {
      return this.size === "thumb"
        ? this.sizedUrl("full")
        : this.sizedUrl(this.size);
    }
  },

  methods: {
    sizedUrl(size) {
      return (
        this?.media?.media_details?.sizes?.[size]?.source_url ||
        this?.media?.sizes?.[size]?.url ||
        this?.media?.source_url
      );
    },
    imageLoaded() {
      this.isloaded = true;
      this.$emit("update:loaded", true);
    }
  }
});
</script>

<style scoped>
canvas {
  display: block;
}
</style>