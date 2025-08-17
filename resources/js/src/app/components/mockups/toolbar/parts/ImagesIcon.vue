<template>
  <Tooltip>
    <template #reference>
      <ItemsIcon @click.native="toggle" />
    </template>
    {{ __('All Images', 'project-huddle')}}
  </Tooltip>
</template>

<script>
import ItemsIcon from "@ui/toolbar/ItemsIcon";
import Tooltip from "@app/components/ui/shared/Tooltip";
export default {
  components: {
    ItemsIcon,
    Tooltip
  },
  methods: {
    toggle() {
      this.$store.set("ui/grid@open", !this.$store.get("ui/grid@open"));
    }
  }
};
</script>