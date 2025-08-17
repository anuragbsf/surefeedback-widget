<template>
  <img :src="url" />
</template>

<script>
export default {
  props: {
    image: Object,
    size: {
      type: String,
      default: "thumb"
    }
  },
  computed: {
    url() {
      return this.image[size];
    }
  }
};
</script>