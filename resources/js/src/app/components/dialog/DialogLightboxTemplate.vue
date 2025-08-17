<template>
  <i-frame allowfullscreen styles="dialog" class="ph-popup-frame">
    <div
      class="ph-popup-container ph-flex ph-items-center ph-justify-center ph-text-gray-800"
      @mousedown.self="close"
      @keydown.esc="close"
      style="height: calc(100vh);"
    >
      <div
        class="ph-popup ph-bg-white ph-relative ph-m-auto ph-max-w-full ph-p-16 ph-shadow ph-rounded"
        style="width: 960px; max-width: 100vw; padding:0; min-height: 100px;"
      >
        <slot />
        <div
          class="ph-close ph-close-icon ph-absolute ph-top-0 ph-right-0 ph-cursor-pointer ph-p-1 ph-bg-gray-900 ph-text-white ph-opacity-25 hover:ph-opacity-50 ph-transition-opacity ph-rounded ph-m-1"
          @click="$emit('close')"
        >
          <svg viewBox="0 0 512 512" width="35" height="35" fill="currentColor">
            <path
              d="M340.2 160l-84.4 84.3-84-83.9-11.8 11.8 84 83.8-84 83.9 11.8 11.7 84-83.8 84.4 84.2 11.8-11.7-84.4-84.3 84.4-84.2z"
            />
          </svg>
        </div>
      </div>
    </div>
  </i-frame>
</template>

<script>
import iFrame from "@app/components/websites/iframe";
export default {
  props: {
    visible: Boolean
  },
  components: {
    iFrame
  },
  methods: {
    close() {
      this.$emit("close");
    }
  }
};
</script>