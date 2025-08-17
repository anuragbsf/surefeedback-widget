<template>
  <div class="ph-flex ph-justify-center ph-cursor-pointer">
    <feather v-if="hide" type="eye-off" size="18" stroke-width="2" class="ph-text-red-500" />
    <feather v-else type="eye" size="18" stroke-width="2" />
  </div>
</template>

<script>
let { registerComponent } = ph.components;

export default registerComponent({
  name: "toolbar.eyeIcon",
  props: {
    hide: {
      type: Boolean,
      default: false
    }
  }
});
</script>