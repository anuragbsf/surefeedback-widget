<template>
  <div class="ph-resolved-thread-group__wrap">
    <div class="ph-resolved-thread-group__threads" v-loading="loading">
      <ThreadItem
        v-for="(thread, index) in threads"
        :key="index"
        :thread="thread"
      ></ThreadItem>
    </div>
    <div
      class="ph-resolved-thread-group__load-more"
      v-if="total && total > threads.length"
    >
      <Button
        :loading="loadingPage"
        @click.native="nextPage"
        round
        size="mini"
        >{{
          sprintf(
            __("Load More (%d remaining)", "project-huddle"),
            total - threads.length
          )
        }}</Button
      >
    </div>
  </div>
</template>

<script>
import Vue from "vue";
import ThreadItem from "@app/components/items/thread-item.vue";
import WebsiteThread from "@app/store/models/WebsiteThread";
import MockupThread from "@app/store/models/MockupThread";
import { Button, Collapse, CollapseItem } from "element-ui";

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
      type: String,
      default: "mockups"
    }
  },

  data() {
    return {
      total: 0,
      totalPages: 0,
      perPage: 10,
      currentPage: 1,
      threads: [],
      loading: false,
      loadingPage: false
    };
  },

  components: {
    ThreadItem,
    Button
  },

  mounted() {
    if (!this.threads.length) {
      this.fetch();
    }
  },

  methods: {
    // fetch threads
    fetch() {
      if (!this.loadingPage) {
        this.loading = true;
      }

      classes[this.type]
        .dispatch("$fetch", {
          query: {
            parent_id: this.item.id,
            per_page: this.prePage,
            page: this.currentPage,
            resolved: true,
            _embed: true
          },
          options: {
            commit: false
          }
        })
        .then(([data, textStatus, request]) => {
          this.threads = [...this.threads, ...data];
          this.loading = false;
          this.loadingPage = false;
          this.totalPages = parseInt(
            request.getResponseHeader("X-WP-TotalPages")
          );
          this.total = parseInt(request.getResponseHeader("X-WP-Total"));
        });
    },

    nextPage() {
      this.loadingPage = true;
      this.currentPage++;
      this.fetch();
    }
  }
};
</script>

<style lang="scss">
.ph-resolved-thread-group {
  &__load-more {
    text-align: center;
    margin: 0 auto 20px auto;
  }

  &__wrap {
    padding-bottom: 30px;
  }
}
.ph-resolved-thread-group__threads {
  margin-bottom: 30px;

  .ph-thread-item {
    background: rgba(#5cb85c, 0.25);
    color: #6db18f;

    &__content {
      text-decoration: line-through;
    }

    .ph-comment-count-icon {
      background: #5cb85c;

      &:after {
        border-color: transparent #5cb85c;
      }
    }
  }
}
</style>
