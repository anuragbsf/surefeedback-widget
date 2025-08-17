<template>
  <div
    v-loading="loading || querying"
    ref="container"
    @scroll="scroll"
    class="ph-overflow-x-hidden ph-overflow-y-auto ph-scrollbar-min-darker"
  >
    <template v-if="threads.length > 0">
      <ThreadItem v-for="thread in threads" :thread="thread" :key="thread.id" />
    </template>
    <template v-else>
      <div class="ph-flex ph-items-center ph-h-full ph-justify-center">
        <div class="ph-p-12 ph-text-gray-500">
          <!--prettyhtml-ignore-->
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="ph-block ph-m-auto ph-mb-3"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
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
import ThreadItem from "./Thread";
import Thread from "@models/WebsiteThread";
import { get } from "vuex-pathify";

// component registration
let { registerComponent } = ph.components;
import fetchFilteredThreads from "@app/components/websites/mixins/fetchFilteredThreads"; 
export default registerComponent({
  mixins: [fetchFilteredThreads],
  name: "panel.threads.threadsList",

  data() {
    return {
      getStatus: "All",
    }
  },

  props: {
    position: Number
  },

  components: {
    ThreadItem
  },

  mounted() {
    if (this.position) {
      jQuery(this.$el).scrollTop(this.position);
    }
  },

  computed: {
    pageFilter: get("entities.website-threads.filters@pages.current"),
    loading: get("entities/website-threads/loading"),
    status: get("entities/website-threads/status"),
    querying: get("ui/fetching@comments"),

    threads() { 
      switch (this.status) {
        case "All":
         return this.pageFilter == "all"
          ? Thread.getters("filtered")
              .get()
              .reverse()
          : Thread.getters("currentPage")
              .get()
              .reverse();
          break;
        case "in_progress":
          return Thread.query()
            .where("is_status", "in_progress") 
            .get();
          break;
        case "active":
          return Thread.query()
            .where("is_status", "active") 
            .get();
          break;
        case "in_review":
          return Thread.query()
            .where("is_status", "in_review") 
            .get();
          break;
        case "resolved":
          return Thread.query()
            .where("resolved", true) 
            .get();
          break;
      }  
       
    }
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