<template>
  <Dropdown data-cy="image-filter" placement="bottom-left" :open.sync="open">
    <template #trigger>
      <Tooltip position="bottom" :delay="true">
        <template #reference>
          <div class="ph-flex ph-items-center ph-select-none ph-truncate">
            {{ options[filter] }}
            <feather type="chevron-down" class="ph-ml-2 ph-text-gray-600" :size="12" />
          </div>
        </template>
        {{ __('Filter by image', 'project-huddle' ) }}
      </Tooltip>
    </template>

    <div
      v-for="(option, index) in options"
      :key="index"
      :data-cy="index"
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

let { registerComponent } = ph.components;

export default registerComponent({
  name: "panel.threads.threadImageFilter",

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
    filter: sync("entities/mockup-threads/filters@images.current"),
    assigned: sync("entities/mockup-threads/filters@assigned"),
    options: get("entities/mockup-threads/filters@images.options"),
    showResolved: sync("ui/showResolved")
  }
});
</script>