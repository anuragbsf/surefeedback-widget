<template>
  <div
    class="ph-p-2 ph-flex ph-justify-center ph-cursor-pointer"
    @click.prevent="handleClick"
    ref="icon"
    @mouseenter="showToolTip(tooltipText, '.project-huddle-toolbar')"
    @mouseleave="hideToolTip"
    data-cy="request-change"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="feather feather-repeat"
    >
      <polyline points="17 1 21 5 17 9"></polyline>
      <path d="M3 11V9a4 4 0 0 1 4-4h14"></path>
      <polyline points="7 23 3 19 7 15"></polyline>
      <path d="M21 13v2a4 4 0 0 1-4 4H3"></path>
    </svg>
  </div>
</template>

<script>
import tooltip from "@app/components/websites/mixins/tooltip";
let { registerComponent } = ph.components;

export default registerComponent({
  name: "RequestChangeIcon",
  mixins: [tooltip],
  computed: {
    tooltipText() {
      return this.__("Request a Change", "project-huddle");
    },
  },
  methods: {
    handleClick() {
      this.$emit("request-change");
    },
  },
});
</script>
