<template>
  <div class="ph-item-heading">
    <div class="ph-item-heading__left">
      <Tooltip
        :content="
          sprintf(__('%1d of %2d resolved', 'project-huddle'), resolved, total)
        "
        placement="top"
      >
        <Progress
          class="ph-project-listing__group--progress"
          :show-text="false"
          type="circle"
          :width="16"
          :stroke-width="3"
          :percentage="percentage"
          :status="allResolved ? 'success' : null"
        ></Progress>
      </Tooltip>

      <div class="ph-item-heading__background" v-if="type === 'mockups'">
        <BackgroundImage :id="item.id" style="height: 100%;"></BackgroundImage>
      </div>

      <div class="ph-project-listing__title-text" v-html="item.title.rendered"></div>

      <div class="page-link">{{ item.page_url }}</div>
    </div>

    <div class="ph-item-heading__right">
      <ApprovalBadge v-if="approved" :by="approvedBy" :on="approvedOn" />
      <Tooltip
        :content="
          sprintf(__('%1d unresolved comments', 'project-huddle'), unresolved)
        "
        placement="top"
      >
        <CommentIcon :class="{ 'is-grey': !unresolved }">
          {{
          unresolved
          }}
        </CommentIcon>
      </Tooltip>
    </div>
  </div>
</template>

<script>
import { Tooltip, Progress } from "element-ui";
import CommentIcon from "@app/components/ui/comment-icon.vue";
import BackgroundImage from "@app/components/images/image-background-image.vue";
import ApprovalBadge from "@app/components/status/approval-badge.vue";
import { get } from "@app/utility/functions";
import _get from "lodash.get";
import Website from "@models/Website";

export default {
  props: ["item", "type"],

  components: {
    ApprovalBadge,
    Tooltip,
    Progress,
    CommentIcon,
    BackgroundImage
  },

  computed: {
    project() {
      return Website.query().first();
    },
    lastHistory() {
      return _get(this, "item.approved")
        ? _get(this, "item._embedded.approval_history.0.0")
        : _get(this, "project._embedded.approval_history.0.0");
    },
    approved() {
      return _get(this, "project.approved") || _get(this, "item.approved");
    },
    approvedBy() {
      return _get(this, "lastHistory.author_name");
    },
    approvedOn() {
      return _get(this, "lastHistory.date");
    },
    total() {
      return get(["item", "resolve_status", "total"], this) || 0;
    },

    resolved() {
      return get(["item", "resolve_status", "resolved"], this) || 0;
    },

    unresolved() {
      return this.total - this.resolved;
    },

    percentage() {
      return this.total ? Math.round((this.resolved / this.total) * 100) : 0;
    },

    allResolved() {
      return this.percentage == 100;
    }
  }
};
</script>

<style lang="scss" scoped>
.ph-item-heading {
  text-transform: none;
  line-height: 1.4em;
  font-style: normal;
  font-size: 16px;
  color: #222;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  border-radius: 4px;
  white-space: nowrap;

  &__left,
  &__right {
    flex: 1 1 auto;
    display: flex;
    align-items: center;

    > * {
      margin-right: 10px;
    }
  }

  &__right {
    justify-content: flex-end;

    > * {
      margin-left: 5px;
    }
  }

  &__left {
    flex-wrap: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &__background {
    width: 60px;
    height: 44.5px;
    overflow: hidden;
    border-radius: 3px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.05);
    flex: 0 0 60px;
  }

  .page-link {
    display: block;
    opacity: 0.5;
    font-weight: normal;
    font-size: 50%;
    text-decoration: none;
    color: inherit;
    border: none;
  }
}
</style>
