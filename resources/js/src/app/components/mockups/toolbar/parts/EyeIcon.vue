<template>
  <Tooltip>
    <template #reference>
      <EyeIcon @click.native.prevent="hideComments = !hideComments;" :hide="hideComments" />
    </template>
    <template v-if="hideComments">{{ __('Show Comments', 'project-huddle') }}</template>
    <template v-else>{{ __('Hide Comments', 'project-huddle') }}</template>
  </Tooltip>
</template>

<script>
import Tooltip from "@app/components/ui/shared/Tooltip";
import EyeIcon from "@ui/toolbar/EyeIcon";

export default {
  components: {
    EyeIcon,
    Tooltip
  },
  computed: {
    hideComments: {
      get(val) {
        return this.$store.state.ui.hideComments;
      },
      set(val) {
        this.$store.commit("ui/SET_HIDE_COMMENTS", val);
      }
    }
  }
};
</script>