<template>
  <div
    class="ph-status__item ph-flex ph-p-4 ph-rounded ph-shadow-md ph-border-l-2 ph-bg-white"
    :class="borderColor"
  >
    <div
      v-loading="state === 'loading'"
      class="ph-flex ph-items-center ph-justify-center ph-h-8 ph-w-8 ph-rounded-full ph-mr-4"
      :class="iconColor"
    >
      <svg
        class="ph-h-6 ph-w-6"
        stroke="currentColor"
        fill="none"
        stroke-linecap="round"
        stroke-linejoin="round"
        viewBox="0 0 24 24"
      >
        <path
          v-if="state === 'success'"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M5 13l4 4L19 7"
        />
        <template v-else-if="state === 'warning'">
          <path
            d="M12 9V11M12 15H12.01M5.07183 19H18.9282C20.4678 19 21.4301 17.3333 20.6603 16L13.7321 4C12.9623 2.66667 11.0378 2.66667 10.268 4L3.33978 16C2.56998 17.3333 3.53223 19 5.07183 19Z"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </template>
        <template v-else-if="state === 'error'">
          <path
            d="M10 14L12 12M12 12L14 10M12 12L10 10M12 12L14 14M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </template>
      </svg>
    </div>

    <div class="ph-text-lg ph-leading-normal ph-font-medium ph-text-gray-900">
      <slot />
    </div>

    <slot name="messages" />
  </div>
</template>

<script>
export default {
  props: {
    state: {
      type: String,
      default: "loading"
    }
  },
  computed: {
    borderColor() {
      switch (this.state) {
        case "success":
          return "ph-border-green-600";
          break;
        case "error":
          return "ph-border-red-600";
          break;
        case "warning":
          return "ph-border-orange-600";
          break;
        default:
          return "ph-border-admin";
          break;
      }
    },
    iconColor() {
      switch (this.state) {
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

<style lang="scss">
.ph-status__item .ph-util-loading-spinner {
  width: 24px;
  height: 24px;
  margin-top: -12px;

  .ph-util-loading-path {
    stroke-width: 4px;
    stroke: #007cba;
  }
}
</style>