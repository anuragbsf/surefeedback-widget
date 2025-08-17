<template>
  <div
    data-cy="show-resolved"
    class="ph-panel-toggle-resolve ph-flex ph-items-center ph-select-none ph-cursor-pointer"
  >
    <Tooltip position="bottom" :delay="true">
      <template #reference>
        <Toggle
          class="ph-truncate ph-items-center"
          v-model="showing"
          placement="before"
        >{{ __('Resolved', 'project-huddle')}}</Toggle>
      </template>
      <slot />
      {{ __('Show Resolved', 'project-huddle' ) }}
    </Tooltip>
  </div>
</template>

<script>
import Toggle from "@app/components/ui/shared/Toggle";
import Tooltip from "@app/components/ui/shared/Tooltip";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "panel.threads.threadShowResolved",
  props: {
    show: Boolean
  },

  components: {
    Toggle,
    Tooltip
  },

  data() {
    return {
      showing: false
    };
  },

  mounted() {
    this.showing = this.show || this.showing;
  },

  watch: {
    showing(val) {
      this.$emit("update:show", val);
    },
    show(val) {
      this.showing = val;
    }
  }
});
</script>