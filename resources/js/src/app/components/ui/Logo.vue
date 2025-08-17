<template>
  <img v-if="logo && logo.url" :src="logo.url" :width="logo.width" :height="logo.height" />
</template>
<script>
let { registerComponent } = ph.components;

export default registerComponent({
  name: "logo",
  computed: {
    logo() {
      if (PH_Settings) {
        return PH_Settings.logo;
      }
      if (PH_Settings) {
        return PH_Settings.logo;
      }
      return false;
    }
  }
});
</script>