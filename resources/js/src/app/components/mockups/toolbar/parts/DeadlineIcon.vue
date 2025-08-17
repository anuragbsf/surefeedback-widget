<template>
  <Tooltip>
    <template #reference>
      <div
        class="ph-w-10 ph-py-4 ph-flex ph-justify-center ph-items-center ph-cursor-pointer"
        @click="openDialog"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/>
          <line x1="8" y1="2" x2="8" y2="6"/>
          <line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
      </div>
    </template>
    {{ __('Deadline', 'project-huddle') }}
  </Tooltip>
</template>

<script>
import Tooltip from '@app/components/ui/shared/Tooltip';

export default {
  components: { Tooltip },
  methods: {
    openDialog() {
      this.$store.commit('ui/SET_DIALOG', { name: 'deadline', model: this.currentImage });
    }
  }
};
</script>
