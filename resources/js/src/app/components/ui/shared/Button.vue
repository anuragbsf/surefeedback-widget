<template>
  <button
    :type="type"
    class="focus:ph-outline-none ph-leading-none ph-rounded-sm ph-transition ph-duration-200 ph-uppercase ph-tracking-widest ph-text-xs ph-font-bold submit-comment"
    :class="[sizeClass, typeClass]"
  >
    <slot />
  </button>
</template>
<script>
let { registerComponent } = ph.components;

export default registerComponent({
  name: "shared.button",
  props: {
    type: String,
    size: {
      type: String,
      default: "default"
    },
    text: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    typeClass() {
      return !this.text
        ? "hover:ph-bg-gray-900 ph-text-white"
        : "hover:ph-text-gray-700 ph-text-gray-600 ph-bg-transparent";
    },
    sizeClass() {
      switch (this.size) {
        case "large":
          return "ph-px-10 ph-py-8";
          break;
        case "small":
          return "ph-px-3 ph-py-3";
          break;
        default:
          return "ph-px-4 ph-py-5";
          break;
      }
    }
  }
});
</script>