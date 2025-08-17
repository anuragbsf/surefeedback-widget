<template>
  <Tooltip class="ph-cursor-pointer" @click.native="version = version.id ? {} : image">
    <template #reference>
      <Badge :outline="true" :dark="true">v{{ image.current_version }}</Badge>
    </template>
    {{ __('See Previous Versions', 'project-huddle')}}
  </Tooltip>
</template>

<script>
import Badge from "@app/components/ui/shared/Badge";
import Tooltip from "@app/components/ui/shared/Tooltip";
import { sync } from "vuex-pathify";

export default {
  components: {
    Badge,
    Tooltip
  },
  props: {
    image: Object
  },
  computed: {
    version: sync("ui/versions")
  }
};
</script>