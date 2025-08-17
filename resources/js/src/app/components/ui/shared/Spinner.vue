<template>
  <div class="ph-util-spinner-container" :style="`width: ${size}px; height: ${size}px;`">
    <div
      class="ph-util-spinner"
      :style="`width: ${size}px; height: ${size}px; margin-left: -${size/2}px; margin-top: -${size/2}px;`"
      :class="dark ? 'is-dark' : ''"
    ></div>
  </div>
</template>
<script>
let { registerComponent } = ph.components;

export default registerComponent({
  name: "shared.spinner",
  props: {
    size: {
      type: Number,
      default: 18
    },
    dark: {
      type: Boolean,
      default: false
    }
  }
});
</script>