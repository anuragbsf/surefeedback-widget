<template>
  <div class="ph-threads-list__items" v-loading="loading">
    <template v-if="threads && threads.length">
      <ThreadItem
        v-for="(thread, index) in threads"
        :key="index"
        :thread="thread"
        :resolved="resolved"
      ></ThreadItem>
    </template>

    <template v-else-if="!loading">
      <div
        class="ph-threads-list__items--empty"
        v-if="!total"
      >{{ __("No comments.", "project-huddle") }}</div>
    </template>

    <div class="ph-threads-list__items__load-more" v-if="total && total > threads.length">
      <Badge :value="total - threads.length" type="primary">
        <Button :loading="loadingPage" @click.native="nextPage" size="mini">
          {{
          __("Load More", "project-huddle")
          }}
        </Button>
      </Badge>
    </div>
  </div>
</template>

<script>
import Vue from "vue";
import ThreadItem from "@app/components/items/thread-item.vue";

import { Button, Badge } from "element-ui";

// get api services
import mockupThread from "@app/services/api/mockup-thread.js";
import websiteThread from "@app/services/api/website-thread.js";

// store apis in object
const api = {
  mockups: mockupThread,
  websites: websiteThread
};

import { get } from "@app/utility/functions";

export default {
  props: {
    id: {
      type: Number,
      default: 0
    },
    type: {
      type: String,
      default: "mockups"
    },
    resolved: {
      type: Boolean,
      default: false
    }
  },

  mounted() {
    this.fetch();
  },

  components: {
    Badge,
    Button,
    ThreadItem
  },

  data() {
    return {
      total: 0,
      totalPages: 0,
      perPage: 15,
      currentPage: 1,
      threads: [],
      loading: false,
      loadingPage: false
    };
  },

  methods: {
    // fetch threads
    fetch() {
      if (!this.loadingPage) {
        this.loading = true;
      }

      if (!this.id) {
        return;
      }

      api[this.type]
        .$fetch({
          query: {
            parent_id: this.id,
            per_page: this.prePage,
            page: this.currentPage,
            resolved: this.resolved,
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
        })
        .catch(([xhr, response, textStatus]) => {
          this.loading = false;
          let alert = this.errorMessage(xhr);
          Vue.prototype.$alert(alert.message, alert.title, {
            type: "warning",
            center: true
          });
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
.ph-threads-list__items {
  margin: 1em 0;

  &--empty {
    font-size: 12px;
    opacity: 0.5;
    text-align: center;
    padding: 20px;
  }

  &__load-more {
    margin: 2rem auto;
    text-align: center;
  }
}
</style>
