<template>
  <div class="ph-mention-icon" @click="clicked">
    <div class="ph-tooltip-wrap ph-add-file" :class="{'ph-tooltip-wrap': tooltip}">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="feather feather-at-sign"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94" />
      </svg>
      <div class="ph-tooltip" v-if="tooltip">{{ __('Mention Someone', 'project-huddle') }}</div>
    </div>
  </div>
</template>

<script>
import { EventBus } from "@app/utility/event-bus.js";
import Vue from "vue";
export default Vue.extend({
  props: {
    tooltip: {
      type: Boolean,
      default: true
    }
  },
  methods: {
    clicked() {
      EventBus.$emit("mention");
    }
  }
});
</script>

<style>
.ph-mention-icon {
  cursor: pointer;
}
</style>