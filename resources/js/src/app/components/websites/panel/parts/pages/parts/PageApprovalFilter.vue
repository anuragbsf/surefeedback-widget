<template>
  <Dropdown placement="bottom-left" :open.sync="open">
    <template v-slot:trigger>
      <div class="ph-flex ph-items-center ph-select-none">
        {{ options[filter] }}
        <feather type="chevron-down" class="ph-ml-2 ph-text-gray-600" :size="12" />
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
import { sync, get } from "vuex-pathify";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "panel.pages.pageApprovalFilter",
  components: {
    Dropdown
  },

  computed: {
    filter: sync("entities/pages/filters@approval.current"),
    options: get("entities/pages/filters@approval.options")
  },

  data() {
    return {
      open: false
    };
  }
});
</script>