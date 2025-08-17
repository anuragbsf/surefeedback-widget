<template>
  <div
    class="
      ph-toolbar__controls
      ph-bg-dark-gray-800
      ph-shadow-lg
      ph-text-gray-600
      ph-flex
      ph-items-center
      ph-justify-center
      md:ph-justify-between
      ph-px-3 ph-select-none
    "
    data-cy="toolbar-controls"
  >
    <LogoBreadcrumbs class="ph-py-4 ph-items-center" />
    <div class="ph-flex ph-items-center ph-space-x-3 ph-ml-4">
      <CommentsIcon class="ph-w-10 ph-py-4" data-cy="toggle-comments" />
      <ImagesIcon class="ph-w-10 ph-py-4" data-cy="toggle-images" />

      <ActivityIcon
        class="ph-w-10 ph-py-4 md:ph-block ph-hidden"
        data-cy="toggle-activity"
      />
      <EyeIcon
        class="ph-w-10 ph-py-4 md:ph-block ph-hidden"
        data-cy="toggle-visibility"
      />
      <SettingsIcon
        class="ph-w-10 ph-py-4 md:ph-block ph-hidden"
        data-cy="toggle-settings"
      />
      <DeadlineIcon class="ph-w-10 ph-py-4" />

      <!-- Request Changes Button with Dropdown -->
      <div v-if="isLoggedIn && canShowRequestChange" class="ph-relative">
        <div
          @click="toggleRequestForm"
          class="
            ph-w-10
            ph-py-4
            ph-flex
            ph-justify-center
            ph-items-center
            ph-cursor-pointer
          "
          data-cy="request-changes-button"
          style="height: 40px"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="feather feather-repeat"
          >
            <polyline points="17 1 21 5 17 9"></polyline>
            <path d="M3 11V9a4 4 0 0 1 4-4h14"></path>
            <polyline points="7 23 3 19 7 15"></polyline>
            <path d="M21 13v2a4 4 0 0 1-4 4H3"></path>
          </svg>
        </div>

        <!-- Tooltip opens above the button -->
        <div
          v-if="showRequestForm"
          class="ph-absolute ph-right-0 ph-z-50 ph-w-96"
          :style="{ bottom: '100%', marginBottom: '8px' }"
        >
          <RequestChangeMockup
            :users="members"
            :current-user="currentUser"
            @cancel="closeRequestForm"
            @submit-request="handleSubmitRequest"
            tooltip-position="top"
          />
        </div>
      </div>

      <UserMenu class="ph-w-10 ph-py-4" position="top-right" />
      <ApproveButton data-cy="approve" />
    </div>
  </div>
</template>

<script>
import LogoBreadcrumbs from "@app/components/mockups/shared/LogoBreadcrumbs";
import CommentsIcon from "./parts/CommentsIcon";
import ImagesIcon from "./parts/ImagesIcon";
import EyeIcon from "./parts/EyeIcon";
import UserMenu from "./parts/UserMenu";
import ActivityIcon from "./parts/ActivityIcon";
import ApproveButton from "./parts/ApproveButton";
import SettingsIcon from "./parts/SettingsIcon";
import DeadlineIcon from "./parts/DeadlineIcon";

import Image from "@models/Image";

import { sync, get } from "vuex-pathify";
import ResizeObserver from "resize-observer-polyfill";
import RequestChangeMockup from "./parts/RequestChangeMockup";
import Members from "@app/components/mockups/threads/parts/Members";

import User from "@models/User";

export default {
  components: {
    LogoBreadcrumbs,
    CommentsIcon,
    UserMenu,
    ImagesIcon,
    EyeIcon,
    ActivityIcon,
    ApproveButton,
    SettingsIcon,
    DeadlineIcon,
    RequestChangeMockup,
  },
  props: {
    project: { type: Object },
  },
  data() {
    return {
      showRequestForm: false,
    };
  },
  computed: {
    toolbarHeight: sync("ui/toolbarHeight"),
    image() {
      return Image.query().where("slug", this?.$route?.params?.slug).first();
    },
    members() {
      return this.$store.getters["entities/users/all"];
    },
    currentUser: get("entities/users/me"),
    isLoggedIn() {
      // Check for the presence of a valid user object
      return (
        !!this.currentUser?.id && this.currentUser?.id !== "rest_not_logged_in"
      );
    },
    canShowRequestChange() {
      return this.project?.request_change || false;
    },
    thread() {
      return {
        assigned: null,
      };
    },
  },
  mounted() {
    this.dynamicHeight();
    document.addEventListener("click", this.handleClickOutside);
  },
  beforeDestroy() {
    document.removeEventListener("click", this.handleClickOutside);
  },
  methods: {
    toggleGrid() {
      this.$store.set("ui/grid@open", !this.$store.get("ui/grid@open"));
    },
    dynamicHeight() {
      new ResizeObserver(() => {
        this.toolbarHeight = this.$el.offsetHeight;
      }).observe(this.$el);
    },
    toggleRequestForm(event) {
      if (event) {
        event.stopPropagation();
      }
      this.showRequestForm = !this.showRequestForm;
    },
    closeRequestForm() {
      this.showRequestForm = false;
    },
    handleSubmitRequest(request) {
      this.closeRequestForm();
    },
    handleClickOutside(event) {
      const requestButton = this.$el.querySelector(
        '[data-cy="request-changes-button"]'
      );
      const requestForm = this.$el.querySelector(".ph-request-changes");

      if (
        this.showRequestForm &&
        requestForm &&
        !requestForm.contains(event.target) &&
        requestButton &&
        !requestButton.contains(event.target)
      ) {
        this.closeRequestForm();
      }
    },
  },
};
</script>

<style scoped>
.project-huddle-toolbar {
  -webkit-transform: translate3d(0px, 0px, 0px);
  transform: translate3d(0px, 0px, 0px);
  max-width: 100vw;
  position: fixed;
  border: none;
  margin: 0;
  box-shadow: 0 2.8px 2.2px rgba(0, 0, 0, 0.02),
    0 6.7px 5.3px rgba(0, 0, 0, 0.028), 0 12.5px 10px rgba(0, 0, 0, 0.035),
    0 22.3px 17.9px rgba(0, 0, 0, 0.042), 0 41.8px 33.4px rgba(0, 0, 0, 0.05),
    0 100px 80px rgba(0, 0, 0, 0.07);
  border-radius: 3px;
}
</style>
