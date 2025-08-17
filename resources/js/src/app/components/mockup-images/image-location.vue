<template>
  <div>
    <img :src="url" />
  </div>
</template>

<script>
import _get from "lodash.get";
export default {
  props: {
    task: Object
  },

  data() {
    "";
  },

  mounted() {
    if (task._embedded["wp:attachment"]) {
      let attachment = _get(task, ["_embedded", "wp:attachment", 0]);
      let sizes = _get(task, [
        "_embedded",
        "wp:attachment",
        0,
        "media_details",
        "sizes"
      ]);
      this.url = sizes.medium_large
        ? sizes.medium_large.source_url
        : attachment.source_url;

      return;
    }
  }
};
</script>