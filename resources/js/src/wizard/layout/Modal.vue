<template>
  <div
    v-if="isOpen"
    class="ph-fixed ph-z-50 ph-bottom-0 ph-inset-x-0 ph-px-4 ph-pb-6 sm:ph-inset-0 sm:ph-p-0 sm:ph-flex sm:ph-items-center sm:ph-justify-center"
  >
    <transition name="ph-fade">
      <div v-if="isOpen" class="ph-fixed ph-inset-0">
        <div class="ph-absolute ph-inset-0 ph-bg-gray-500 ph-opacity-75"></div>
      </div>
    </transition>
    <transition name="ph-fade">
      <div
        v-if="isOpen"
        class="ph-z-50 ph-relative ph-bg-white ph-rounded-lg ph-px-4 ph-pt-5 ph-pb-4 ph-overflow-hidden ph-shadow-xl ph-transform ph-transition-all sm:ph-max-w-lg sm:ph-w-full sm:ph-p-10"
      >
        <slot />
      </div>
    </transition>
  </div>
</template>

<script>
export default {
  props: {
    open: Boolean
  },
  computed: {
    isOpen: {
      get() {
        return this.open;
      },
      set(val) {
        this.$emit("update:open", val);
      }
    }
  }
};
</script>