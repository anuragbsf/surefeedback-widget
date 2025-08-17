<template>
  <Dropdown placement="bottom-right" :open.sync="open">
    <template v-slot:trigger>
      <div class="ph-flex ph-items-center ph-select-none">
        {{ options[filter] }}
        <feather type="chevron-down" class="ph-ml-1 ph-text-gray-600" :size="12" />
      </div>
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
import { sync } from "vuex-pathify";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "panel.activity.activityTypeFilter",
  components: {
    Dropdown
  },
  data() {
    return {
      open: false,
      options: {
        all: this.__("All Activity", "project-huddle"),
        comment: this.__("Comments", "project-huddle"),
        assignment: this.__("Assignments", "project-huddle"),
        approval: this.__("Comments Status", "project-huddle")
      }
    };
  },

  computed: {
    type: sync("entities/activity/type"),
    page: sync("entities/activity/page"),
    filter: {
      get() {
        return this.$store.state.entities.activity.type;
      },
      set(val) {
        this.type = val;
        this.page = 1;
        this.$store.dispatch("entities/activity/fetch");
      }
    }
  }
});
</script>