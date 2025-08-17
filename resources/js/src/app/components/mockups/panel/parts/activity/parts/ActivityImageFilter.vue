<template>
  <Dropdown placement="bottom-left" :open.sync="open">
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
import { get } from "vuex-pathify";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "panel.activity.activityPageFilter",
  components: {
    Dropdown
  },

  computed: {
    filter: {
      get: get("entities/activity/filter"),
      set(val) {
        this.$store.set("entities/activity/filter", val);
        this.$store.set("entities/activity/page", 1);
        this.$store.dispatch("entities/activity/fetch");
      }
    }
  },

  watch: {
    $route() {
      if (this.filter === "current") {
        this.$store.set("entities/activity/page", 1);
        this.$store.dispatch("entities/activity/fetch");
      }
    }
  },

  data() {
    return {
      open: false,
      options: {
        current: this.__("This Image", "project-huddle"),
        all: this.__("All Images", "project-huddle")
      }
    };
  }
});
</script>