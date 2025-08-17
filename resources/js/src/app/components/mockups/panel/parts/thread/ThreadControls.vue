<template>
  <div class="ph-comment-item-details ph-flex ph-items-center ph--mx-2 ph-text-gray-500">
    <Tooltip data-cy="location" @click.native="navigate" class="ph-cursor-pointer ph-p-2">
      <template #reference>
        <a :href="thread.link" @click.prevent aria-label="View comment location">
          <feather type="map-pin" size="12" stroke-width="2" />
        </a>
      </template>

      <span class="ph-flex ph-items-center">
        {{ __('View Location', 'project-huddle' ) }}
        <feather size="10" type="arrow-right" stroke-width="2" />
      </span>
    </Tooltip>

    <Tooltip data-cy="reply" @click.native="navigate" class="ph-cursor-pointer ph-p-2">
      <feather slot="reference" type="corner-up-left" size="12" stroke-width="2" />
      <span class="ph-flex ph-items-center">
        {{ __('Reply', 'project-huddle' ) }}
        <feather type="arrow-right" size="10" stroke-width="2" />
      </span>
    </Tooltip>
  </div>
</template>

<script>
import Tooltip from "@app/components/ui/shared/Tooltip";

let { registerComponent } = ph.components;
export default registerComponent({
  name: "panel.threads.threadControls",
  props: {
    thread: Object
  },

  components: {
    Tooltip
  },

  methods: {
    navigate() {
      this.$emit("navigate");
    }
  }
});
</script>
