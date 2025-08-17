<template>
  <transition name="ph-util-loading-fade" @after-leave="handleAfterLeave">
    <div
      v-show="visible"
      class="ph-util-loading-mask"
      :style="{ backgroundColor: background || '' }"
      :class="[customClass]"
    >
      <div class="ph-util-loading-spinner">
        <svg v-if="!spinner" class="circular" viewBox="25 25 50 50">
          <circle class="ph-util-loading-path" cx="50" cy="50" r="20" fill="none" />
        </svg>
        <component :is="spinner"></component>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  data() {
    return {
      spinner: null,
      background: null,
      fullscreen: true,
      visible: false,
      customClass: ""
    };
  },
  methods: {
    handleAfterLeave() {
      this.$emit("after-leave");
    }
  }
};
</script>