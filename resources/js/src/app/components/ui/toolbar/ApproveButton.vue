<template>
  <div
    ref="button"
    class="ph-select-none ph-rounded ph-transition-bg ph-transition-color ph-p-4 ph-leading-none ph-cursor-pointer ph-flex ph-items-center ph-text-xs ph-uppercase ph-font-bold ph-leading-none ph-tracking-widest"
    :class="approved ? 'ph-text-white ph-bg-gray-600' : 'ph-bg-green-600 ph-text-white'"
  >
    <Spinner :dark="true" :size="10" v-if="loading" />
    <feather v-else type="check" size="10" stroke-width="4" />

    <span class="ph-ml-2 ph-whitespace-no-wrap">
      <slot />
    </span>
  </div>
</template>

<script>
import Spinner from "@app/components/ui/shared/Spinner";
let { registerComponent } = ph.components;

export default registerComponent({
  name: "toolbar.approveButton",
  props: {
    approved: {
      type: Boolean,
      default: false
    },
    loading: {
      type: Boolean,
      default: false
    }
  },
  components: {
    Spinner
  }
});
</script>