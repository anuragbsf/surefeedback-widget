<template>
  <div
    :class="colorClasses"
    class="ph-px-2 ph-py-1 ph-leading-tight ph-inline-flex ph-items-center ph-rounded ph-text-sm ph-font-bold"
  >
    <slot />
  </div>
</template>

<script>
export default {
  props: {
    type: String,
    dark: Boolean,
    outline: Boolean
  },
  computed: {
    colorClasses() {
      if (this.outline) {
        switch (this.type) {
          default:
            return this.dark
              ? "ph-border ph-border-gray-500 ph-text-gray-500"
              : "ph-border ph-border-gray-400 ph-text-gray-400";
            break;
        }
      }

      switch (this.type) {
        case "success":
          return this.dark
            ? "ph-text-green-200 ph-bg-green-700"
            : "ph-text-green-700 ph-bg-green-200";
          break;
        case "info":
          return this.dark
            ? "ph-bg-primary ph-opacity-75 ph-text-white"
            : "ph-text-primary ph-bg-primary-100";
          break;
        case "warning":
          return "ph-text-orange-700 ph-bg-orange-200";
          break;
        case "danger":
          return "ph-text-red-700 ph-bg-red-200";
          break;
        default:
          return this.dark
            ? "ph-bg-gray-600 ph-text-dark-gray-800"
            : "ph-text-gray-700 ph-bg-gray-200";
          break;
      }
    }
  }
};
</script>
