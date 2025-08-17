<template>
  <div
    class="bar ph-bg-gray-300 ph-rounded-full ph-relative ph-overflow-hidden"
    style="height: 4px"
  >
    <div
      class="ph-absolute ph-h-full ph-top-0 ph-left-0"
      :class="bgClass"
      :style="{width: percentage + '%'}"
    ></div>
  </div>
</template>

<script>
export default {
  props: {
    percentage: Number,
    type: String
  },

  computed: {
    bgClass() {
      switch (this.type) {
        case "success":
          return "ph-bg-green-700";
          break;
        case "info":
          return "ph-bg-primary";
          break;
        case "warning":
          return "ph-bg-orange-700";
          break;
        case "danger":
          return "ph-bg-red-700";
          break;
        default:
          return "ph-bg-gray-600";
          break;
      }
    }
  }
};
</script>