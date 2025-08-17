<template>
  <transition name="ph-slide">
    <div
      class="ph-w-full ph-h-full ph-fixed ph-top-0 ph-right-0 ph-bottom-0 ph-shadow-md ph-z-50 ph-bg-white ph-shadow-lg"
      v-if="show || loaded"
      v-show="show"
    >
      <div
        class="ph-panel ph-w-full ph-h-full ph-shadow ph-bg-white ph-antialiased ph-text-gray-700 ph-flex ph-flex-col"
      >
        <slot />
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  data() {
    return {
      loaded: false
    };
  },
  props: {
    show: Boolean
  },
  mounted() {
    if (this.show) {
      this.loaded = true;
    }
  },
  watch: {
    show(val) {
      if (val) {
        this.loaded = true;
      }
    }
  }
};
</script>