<template>
  <Tooltip>
    <template #reference>
      <CommentsIcon :count="threads.length" :loading="false" @click.native="togglePanel" />
    </template>
    {{ __('Comments', 'project-huddle') }}
  </Tooltip>
</template>

<script>
import Tooltip from "@app/components/ui/shared/Tooltip";
import CommentsIcon from "@ui/toolbar/CommentsIcon";
import { get, sync } from "vuex-pathify";

export default {
  components: {
    CommentsIcon,
    Tooltip
  },
  computed: {
    threads: get("entities/mockup-threads/current"),
    panel: sync("ui/panel")
  },
  methods: {
    togglePanel() {
      this.panel = this.panel === "comments" ? "" : "comments";
    }
  }
};
</script>