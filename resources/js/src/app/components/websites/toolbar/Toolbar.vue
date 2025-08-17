<template>
  <Toolbar v-if="shouldShowToolbar">
    <div
      class="ph-toolbar__controls ph-flex ph-items-center ph-p-3 ph-pl-1"
      data-cy="toolbar-controls"
    >
      <Logo
        v-if="showAdditionalItems"
        class="ph-logo ph-mr-5 ph-ml-2 ph-object-contain"
        style="max-height: 30px; max-width: none; width: auto"
      />
      <CommentsIcon class="ph-mr-3 ph-icon__logo" data-cy="toggle-comments" />
      <div class="ph-mr-2 ph-flex ph-items-center" v-if="showAdditionalItems">
        <PagesIcon class="ph-mr-1 ph-icon__pages" data-cy="toggle-pages" />
        <ActivityIcon
          class="ph-mr-1 ph-icon__activity"
          data-cy="toggle-activity"
        />
        <EyeIcon class="ph-mr-1 ph-icon__eye" data-cy="toggle-visibility" />
        <RequestChangeIcon
          v-if="isLoggedIn && canRequestChange"
          class="ph-mr-1 ph-icon__eye"
          @request-change="OpenRequestChange"
          data-cy="request-change"
        />
        <DeadlineIcon class="ph-mr-1" />
      </div>
      <ApproveButton
        class="ph-mr-3 ph-approve-button"
        :approved="approved"
        data-cy="approve"
      />
      <CommentButton class="ph-comment-button" data-cy="comment" />
    </div>
  </Toolbar>
</template>

<script>
import Page from "@models/Page";

import Toolbar from "./templates/ToolbarTemplate";
import ApproveButton from "./parts/ApproveButton";
import CommentButton from "./parts/CommentButton";
import CommentsIcon from "./parts/CommentsIcon";
import PagesIcon from "./parts/PagesIcon";
import ActivityIcon from "./parts/ActivityIcon";
import EyeIcon from "./parts/EyeIcon";
import Logo from "./parts/Logo";
import RequestChangeIcon from "./parts/RequestChangeIcon";
import DeadlineIcon from "./parts/DeadlineIcon";
import currentPage from "@app/components/websites/mixins/currentPage";
let { registerComponent } = ph.components;
import windowWidth from "@app/components/websites/mixins/windowWidth";
import { get, sync } from "vuex-pathify";

export default registerComponent({
  name: "toolbar",
  mixins: [currentPage, windowWidth],
  components: {
    Toolbar,
    Logo,
    ApproveButton,
    CommentButton,
    CommentsIcon,
    ActivityIcon,
    PagesIcon,
    EyeIcon,
    RequestChangeIcon,
    DeadlineIcon,
  },

  data() {
    return {
      open: false,
      hovered: false,
      shouldShowToolbar: true,
    };
  },

  props: {
    loading: Boolean,
  },

  watch: {
    show() {
      this.hideComments = false;
    },
    open(val) {
      localStorage.setItem("ph-toolbar-open", val);
    },
  },

  mounted() {
    this.open = localStorage.getItem("ph-toolbar-open") !== "false";
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has("bricks") && urlParams.get("bricks") === "run") {
      this.shouldShowToolbar = false;
    }
  },

  computed: {
    showAdditionalItems() {
      if (PH_Settings.simple_toolbar) {
        return false;
      }
      return this.windowWidth > 780;
    },
    canPublishWebsites() {
      return this?.me?.capabilities?.["publish_ph-webpages"];
    },
    approved: {
      get() {
        return this?.currentPage?.approved === "approved";
      },
      set(val) {
        this.currentPage.$update({
          approved: val,
        });
      },
    },
    enabled: {
      get(val) {
        return this.$store.state.ui.commentMode;
      },
      set(val) {
        this.$store.commit("ui/SET_COMMENT_MODE", val);
      },
    },

    show() {
      return this.$store.state.entities["website-threads"].active;
    },

    showResolved() {
      return this.$store.state.ui.showResolved;
    },

    hideComments: {
      get(val) {
        return this.$store.state.ui.hideComments;
      },
      set(val) {
        this.$store.commit("ui/SET_HIDE_COMMENTS", val);
      },
    },

    fetching() {
      return this.$store.state.ui.fetching.comments;
    },

    resolveStatus() {
      return (
        this?.currentPage?.resolve_status || {
          total: 0,
          resolved: 0,
        }
      );
    },

    commentCount() {
      return this.showResolved
        ? this.resolveStatus.total
        : this.resolveStatus.total - this.resolveStatus.resolved;
    },
    currentUser: get("entities/users/me"),
    isLoggedIn() {
      // Check for the presence of a valid user object
      return (
        !!this.currentUser?.id && this.currentUser?.id !== "rest_not_logged_in"
      );
    },
    website() {
      if (this.$store.getters["entities/websites/query"]) {
        return this.$store.getters["entities/websites/query"]().first();
      }
      return null;
    },
    canRequestChange() {
      return this.website?.request_change || false;
    },
  },

  methods: {
    approve() {
      this.$store.commit("ui/SET_DIALOG", {
        name: "approval",
        type: this.approved ? "unapprove" : "approve",
        success: (type) => {
          Page.dispatch("toggleApproval", this.currentPage);
        },
      });
    },
    reject() {
      this.$store.commit("ui/SET_DIALOG", {
        name: "approval",
        type: "reject",
        success: () => {
          console.log("reject");
        },
      });
    },
    toggleComments() {
      this.$store.set(
        "ui/panel",
        this.$store.get("ui/panel") === "comments" ? "" : "comments"
      );
    },

    togglePages() {
      this.$store.set(
        "ui/panel",
        this.$store.get("ui/panel") === "pages" ? "" : "pages"
      );
    },

    toggleActivity() {
      this.$store.set(
        "ui/panel",
        this.$store.get("ui/panel") === "activity" ? "" : "activity"
      );
    },
    OpenRequestChange() {
      this.$store.commit("ui/SET_DIALOG", {
        name: "request",
      });
    },
  },
});
</script>
