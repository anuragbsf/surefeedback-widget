<template>
  <div
    class="ph-p-2 ph-flex ph-justify-center ph-cursor-pointer ph-select-none ph-transition-colors ph-duration-200"
    :class="panel ==='comments' ? 'ph-text-gray-400' : 'ph-text-gray-600'"
    @click.prevent="toggleComments"
    @mouseenter="showToolTip(__('Comments', 'project-huddle'), '.project-huddle-toolbar')"
    @mouseleave="hideToolTip"
  >
    <div class="ph-relative">
      <Spinner :dark="true" :size="16" v-if="fetching" />
      <!--prettyhtml-preserve-attribute-wrapping-->
      <svg v-else width="16" height="16" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!--prettyhtml-preserve-attribute-wrapping-->
        <path d="M20.7368 14.3781C20.7368 14.938 20.5144 15.475 20.1185 15.8709C19.7226 16.2668 19.1856 16.4892 18.6257 16.4892L5.95904 16.4892L1.73682 20.7114L1.73682 3.82254C1.73682 3.26264 1.95924 2.72567 2.35515 2.32976C2.75106 1.93385 3.28803 1.71143 3.84793 1.71143L18.6257 1.71143C19.1856 1.71143 19.7226 1.93385 20.1185 2.32976C20.5144 2.72567 20.7368 3.26264 20.7368 3.82254L20.7368 14.3781Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <div
        class="ph-absolute ph--mt-4 ph--mr-4 ph-border-4 ph-text-white ph-border-gray-900 ph-bg-primary ph-rounded-full ph-top-0 ph-right-0 ph-font-bold ph-flex ph-items-center ph-justify-center"
        style="width: 23px; height: 23px; font-size: 8px; line-height: 0;"
      >{{ commentCount }}</div>
    </div>
  </div>
</template>

<script>
import currentPage from "@app/components/websites/mixins/currentPage";
import tooltip from "@app/components/websites/mixins/tooltip";
import Spinner from "@app/components/ui/shared/Spinner";

import Thread from "@models/WebsiteThread";

import { sync } from "vuex-pathify";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "toolbar.commentsIcon",
  mixins: [currentPage, tooltip],

  components: {
    Spinner
  },

  computed: {
    showResolved() {
      return this.$store.state.ui.showResolved;
    },

    panel: sync("ui/panel"),

    resolveStatus() {
      return (
        this?.currentPage?.resolve_status || {
          total: 0,
          resolved: 0
        }
      );
    },

    commentCount() {
      return Thread.getters("currentPage").count();
    },

    fetching() {
      return this.$store.state.ui.fetching.comments;
    }
  },

  methods: {
    toggleComments() {
      this.panel = this.panel === "comments" ? "" : "comments";
    }
  }
});
</script>