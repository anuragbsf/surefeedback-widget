<template>
  <img v-if="logo && logo.url" :src="logo.url" :width="logo.width" :height="logo.height" />
</template>
<script>
let { registerComponent } = ph.components;

export default registerComponent({
  name: "toolbar.logo",
  computed: {
    logo() {
      return PH_Settings.logo;
    }
  }
});
</script>