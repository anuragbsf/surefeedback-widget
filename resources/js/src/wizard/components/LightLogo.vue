<template>
  <Media class="ph-mb-2 ph-w-full" bgClass="ph-bg-gray-100" :retina="retina" :media.sync="media">
    {{ media.id ? __('Change Logo', 'project-huddle') : __('Upload A Logo', 'project-huddle') }}
    <template
      #retina
    >
      <Tooltip>
        <template #reference>
          <Toggle
            data-cy="retina"
            class="ph-items-center"
            active-class="ph-bg-primary"
            border-active-class="ph-border-primary"
            v-model="retina"
          >
            <div class="ph-text-gray-600">{{ __('This is a retina logo', 'project-huddle') }}</div>
          </Toggle>
        </template>
        {{ __('Contrain your logo dimensions by 50%', 'project-huddle')}}
      </Tooltip>
    </template>
  </Media>
</template>

<script>
import Media from "./WPMedia";
import Tooltip from "@app/components/ui/shared/Tooltip";
import Toggle from "@app/components/ui/shared/Toggle";
import { sync } from "vuex-pathify";

export default {
  components: {
    Media,
    Toggle,
    Tooltip
  },
  computed: {
    media: sync("light@media"),
    retina: sync("light@retina")
  }
};
</script>