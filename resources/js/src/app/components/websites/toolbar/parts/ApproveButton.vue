<template>
  <div
    v-if="showButton"
    @click="approve"
    ref="button"
    class="ph-select-none ph-rounded ph-transition-bg ph-transition-color ph-p-4 ph-leading-none ph-cursor-pointer ph-flex ph-items-center ph-text-xs ph-uppercase ph-font-bold ph-leading-none ph-tracking-widest"
    :class="
      approved
        ? 'ph-text-white ph-bg-gray-600'
        : 'ph-bg-green-600 ph-text-white'
    "
    @mouseenter="
      approvalText
        ? showToolTip(approvalText, '.project-huddle-toolbar')
        : false
    "
    @mouseleave="hideToolTip"
  >
    <Spinner :dark="true" :size="10" v-if="loading" />
    <!--prettyhtml-ignore-->
    <svg
      v-else
      xmlns="http://www.w3.org/2000/svg"
      width="10"
      height="10"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="4"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>

    <span class="ph-ml-2 ph-whitespace-no-wrap">{{ approvedText }}</span>
  </div>
</template>
<script>
import Page from "@models/Page";
import Website from "@models/Website";
import currentPage from "@app/components/websites/mixins/currentPage";
import Icon from "../templates/Icon";
import tooltip from "@app/components/websites/mixins/tooltip";
import time from "@app/mixins/time";
import websiteApprovalHistory from "@app/components/websites/mixins/websiteApprovalHistory";
import Spinner from "@app/components/ui/shared/Spinner";
import { getAccessToken } from "@app/store/ajax/ph-fetch-jwt";
import { get } from "vuex-pathify";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "toolbar.approveButton",
  mixins: [currentPage, tooltip, time],
  components: {
    Icon,
    Spinner,
  },
  data() {
    return {
      hovered: false,
      loading: false,
    };
  },
  computed: {
    fetchedToken: get("ui/token@fetched"),
    showButton() {
      return this.website.project_approval;
    },
    website() {
      return Website.query().first();
    },
    item() {
      return this.approvalType === "project" ? "website" : "currentPage";
    },
    approved: {
      get() {
        return this.approvalType === "project"
          ? this?.website?.approved
          : this?.currentPage?.approved;
      },
      set(val) {
        this[this.item].$update({
          approved: val,
        });
      },
    },
    approvedText() {
      if (this.website && this.website.approved) {
        return this.__("Project Approved", "project-huddle");
      }
      return this.approved
        ? this.__("Approved", "project-huddle")
        : this.__("Approve", "project-huddle");
    },
    modelType() {
      return this.approvalType === "project" ? Website : Page;
    },
    model() {
      return this.approvalType === "project" ? this.website : this.currentPage;
    },
    type() {
      return this.approved ? "unapprove" : "approve";
    },
    // move to mixin to use across components, or maybe a getter?
    info() {
      if (this.website.approved) {
        return this?.website?._embedded?.approval_history?.[0]?.[0];
      }
      return this?.currentPage?._embedded?.approval_history?.[0]?.[0];
    },

    author_name() {
      return this?.info?.author_name;
    },
    date() {
      return this?.info?.date;
    },
    approvalType: {
      get() {
        return this.$store.getters["ui/approvalType"](this.website);
      },
      set(val) {
        this.$store.commit("ui/SET_APPROVAL_TYPE", val);
      },
    },
    approvalText() {
      if (!this.approved || !this.author_name || !this.date) {
        return;
      }

      return this.sprintf(
        this.__("By %1s on %2s", "project-huddle"),
        this.author_name,
        this.localTime(this.date)
      );
    },
  },

  methods: {
    register() {
      ph.store.commit("ui/SET_DIALOG", {
        name: "register",
        success: async () => {
          await getAccessToken();
          return this.approve();
        },
      });
    },

    approve() {
      if (this.type === "unapprove" && !this.website.project_unapproval) {
        return;
      }

      if (!this.me || !this.me.id) {
        this.register();
        return;
      }

      this.$store.commit("ui/SET_DIALOG", {
        name: "approval",
        type: this.type,
        success: () => {
          this.loading = true;
          this.save();
        },
      });
    },

    save() {
      this.modelType
        .dispatch("toggleApproval", this.model)
        .then(([data]) => {
          this.$notification({
            text: data.approved
              ? this.__("Approved.", "project-huddle")
              : this.__("Unapproved.", "project-huddle"),
            type: data.approved ? "success" : "",
            duration: 5000,
          });
        })
        .finally(() => {
          this.loading = false;
        });
    },
  },
});
</script>