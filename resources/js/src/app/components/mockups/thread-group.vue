<template>
  <ListGroup>
    <template v-slot:title-left>
      <Tooltip
        :content="
          sprintf(
            __('%1d of %2d resolved', 'project-huddle'),
            resolved,
            calculatedTotal
          )
        "
        placement="top-start"
      >
        <Progress
          class="ph-project-listing__group--progress"
          :show-text="false"
          type="circle"
          :width="25"
          :stroke-width="4"
          :percentage="percentage"
          :status="allResolved ? 'success' : null"
        ></Progress>
      </Tooltip>

      <div class="ph-project-listing__title-text" v-html="page.title.rendered"></div>

      <a :href="page.link" class="page-link">{{ page.page_url }}</a>
    </template>

    <template v-slot:title-right>
      <CommentIcon v-if="total">
        {{
        sprintf(__("%s conversations", "project-huddle"), total)
        }}
      </CommentIcon>
    </template>

    <template v-slot:list v-loading="loading">
      <template v-if="threads.length">
        <ThreadItem v-for="(thread, index) in threads" :key="index" :thread="thread"></ThreadItem>
      </template>

      <template v-else-if="!loading">
        <div
          class="ph-project-listing__empty"
          v-if="!calculatedTotal"
        >{{ __("No comments.", "project-huddle") }}</div>
        <div
          class="ph-project-listing__empty"
          v-else
        >{{ __("All conversations resolved.", "project-huddle") }}</div>
      </template>
    </template>

    <template v-slot:footer>
      <div class="ph-project-listing__load-more" v-if="total && total > threads.length">
        <Button :loading="loadingPage" @click.native="nextPage" round size="mini">
          {{
          sprintf(
          __("Load More (%d remaining)", "project-huddle"),
          total - threads.length
          )
          }}
        </Button>
      </div>

      <ResolvedGroup :page="page"></ResolvedGroup>
    </template>
  </ListGroup>
</template>

<script>
import Vue from "vue";
import ListGroup from "@app/components/items/base/list-group.vue";
import ThreadItem from "@app/components/items/thread-item.vue";
import ResolvedGroup from "@app/components/items/resolved-group.vue";
import WebsiteThread from "@app/store/models/WebsiteThread";
import CommentIcon from "@app/components/ui/comment-icon.vue";

import { Button, Progress, Tooltip } from "element-ui";

import { get } from "@app/utility/functions";

export default {
  props: {
    page: {
      type: Object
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
    ListGroup,
    ThreadItem,
    CommentIcon,
    ResolvedGroup,
    Button,
    Progress,
    Tooltip
  },

  mounted() {
    this.fetch();
  },

  computed: {
    calculatedTotal() {
      return this.resolved && !this.total ? this.resolved : this.total;
    },

    percentage() {
      if (this.loading) {
        return 0;
      }

      return this.calculatedTotal
        ? Math.round((this.resolved / this.calculatedTotal) * 100)
        : 0;
    },

    allResolved() {
      return this.percentage == 100;
    },

    resolved() {
      return get(["page", "resolve_status", "resolved"], this) || 0;
    }
  },

  methods: {
    // fetch threads
    fetch() {
      if (!this.loadingPage) {
        this.loading = true;
      }

      WebsiteThread.dispatch("$fetch", {
        query: {
          parent_id: this.page.id,
          per_page: this.prePage,
          page: this.currentPage,
          resolved: false,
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
          this.loadingPage = false;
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

  &__title {
    a.page-link {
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
