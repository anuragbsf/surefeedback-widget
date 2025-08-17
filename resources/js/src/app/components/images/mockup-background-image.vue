<template>
  <span style="display:block;" v-loading="!loaded">
    <MockupImage
      :image="image"
      size="thumb"
      :loaded.sync="loaded"
      style="width: 100%; object-fit: cover; max-height: 200px !important; line-height:0; display:block; margin:0"
    />
  </span>
</template>

<script>
import MockupImage from "@app/components/mockup-images/Image";
import Mockup from "@app/store/models/Mockup";
import { get } from "@app/utility/functions";

export default {
  data() {
    return {
      loaded: false
    };
  },

  props: {
    id: {
      type: Number
    }
  },

  components: {
    MockupImage
  },

  computed: {
    mockup() {
      return Mockup.query()
        .with("images")
        .find(this.id);
    },

    image() {
      return this?.mockup?.images?.[0];
    }
  },

  mounted() {
    if (!this.image) {
      this.fetch();
    }
  },

  methods: {
    async fetch() {
      let [data] = await this.$http.get(`/mockup/${this.id}`, {
        params: {
          _expand: {
            images: 1
          }
        }
      });
      Mockup.insertOrUpdate({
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
