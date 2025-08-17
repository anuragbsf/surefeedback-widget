<template>
  <div v-loading="!loaded">
    <MockupImage
      :image="image"
      size="thumb"
      :loaded.sync="loaded"
      style="width: 100%; object-fit: cover; height: 100% !important"
    />
  </div>
</template>

<script>
import MockupImage from "@app/components/mockup-images/Image";
import Image from "@models/Image";

export default {
  components: {
    MockupImage
  },

  data() {
    return {
      loaded: false
    };
  },

  props: {
    id: Number
  },

  computed: {
    image() {
      return Image.find(this.id);
    }
  },

  mounted() {
    if (!this.image && this.id) {
      this.fetch();
    }
  },

  methods: {
    async fetch() {
      let [data] = await this.$http.get(`/mockup-image/${this.id}`, {
        params: {
          _embed: true
        }
      });
      Image.insertOrUpdate({
        data
      });
    }
  }
};
</script>

<style lang="scss">
.ph-background-image-wrapper {
  padding-top: 75%;
  position: relative;
  overflow: hidden;

  .ph-image {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-size: cover;
  }
}
</style>
