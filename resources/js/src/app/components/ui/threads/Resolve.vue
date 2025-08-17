<template>
  <div
    class="ph-resolve ph-select-none ph-text-xs ph-uppercase ph-tracking-widest ph-no-underline ph-leading-none ph-cursor-pointer ph-font-bold ph-flex ph-items-center ph-leading-none"
    @click="change"
  >
    <template v-if="isResolved">
      <i class="ph-checkbox is-checked ph-text-green-500 ph-mr-2">
        <!--prettyhtml-ignore-->
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-check-square"><polyline points="9 11 12 14 22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      </i>
      {{ __('Resolved', 'project-huddle') }}
    </template>

    <template v-else>
      <i class="ph-checkbox ph-text-primary ph-mr-2">
        <!--prettyhtml-ignore-->
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-square">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        </svg>
      </i>
      {{ __('Resolve', 'project-huddle') }}
    </template>
  </div>
</template>

<script>
export default {
  props: {
    resolved: Boolean
  },
  data() {
    return {
      isResolved: null
    };
  },

  mounted() {
    this.isResolved = this.resolved;
  },

  watch: {
    isResolved(val, prev) {
      if (prev !== null) {
        this.$emit("update:resolved", val);
      }
    },
    resolved(val) {
      this.isResolved = val;
    }
  },

  methods: {
    change() {
      this.$emit("update:resolved", !this.resolved);
    }
  }
};
</script>