<template>
  <div class="ph-h-full ph-flex ph-flex-col">
    <div
      class="ph-panel-subheading ph-bg-gray-100 ph-py-3 ph-px-12 ph-flex ph-justify-between ph-border-b ph-border-gray-200"
      style="font-size: 12px; z-index: 2001"
    >
      <div class="ph-flex ph-items-center">
        <ThreadAssignedFilter class="ph-z-50 ph-mr-3" tooltipPosition="bottom left" />
        <ThreadImageFilter class="ph-z-50 ph-mr-3" />
      </div>
      <!-- <ShowResolved :show.sync="showResolved" /> -->
      <ThreadStatusFilter :show.sync="showResolved" class="ph-z-50 ph-mr-3" />
    </div>
    <transition-group
      ref="container"
      @scroll="scroll"
      class="ph-flex-1 ph-overflow-x-hidden ph-overflow-y-auto ph-scrollbar-min-darker"
      v-if="threads.length > 0"
      v-keep-scroll-position
      name="ph-shuffle-list"
    >
      <ThreadItem
        class="ph-transition-all ph-duration-150 ph-w-full"
        v-for="thread in threads"
        :thread="thread"
        :key="thread.id"
      />
    </transition-group>
    <template v-else>
      <div class="ph-flex ph-items-center ph-h-full ph-justify-center ph-p-12 ph-text-gray-500">
        <div class="ph-p-12 ph-text-gray-500 ph-text-center">
          <feather type="message-square" size="18" stroke-width="2" class="ph-mb-3" />
          <p class="ph-text-center ph-block">{{ __('No comments!', 'project-huddle') }}</p>
        </div>
      </div>
    </template>
    <div class="ph-util-loading-dots light ph-w-full ph-py-6" v-if="fetching">
      <div class="ph-util-loading-dots__items"></div>
    </div>
  </div>
</template>

<script>
import Thread from "@models/MockupThread";

import ThreadItem from "./Thread";
import ShowResolved from "@app/components/ui/panel/ShowResolved.vue";
import ThreadStatusFilter from "./parts/ThreadStatusFilter";
import ThreadAssignedFilter from "./parts/ThreadAssignedFilter";
import ThreadImageFilter from "./parts/ThreadImageFilter";

import fetchFiltered from "@app/components/mockups/mixins/fetch-filtered-threads";
import saveScroll from "../../mixins/save-scroll-position";

import { get, sync } from "vuex-pathify";

// component registration
let { registerComponent } = ph.components;
export default registerComponent({
  mixins: [fetchFiltered, saveScroll],
  name: "panel.threads.threadsList",

  props: {
    position: Number
  },

  components: {
    ThreadItem,
    ShowResolved,
    ThreadAssignedFilter,
    ThreadImageFilter,
    ThreadStatusFilter
  },

  mounted() {
    if (this.position) {
      jQuery(this.$el).scrollTop(this.position);
    }
  },

  computed: {
    filter: get("entities.mockup-threads.filters@pages.current"),
    loading: get("entities/mockup-threads/loading"), 
    threads: get("entities/mockup-threads/filteredList"),
    showResolved: sync("ui/showResolved"),

  },

  methods: {
    scroll(e) {
      if (this.fetching) {
        return;
      }
      this.$emit("scroll", e);
      let pos =
        e.target.scrollHeight - e.target.offsetHeight - e.target.scrollTop;
      if (pos <= 200) {
        this.fetchMoreFilteredThreads();
      }
    }
  }
});
</script>