<template>
  <component
    :is="component"
    allowfullscreen
    styles="dialog"
    :class="framed ? 'ph-popup-frame' : ''"
    class="ph-fixed ph-top-0 ph-bottom-0 ph-left-0 ph-right-0 ph-w-full ph-h-full ph-z-50 ph-bg-modal-transparent ph-overflow-auto"
    data-cy="popup"
  >
    <div
      class="ph-popup-container ph-flex ph-items-center ph-justify-center ph-text-gray-800"
      @mousedown.self="close"
      @keydown.esc="close"
      style="height: calc(100vh);"
    >
      <div
        class="ph-popup ph-bg-white ph-relative ph-m-auto ph-max-w-full ph-p-16 ph-shadow ph-rounded"
        :style="`width: ${width}px;`"
      >
        <slot />
        <div
          class="ph-close ph-close-icon ph-absolute ph-top-0 ph-right-0 ph-cursor-pointer ph-p-2"
          @click="$emit('close')"
        >
          <svg viewBox="0 0 512 512" width="35" height="35">
            <path
              d="M340.2 160l-84.4 84.3-84-83.9-11.8 11.8 84 83.8-84 83.9 11.8 11.7 84-83.8 84.4 84.2 11.8-11.7-84.4-84.3 84.4-84.2z"
            />
          </svg>
        </div>
      </div>
    </div>
  </component>
</template>

<script>
import iFrame from "@app/components/websites/iframe";
import { get } from "vuex-pathify";

export default {
  props: {
    visible: Boolean,
    width: {
      type: Number,
      default: 450
    }
  },
  components: {
    iFrame
  },
  computed: {
    framed: get("ui/iframe"),
    component() {
      return this.framed ? iFrame : "div";
    }
  },
  methods: {
    close() {
      this.$emit("close");
    }
  }
};
</script>