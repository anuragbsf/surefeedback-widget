<template>
  <span class="ph-relative ph-z-0 ph-inline-flex ph-shadow-sm">
    <button
      type="button"
      class="ph-relative ph-inline-flex ph-items-center ph-px-4 ph-py-2 ph-rounded-l-md ph-border ph-text-sm ph-leading-5 ph-font-medium hover:ph-text-gray-400 focus:ph-z-10 focus:ph-outline-none focus:ph-border-white focus:ph-text-white focus:ph-shadow-outline-blue active:ph-bg-gray-100 active:ph-text-gray-700 ph-transition ph-ease-in-out ph-duration-150"
      :class="active == 'view' ? 'ph-text-white ph-border-white ph-z-10' : 'ph-border-dark-gray-500 ph-text-gray-500'"
      @click="active = 'view'"
      data-cy="switcher-view"
    >{{ __('View', 'project-huddle') }}</button>
    <button
      type="button"
      class="ph-relative ph-inline-flex ph-items-center ph-px-4 ph-py-2 ph-rounded-r-md ph--ml-px ph-border ph-text-sm ph-leading-5 ph-font-medium hover:ph-text-gray-400 focus:ph-z-10 focus:ph-outline-none focus:ph-border-white focus:ph-text-white focus:ph-shadow-outline-blue active:ph-bg-gray-100 active:ph-text-gray-700 ph-transition ph-ease-in-out ph-duration-150"
      :class="active == 'compare' ? 'ph-text-white ph-border-white ph-z-10' : 'ph-border-dark-gray-500 ph-text-gray-500'"
      @click="active = 'compare'"
      data-cy="switcher-compare"
    >{{__('Compare', 'project-huddle')}}</button>
  </span>
</template>

<script>
export default {
  props: {
    mode: String
  },
  computed: {
    active: {
      get() {
        return this.mode;
      },
      set(val) {
        this.$emit("update:mode", val);
      }
    }
  }
};
</script>