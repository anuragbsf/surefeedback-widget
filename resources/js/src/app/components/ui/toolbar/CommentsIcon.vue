<template>
  <div class="ph-mt-2 ph-mr-2 ph-flex ph-justify-center ph-cursor-pointer ph-select-none">
    <div class="ph-relative">
      <Spinner :dark="true" :size="16" v-if="loading" />
      <feather v-else type="message-square" size="18" stroke-width="2" />
      <div
        class="ph-absolute ph--mt-4 ph--mr-4 ph-border-4 ph-text-white ph-border-gray-900 ph-bg-primary ph-rounded-full ph-top-0 ph-right-0 ph-font-bold ph-flex ph-items-center ph-justify-center"
        style="width: 23px; height: 23px; font-size: 8px; line-height: 0;"
      >{{ count }}</div>
    </div>
  </div>
</template>

<script>
import Spinner from "@app/components/ui/shared/Spinner";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "toolbar.commentsIcon",

  props: {
    count: {
      type: Number,
      default: 0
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