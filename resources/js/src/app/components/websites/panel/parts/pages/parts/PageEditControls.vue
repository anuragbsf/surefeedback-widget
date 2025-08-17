<template>
  <div class="ph-flex ph-items-center ph-justify-end">
    <div
      class="ph-opacity-0 group-hover:ph-opacity-100 ph-transition-opacity ph-transition-250 ph-ml-auto ph-flex ph-items-center ph-justify-end ph-absolute ph-top-0 ph-right-0 ph-mt-10 ph-mr-2"
    >
      <Tooltip
        class="ph-text-gray-500 ph-mx-1 ph-cursor-pointer"
        v-if="canEdit"
        @click.native="$emit('edit')"
      >
        <template #reference>
          <!--prettyhtml-ignore-->
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-edit-2">
              <polygon points="16 3 21 8 8 21 3 21 3 16 16 3" />
            </svg>
        </template>
        {{ __('Edit', 'project-huddle') }}
      </Tooltip>

      <Tooltip
        v-if="canDelete"
        class="ph-text-gray-500 ph-mx-1 ph-cursor-pointer"
        @click.native="$emit('trash')"
      >
        <template #reference>
          <!--prettyhtml-ignore-->
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-trash">
              <polyline points="3 6 5 6 21 6" />
              <!--prettyhtml-ignore-->
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
        </template>
        {{ __('Trash', 'project-huddle') }}
      </Tooltip>
    </div>
  </div>
</template>

<script>
import Tooltip from "@app/components/ui/shared/Tooltip";
let { registerComponent } = ph.components;

export default registerComponent({
  name: "panel.pages.pageEditControls",
  components: {
    Tooltip
  },
  props: {
    page: Object
  },
  computed: {
    canEdit() {
      return this?.me?.capabilities?.["edit_ph-webpages"];
    },
    canDelete() {
      return this?.me?.capabilities?.["delete_ph-webpages"];
    }
  }
});
</script>