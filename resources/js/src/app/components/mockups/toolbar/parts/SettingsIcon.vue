<template>
  <div v-if="canManage || project.project_download">
    <Dropdown placement="top-right" class="ph-z-50">
      <template #trigger>
        <Tooltip>
          <template #reference>
            <div class="ph-flex ph-justify-center ph-cursor-pointer">
              <feather style="display: block" type="sliders" size="18" stroke-width="2" />
            </div>
          </template>
          {{ __( 'Options', 'project-huddle') }}
        </Tooltip>
      </template>
      <div class="ph-space-y-3">
        <a
          data-cy="download-link"
          :href="link"
          :download="linkName"
          v-if="project.project_download"
          class="ph-space-x-2 ph-flex ph-cursor-pointer ph-text-gray-600 ph-items-center ph-whitespace-no-wrap ph-px-1 ph-select-none"
        >
          <feather type="download-cloud" size="12" stroke-width="3" />
          <div>{{ __('Download', 'project-huddle')}}</div>
        </a>

        <div
          v-if="canManage"
          data-cy="share"
          @click="openShareDialog"
          class="ph-space-x-2 ph-flex ph-cursor-pointer ph-text-gray-600 ph-items-center ph-whitespace-no-wrap ph-px-1 ph-select-none"
        >
          <feather type="share-2" size="12" stroke-width="3" />
          <div>{{__('Share', 'project-huddle')}}</div>
        </div>

        <div
          v-if="canManage"
          @click="dialog = true"
          data-cy="settings"
          class="ph-space-x-2 ph-flex ph-cursor-pointer ph-text-gray-600 ph-items-center ph-whitespace-no-wrap ph-px-1 ph-select-none"
        >
          <feather type="lock" size="12" stroke-width="3" />
          <div>{{__('Settings', 'project-huddle')}}</div>
        </div>
        <template v-if="canManage && editLink">
          <div class="ph-border-t ph-border-gray-300"></div>
          <a
            :href="editLink"
            target="_blank"
            data-cy="edit-project"
            class="ph-flex ph-space-x-2 ph-text-gray-600 ph-items-center ph-whitespace-no-wrap ph-px-1 ph-select-none"
          >
            <feather type="external-link" size="12" stroke-width="3" />
            <span>{{__('Edit Project', 'project-huddle')}}</span>
          </a>
        </template>
      </div>
    </Dropdown>
  </div>
</template>

<script>
import Tooltip from "@app/components/ui/shared/Tooltip";
import Dropdown from "@app/components/ui/shared/Dropdown";
import { sync } from "vuex-pathify";

export default {
  components: {
    Tooltip,
    Dropdown,
  },
  computed: {
    canManage() {
      return this?.me?.capabilities?.["edit_ph-projects"];
    },
    editLink() {
      return PH_Settings?.edit_link;
    },
    dialog: sync("ui/settingsDialog"),
    isPdf() {
      return (
        this.currentImage?.embedded("wp:featuredmedia")?.mime_type ===
        "application/pdf"
      );
    },
    link() {
      return ph.hooks.applyFilters(
        "image_download_link",
        this.currentImage?.embedded("wp:featuredmedia")?.source_url
      );
    },
    linkName() {
      if (this.isPdf) {
        return (
          this.currentImage?.embedded("wp:featuredmedia")?.title?.rendered ||
          this.link
        );
      }
      return this.currentImage?.title?.rendered;
    },
  },
  methods: {
    openShareDialog() {
      this.$store.commit("ui/SET_DIALOG", {
        name: "share-project",
        data: {
          link: this.project.link,
        },
      });
    },
  },
};
</script>