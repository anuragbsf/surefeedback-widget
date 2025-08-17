<template>
  <div style="width: 100%" v-loading="!loaded">
    <MockupImage :image="version" :loaded.sync="loaded" style="max-width: 100%" />
  </div>
</template>

<script>
import MockupImage from "@app/components/mockup-images/Image";

export default {
  components: {
    MockupImage
  },

  props: {
    version: Object
  },

  data() {
    return {
      loaded: false
    };
  }
};
</script>

<style scoped>
img {
  max-width: 100% !important;
  height: auto !important;
}
</style>