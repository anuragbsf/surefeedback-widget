<template>
  <div data-cy="panel-footer" class="ph-flex ph-items-center ph-justify-between">
    <div class="ph-w-1/4" v-if="canManage && editLink">
      <Tooltip class="ph-inline ph-py-3">
        <template #reference>
          <a
            :href="editLink"
            target="_blank"
            class="ph-icon ph-inline-flex ph-items-center ph-text-gray-700 ph-text-xs ph-uppercase ph-font-bold ph-tracking-widest"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="feather feather-settings"
            >
              <circle cx="12" cy="12" r="3" />
              <path
                d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
              />
            </svg>
          </a>
        </template>
        {{ __( 'Manage Project', 'project-huddle') }}
      </Tooltip>
    </div>
    <a
      v-else-if="helpLink"
      :href="helpLink"
      target="_blank"
      class="ph-icon ph-w-1/4 ph-flex ph-items-center ph-text-gray-700 ph-text-xs ph-uppercase ph-font-bold ph-tracking-widest"
    >
      <svg viewBox="0 0 512 512" fill="currentColor" class="ph-mr-2" width="10" height="10">
        <path
          d="M256 32C132.3 32 32 132.3 32 256s100.3 224 224 224 224-100.3 224-224S379.7 32 256 32zm20.2 326.7c-.5 17.8-13.7 28.8-30.8 28.3-16.4-.5-29.3-12.2-28.8-30.1.5-17.8 14.1-29.1 30.5-28.6 17.2.5 29.7 12.6 29.1 30.4zm48.7-127.3c-4.2 5.9-13.6 13.5-25.4 22.7l-13.1 9c-6.4 4.9-10.4 10.7-12.5 17.3-1.1 3.5-1.9 12.6-2.1 18.7-.1 1.2-.8 3.9-4.5 3.9h-39.1c-4.1 0-4.6-2.4-4.5-3.6.6-16.6 3-30.3 9.9-41.3 9.3-14.8 35.5-30.4 35.5-30.4 4-3 7.1-6.2 9.5-9.7 4.4-6 8-12.7 8-19.9 0-8.3-2-16.2-7.3-22.8-6.2-7.7-12.9-11.4-25.8-11.4-12.7 0-20.1 6.4-25.4 14.8-5.3 8.4-4.4 18.3-4.4 27.3H175c0-34 8.9-55.7 27.7-68.5 12.7-8.7 28.9-12.5 47.8-12.5 24.8 0 44.5 4.6 61.9 17.8 16.1 12.2 24.6 29.4 24.6 52.6 0 14.3-5 26.3-12.1 36z"
        />
      </svg>
      {{ __( 'Help', 'project-huddle' ) }}
    </a>

    <div class="ph-flex-1 ph-text-center">
      <Tooltip v-if="website && website.approved" class="ph-cursor-pointer">
        <template #reference>
          <div
            class="ph-p-3 ph-leading-none ph-inline-flex ph-items-center ph-bg-green-200 ph-rounded ph-text-sm ph-font-bold ph-text-green-700"
          >
            <!-- prettyhtml-ignore -->
            <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="ph-mr-1">
          <polyline points="20 6 9 17 4 12" />
        </svg>
            {{ __('Project Approved', 'project-huddle') }}
          </div>
        </template>
        {{ websiteApprovalText }}
      </Tooltip>
      <Progress v-else class="ph-py-3 ph-cursor-pointer" @click.native="openPages" />
    </div>

    <div class="ph-w-1/4 ph-flex ph-justify-end">
      <template v-if="me && me.id">
        <UserMenu data-cy="user-avatar-menu" position="top-right"></UserMenu>
      </template>

      <template v-else>
        <div
          class="ph-text-xs ph-uppercase ph-font-bold ph-tracking-widest ph-cursor-pointer"
          @click="login"
        >{{ __('LogIn', 'project-huddle' ) }}</div>
      </template>
    </div>
  </div>
</template>

<script>
import UserMenu from "../parts/UserMenu";
import Progress from "@app/components/websites/panel/parts/pages/parts/PageProgressBar";
import Tooltip from "@app/components/ui/shared/Tooltip";

import Website from "@models/Website";

import websiteApprovalHistory from "@app/components/websites/mixins/websiteApprovalHistory";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "panel.footer",
  mixins: [websiteApprovalHistory],
  components: {
    UserMenu,
    Progress,
    Tooltip
  },
  computed: {
    canManage() {
      return this?.me?.capabilities?.["edit_ph-websites"];
    },
    helpLink() {
      return PH_Settings?.help_link;
    },
    editLink() {
      return PH_Settings?.edit_link;
    }
  },
  methods: {
    login() {
      this.$store.commit("ui/SET_DIALOG", {
        name: "login"
      });
    },
    openPages() {
      this.$store.commit("ui/SET_PANEL", "pages");
    }
  }
});
</script>