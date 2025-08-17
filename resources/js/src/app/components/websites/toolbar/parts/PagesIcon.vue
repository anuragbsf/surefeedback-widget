<template>
  <div
    class="ph-p-2 ph-flex ph-justify-center ph-cursor-pointer ph-transition-colors ph-duration-200"
    :class="panel ==='pages' ? 'ph-text-gray-400' : 'ph-text-gray-600'"
    @click.prevent="togglePages"
    ref="icon"
    @mouseenter="showToolTip(__('Pages', 'project-huddle'), '.project-huddle-toolbar')"
    @mouseleave="hideToolTip"
  >
    <!--prettyhtml-ignore-->
    <svg width="16" height="16" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
              <!--prettyhtml-ignore-->
              <path d="M19.0044 8.71143L19.0044 1.71143L12.0044 1.71143L12.0044 8.71143L19.0044 8.71143Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              <!--prettyhtml-ignore-->
              <path d="M19.0044 19.7114L19.0044 12.7114L12.0044 12.7114L12.0044 19.7114L19.0044 19.7114Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              <!--prettyhtml-ignore-->
              <path d="M8.00439 19.7114L8.00439 12.7114L1.00439 12.7114L1.00439 19.7114L8.00439 19.7114Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              <!--prettyhtml-ignore-->
              <path d="M8.00439 8.71143L8.00439 1.71143L1.00439 1.71143L1.00439 8.71143L8.00439 8.71143Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
  </div>
</template>
<script>
import tooltip from "@app/components/websites/mixins/tooltip";

import { sync } from "vuex-pathify";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "toolbar.pagesIcon",
  mixins: [tooltip],
  computed: {
    panel: sync("ui/panel")
  },
  methods: {
    togglePages() {
      this.panel = this.panel === "pages" ? "" : "pages";
    }
  }
});
</script>