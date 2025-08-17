<template>
  <component
    v-bind:is="projectComponent"
    v-on:clicked="loadProject"
    :title="title"
    :link="link"
    class="ph-project-card"
  >
    <template v-slot:image>
      <MockupBackgroundImage :id="id"></MockupBackgroundImage>
    </template>

    <template v-slot:body>
      <ApprovalBadge
        style="margin-left: 10px"
        v-if="website && website.approved"
        :by="approvedBy"
        :on="approvedOn"
      />
      <MockupImageStatus
        v-else
        class="ph-project-card__status-bar"
        :total="total"
        :approved="approved"
      >
        <template v-slot:title>{{ approvalTitle }}</template>
        <template v-slot:approval-label>{{ approvalLabel }}</template>
      </MockupImageStatus>
    </template>

    <template v-slot:footer>
      <AvatarStack :members="members" :limit="3"></AvatarStack>
      <ImageCommentStatus v-bind="resolveStatus"></ImageCommentStatus>
    </template>
  </component>
</template>

<script>
import CardImage from "@app/components/mockup-images/card-image.vue";
import MockupBackgroundImage from "@app/components/images/mockup-background-image.vue";
import ImageCommentStatus from "@app/components/status/image-comment-status.vue";
import MockupImageStatus from "@app/components/status/mockup-image-status.vue";
import AvatarStack from "@app/components/members/avatar-stack.vue";
import GridItem from "@app/components/items/base/grid-item.vue";
import ListItem from "@app/components/items/base/list-item.vue";
import ApprovalBadge from "@app/components/status/approval-badge.vue";

import Mockup from "@app/store/models/Mockup";
import Website from "@app/store/models/Website";

import _get from "lodash.get";

// store classes in object
const classes = {
  mockups: Mockup,
  websites: Website,
};

export default {
  props: {
    title: {
      type: String,
      default: "Untitled",
    },

    members: {
      type: Array,
      default() {
        return [];
      },
    },

    itemsStatus: {
      type: Object,
      default: () => {
        return {
          on: "",
          by: "",
          total: 0,
          approved: null,
        };
      },
    },

    resolveStatus: {
      type: Object,
      default: () => {
        return {
          on: "",
          by: "",
          total: 0,
          resolved: 0,
        };
      },
    },

    avatarLimit: {
      type: Number,
      default: 3,
    },

    link: {
      type: String,
      default: "",
    },

    id: {
      type: Number,
      default: 0,
    },

    layout: {
      type: String,
      default: "list",
    },
  },

  components: {
    MockupBackgroundImage,
    CardImage,
    ImageCommentStatus,
    MockupImageStatus,
    AvatarStack,
    ApprovalBadge,
  },

  computed: {
    website() {
      if (this.$store.getters["entities/websites/query"]) {
        return this.$store.getters["entities/websites/query"]().first();
      }
      return null;
    },
    lastHistory() {
      return _get(this, "item.approved")
        ? _get(this, "item._embedded.approval_history.0.0")
        : _get(this, "website._embedded.approval_history.0.0");
    },
    approvedBy() {
      return _get(this, "lastHistory.author_name");
    },
    approvedOn() {
      return _get(this, "lastHistory.date");
    },
    type() {
      return _.isUndefined(this.itemsStatus.approved) ? "resolve" : "approve";
    },
    approvalTitle() {
      return this.type == "resolve"
        ? this.__("Conversations", "project-huddle")
        : this.__("Approval", "project-huddle");
    },
    approvalLabel() {
      return this.type == "resolve"
        ? this.__("Resolved", "project-huddle")
        : this.__("Approved", "project-huddle");
    },
    titleWithFallback() {
      return this.title ? this.title : "Untitled";
    },
    projectComponent() {
      return this.layout == "grid" ? GridItem : ListItem;
    },
    approved() {
      return this.type == "resolve"
        ? this.resolveStatus.resolved
        : this.itemsStatus.approved;
    },

    total() {
      return this.type == "resolve"
        ? this.resolveStatus.total
        : this.itemsStatus.total;
    },

    remaining() {
      return this.total - this.approved;
    },

    percentage() {
      return parseInt((this.approved / this.total) * 100);
    },

    barStatus() {
      return this.percentage === 100 ? "success" : null;
    },
  },
  methods: {
    loadProject() {
      this.$emit("selected");
    },
  },
};
</script>

<style lang="scss">
.ph-project-card {
  &__status-bar {
    margin-bottom: 22px;
    display: block;
  }
}
</style>