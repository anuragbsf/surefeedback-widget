<template>
  <input type="hidden" name="ph-image-model[]" :value="formData">
</template>
<script>
export default {
  props: ["image"],

  computed: {
    formData() {
      let opt = this.image.options.background_image_position;
      opt = opt.replace('http://', '');
      let imgOpt = this.image.options;
      imgOpt.background_image_position = opt;
    
      return JSON.stringify(
        ph.hooks.applyFilters(
          "ph.image.formData",
          {
            featured_media: this.image.featured_media,
            version: this.image.version,
            title: this.image.title.rendered,
            options: imgOpt,
            id: this.image.id,
            resolved: this.image.resolved,
            date: this.image.date,
            parent_id: this.image.parent_id
          },
          this.image,
          this
        )
      );
    }
  }
};
</script>