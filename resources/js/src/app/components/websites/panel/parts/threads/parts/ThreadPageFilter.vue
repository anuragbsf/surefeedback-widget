<template>
  <Dropdown placement="bottom-left" :open.sync="open">
    <template #trigger>
      <Tooltip position="bottom" :delay="true">
        <template #reference>
          <div class="ph-flex ph-items-center ph-select-none ph-truncate">
            {{ options[filter] }}
            <feather type="chevron-down" class="ph-ml-2 ph-text-gray-600" :size="12" />
          </div>
        </template>
        {{ __('Filter by page', 'project-huddle' ) }}
      </Tooltip>
    </template>

    <div
      v-for="(option, index) in options"
      :key="index"
      class="ph-flex ph-items-center ph-p-2 ph-pr-3 ph-whitespace-no-wrap"
      @click="filter = index; open = false;"
    >{{ option }}</div>
  </Dropdown>
</template>

<script>
import Dropdown from "@app/components/ui/shared/Dropdown";
import Tooltip from "@app/components/ui/shared/Tooltip";
import { sync, get } from "vuex-pathify";
import Thread from "@models/WebsiteThread";
import Vue from "vue";
import fetchFilteredThreads from "@app/components/websites/mixins/fetchFilteredThreads";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "panel.threads.threadPageFilter",
  mixins: [fetchFilteredThreads],

  data() {
    return {
      open: false
    };
  },

  components: {
    Dropdown,
    Tooltip
  },

  computed: {
    filter: sync("entities/website-threads/filters@pages.current"),
    assigned: sync("entities/website-threads/filters@assigned"),
    options: get("entities/website-threads/filters@pages.options"),
    showResolved: sync("ui/showResolved")
  },

  watch: {
    showResolved(val) {
      this.filter === "all" && this.load();
    },
    assigned() {
      this.filter === "all" && this.load();
    },
    filter(val) {
      val === "all" && this.load();
    }
  },

  methods: {
    load() {
      if (!this.showResolved) {
        this.params.resolved = false;
      } else {
        Vue.delete(this.params, "resolved");
      }

      if (_.isNumber(this.assigned)) {
        this.params.assigned = this.assigned;
      } else {
        Vue.delete(this.params, "assigned");
      }

      this.loading = true;
      this.reset();
      this.fetchFilteredThreads();
    },

    // remove all threads from other pages
    reset() {
      this.params.page = 1;
      Thread.delete(thread => {
        return thread.parent_id !== this.$store.state.entities.pages.current;
      });
    }
  }
});
</script>