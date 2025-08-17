<template>
  <div
    class="ph-p-2 ph-flex ph-justify-center ph-cursor-pointer ph-transition-colors ph-duration-200"
    @click.prevent="toggleActivity"
    :class="panel === 'activity' ? 'ph-text-gray-400' : 'ph-text-gray-600'"
    ref="icon"
    @mouseenter="
      showToolTip(__('Activity', 'project-huddle'), '.project-huddle-toolbar')
    "
    @mouseleave="hideToolTip"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="feather feather-activity"
    >
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  </div>
</template>

<script>
import tooltip from "@app/components/websites/mixins/tooltip";
import { sync } from "vuex-pathify";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "toolbar.activityIcon",
  mixins: [tooltip],
  computed: {
    panel: sync("ui/panel"),
  },
  methods: {
    toggleActivity() {
      this.panel = this.panel === "activity" ? "" : "activity";
    },
  },
});
</script>