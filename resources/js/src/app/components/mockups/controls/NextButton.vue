<template>
  <div
    class="ph-absolute ph-z-50 ph-h-screen ph-left-0 ph-top-0 ph-flex ph-pointer-events-none ph-items-center"
    @mouseenter="isShowing = true"
    @mouseleave="isShowing = false"
  >
    <div
      class="ph-text-white ph-flex ph-items-center ph-justify-end ph-rounded-full ph-w-48 ph-h-48 ph-bg-black ph-text-white ph-opacity-75 ph-pointer-events-auto ph-transform ph--translate-x-40 hover:ph--translate-x-1/2 focus:ph--translate-x-1/2 active:ph--translate-x-1/2 ph-cursor-pointer ph-transition-transform ph-duration-300 ph-ease-in-out"
      :class="show ? 'ph--translate-x-1/2' : ''"
    >
      <feather type="chevron-left" class="ph-w-8 ph-h-8 ph-mr-10" />
    </div>
  </div>
</template>

<script>
export default {
  props: {
    show: Boolean
  },

  computed: {
    isShowing: {
      get() {
        return this.show;
      },
      set(val) {
        this.$emit("update:show", val);
      }
    }
  },
  mounted() {
    jQuery(window).on("mousemove", this.maybeShow);
  },
  beforeDestroy() {
    jQuery(window).off("mousemove", this.maybeShow);
  },
  methods: {
    maybeShow(e) {
      this.isShowing = e.clientX < 300;
    }
  }
};
</script>