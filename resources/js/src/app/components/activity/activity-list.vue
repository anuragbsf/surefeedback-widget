<template>
  <div class="project-huddle" v-loading="fetching">
    <div
      v-if="activity.length == 0 && !fetching"
      class="activity__none"
    >{{__("No activity!", "project-huddle")}}</div>

    <activity-list-item
      v-for="comment in activity"
      v-bind:comment="comment"
      v-bind:key="comment.id"
      v-bind:author_name="comment.author_name"
      v-bind:date_gmt="comment.date_gmt"
      v-bind:author_avatar_urls="comment.author_avatar_urls"
      v-bind:content="comment.content"
      v-bind:link="comment.link"
      v-bind:approval="comment.approval"
      v-bind:comment_type="comment.comment_comment_type"
      v-bind:type="comment.type"
    ></activity-list-item>

    <Pagination
      small
      v-show="totalPages > 1"
      :pager-count="5"
      layout="prev, pager, next"
      :page-count="totalPages"
      :page-size="perPage"
      :current-page="currentPage"
      @current-change="handleCurrentChange"
    ></Pagination>
  </div>
</template>

<script>
import activityListItem from "@app/components/activity/activity-list-item.vue";
import { Pagination } from "element-ui";
import { sync, call, get } from "vuex-pathify";
import { __ } from "@wordpress/i18n";
import Vue from "vue";
import _get from "lodash.get";

export default Vue.extend({
  data() {
    return {
      project_id: 0,
      perPage: 6
    };
  },

  components: {
    activityListItem,
    Pagination
  },

  computed: {
    activity: sync("activity/items"),
    fetching: sync("activity/fetching"),
    totalPages: sync("activity/totalPages"),
    currentPage: sync("activity/currentPage")
  },

  created: function() {
    if (!this.project_id && _get(phSettings.data.id)) {
      this.project_id == phSettings.data.id;
    }
    this.load();
  },

  methods: {
    loadItems: call("activity/loadItems"),

    load() {
      this.loadItems({
        project: this.project_id,
        per_page: this.perPage,
        page: this.currentPage
      });
    },

    handleCurrentChange(val) {
      this.currentPage = val;
      this.load();
    }
  }
});
</script>

<style lang="scss">
@import "@app/ui/admin-variables.scss";
@import "@app/ui/components/buttons.scss";
@import "@app/ui/highlight-color.scss";
@import "~element-ui/packages/theme-chalk/src/pagination";
@import "~element-ui/packages/theme-chalk/src/loading";
@import "~element-ui/packages/theme-chalk/src/icon";

#ph-website-activity,
#ph-project-activity {
  .spinner {
    display: block;
    margin: auto;
    visibility: visible;
    float: none;
  }
  .load-button {
    text-align: center;
  }

  .activity {
    &__none {
      color: #999;
    }
  }
  .el-pagination {
    text-align: center;
  }
}
</style>