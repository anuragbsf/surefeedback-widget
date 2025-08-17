<template>
  <div
    class="ph-p-2 ph-flex ph-justify-center ph-cursor-pointer ph-select-none"
    @click.prevent="openDialog"
    @mouseenter="showToolTip(__('Deadline', 'project-huddle'), '.project-huddle-toolbar')"
    @mouseleave="hideToolTip"
  >
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  </div>
</template>

<script>
import currentPage from '@app/components/websites/mixins/currentPage'
import tooltip from '@app/components/websites/mixins/tooltip'
let { registerComponent } = ph.components;

export default registerComponent({
  name: "toolbar.deadlineIcon",
  mixins: [currentPage, tooltip],
  data() {
    return {}
  },
  methods: {
    openDialog() {
      this.$store.commit('ui/SET_DIALOG', { name: 'deadline', model: this.currentPage })
    }
  }
})
</script>
