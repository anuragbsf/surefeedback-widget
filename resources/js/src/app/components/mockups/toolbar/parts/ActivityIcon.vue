<template>
  <Tooltip>
    <template #reference>
      <ActivityIcon @click.native="togglePanel" />
    </template>
    {{ __('Activity', 'project-huddle') }}
  </Tooltip>
</template>

<script>
import Tooltip from "@app/components/ui/shared/Tooltip";
import ActivityIcon from "@ui/toolbar/ActivityIcon";
import { sync } from "vuex-pathify";

export default {
  components: {
    ActivityIcon,
    Tooltip
  },
  computed: {
    panel: sync("ui/panel")
  },
  methods: {
    togglePanel() {
      this.panel = this.panel === "activity" ? "" : "activity";
    }
  }
};
</script>