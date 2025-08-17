<template>
  <div>
    <ListGroup>
      <template v-slot:title-left>
        <Tooltip
          :content="
            sprintf(
              __('%1d of %2d resolved', 'project-huddle'),
              resolvedThreads,
              totalThreads
            )
          "
          placement="top-start"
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

        <div class="ph-project-listing__title-text" v-html="item.title.rendered"></div>

        <div class="page-link">{{ item.page_url }}</div>
      </template>

      <template v-slot:title-right>
        <CommentIcon :class="{ 'is-grey': !totalThreads }">
          {{
          sprintf(__("%s conversations", "project-huddle"), totalThreads)
          }}
        </CommentIcon>
      </template>
    </ListGroup>
  </div>
</template>

<script>
import Vue from "vue";
import ListGroup from "@app/components/items/base/list-group.vue";
import WebsiteThread from "@app/store/models/WebsiteThread";
import MockupThread from "@app/store/models/MockupThread";
import CommentIcon from "@app/components/ui/comment-icon.vue";

import { Progress, Tooltip } from "element-ui";

import { get } from "@app/utility/functions";

// store classes in object
const classes = {
  mockups: MockupThread,
  websites: WebsiteThread
};

export default {
  props: {
    item: {
      type: Object
    },
    type: {
      type: String
    }
  },

  data() {
    return {
      total: 0,
      totalPages: 0,
      perPage: 10,
      currentPage: 1,
      threads: [],
      load: false,
      loading: false,
      loadingPage: false
    };
  },

  components: {
    ListGroup,
    CommentIcon,
    Progress,
    Tooltip
  },

  computed: {
    totalThreads() {
      return get(["item", "resolve_status", "total"], this) || 0;
    },

    resolvedThreads() {
      return get(["item", "resolve_status", "resolved"], this) || 0;
    },

    percentage() {
      return this.totalThreads
        ? Math.round((this.resolvedThreads / this.totalThreads) * 100)
        : 0;
    },

    allResolved() {
      return this.percentage == 100;
    },

    resolved() {
      return get(["item", "resolve_status", "resolved"], this) || 0;
    }
  }
};
</script>

<style lang="scss">
.ph-project-listing {
  width: 100%;

  &__comment-tag.el-tag--mini {
    font-size: 10px;
  }

  &__empty {
    font-size: 12px;
    opacity: 0.5;
    text-align: center;
  }

  &__group {
    border: 1px solid transparent;
  }

  &__group.hoverable .ph-project-listing__title {
    transition: box-shadow 0.35s ease, border-color 0.35s ease;
    &:hover {
      border-color: #ebeef5;
      box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    }
  }

  &__title {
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

  &__load-more {
    text-align: center;
    margin: 0 auto 20px auto;
  }
}
</style>
