<template>
  <div class="ph-rounded ph-p-3" :class="colors">
    <div class="ph-text-lg ph-font-bold">
      <slot name="title" />
    </div>
    <slot />
  </div>
</template>
<script>
export default {
  props: {
    type: String
  },
  computed: {
    colors() {
      switch (this.type) {
        case "success":
          return "ph-text-green-600 ph-bg-green-200";
          break;
        case "error":
          return "ph-text-red-600 ph-bg-red-200";
          break;
        case "warning":
          return "ph-text-orange-600 ph-bg-orange-200";
          break;
        default:
          return "ph-text-gray-600 ph-bg-gray-200";
          break;
      }
    }
  }
};
</script>