<template>
  <div
    class="ph-rounded ph-select-none ph-transition-bg ph-transition-color ph-p-4 ph-leading-none ph-cursor-pointer ph-flex ph-items-center ph-text-white ph-text-xs ph-uppercase ph-font-bold ph-leading-none ph-tracking-widest"
    :class="[enabled ? 'ph-bg-red-500' : 'ph-bg-primary' ]"
    ref="button"
    @click.prevent="enabled = !enabled"
  >
    <svg
      class="ph-transition-transform ph-transition-250 ph-mr-2"
      :class="{'ph-rotate-45': enabled}"
      width="8"
      height="8"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M9 1.5V16.5M1.5 9H16.5"
        stroke="white"
        stroke-width="4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
    <span v-if="enabled">
      {{ __('Cancel', 'project-huddle') }}
    </span>
    <span v-else>
      {{ __('Comment', 'project-huddle') }}
    </span>
  </div>
</template>

<script>
let { registerComponent } = ph.components;

export default registerComponent({
  name: "toolbar.commentButton",
  computed: {
    enabled: {
      get(val) {
        return this.$store.state.ui.commentMode;
      },
      set(val) {
        this.$store.commit("ui/SET_COMMENT_MODE", val);
      }
    }
  }
});
</script>