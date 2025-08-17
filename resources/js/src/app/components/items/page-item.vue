<template>
  <div class="ph-project-listing">
    <div class="ph-project-listing__left">
      <img :src="avatar">
      <div v-html="content"></div>
    </div>
    <div class="ph-project-listing__right"></div>
  </div>
</template>

<script>
import { get } from "@app/utility/functions";
export default {
  props: ["page"],

  computed: {
    // avatar
    avatar() {
      return get(["thread", "_embedded", "author", 0, "avatar_urls", 48], this);
    },

    // plain text content
    content() {
      if (this.thread.content) {
        return;
      }
      return jQuery("<div/>")
        .html(this.thread.content.rendered)
        .text();
    }
  }
};
</script>

<style lang="scss">
</style>