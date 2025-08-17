<template>
  <div class="project-huddle">
    <div class="ph-activity-controls" v-if="filter">
      <Dropdown class="ph-activity-controls__dropdown" placement="bottom-start">
        <span class="el-dropdown-link">
          {{ activityText }}
          <i class="el-icon-arrow-down el-icon--right"></i>
        </span>
        <DropdownMenu slot="dropdown">
          <DropdownItem @click.native="commentsQuery('')">{{ __("All Activity", "project-huddle") }}</DropdownItem>
          <DropdownItem
            @click.native="commentsQuery('comment')"
          >{{ __("Comments", "project-huddle") }}</DropdownItem>
          <DropdownItem
            @click.native="commentsQuery('approval')"
          >{{ __("Status", "project-huddle") }}</DropdownItem> 
        </DropdownMenu>
      </Dropdown>

      <div>
        <ElSwitch
          v-if="subscribeControls && canFilterMembership"
          class="ph-membership-switch"
          :value="membership"
           v-model="defaultVal"
          :active-text="__('All', 'project-huddle')"
          :active-value="false"
          :inactive-value="true"
          :inactive-text="__('Subscribed', 'project-huddle')"
          @change="changeMember"
        ></ElSwitch>

        <DatePicker
          v-model="dateQuery"
          size="small"
          type="daterange"
          align="right"
          :range-separator="__('To', 'project-huddle')"
          :start-placeholder="startDate"
          :end-placeholder="endDate"
          @change="dateRoute"
          format
          value-format="yyyy-MM-ddTHH:mm:ss"
          :default-time="['00:00:00', '23:59:59']"
        ></DatePicker>
      </div>
    </div>

    <div
      v-if="activity.length == 0 && !fetching"
      class="ph-activity__none ph-group"
    >{{ __("No activity!", "project-huddle") }}</div>

    <div class="ph-activity-feed" v-loading="fetching">
      <Timeline class="ph-activity-feed__timeline">
        <TimelineItem
          :timestamp="humanDate(group[0].date_gmt)"
          placement="top"
          v-for="(group, index) in dateGroup"
          :key="index"
          size="large"
        >
          <div class="ph-activity-feed__item" v-for="(comment, index) in group" :key="comment.id">
            <component :is="activityEventType(comment)" :comment="comment" :key="index"></component>
          </div>
        </TimelineItem>
        <TimelineItem>
          <template v-slot:dot>
            <br />
          </template>
        </TimelineItem>
      </Timeline>
    </div>

    <Pagination
      class="ph-timeline-pagination"
      background
      v-if="activity.length && totalPages > 1"
      :pager-count="5"
      layout="prev, pager, next"
      :total="total"
      :page-size="postsPerPage"
      :current-page="parseInt($route.params.page) || 1"
      @current-change="pageChange"
    ></Pagination>
  </div>
</template>

<script>
import Vue from "vue";
import CommentItem from "@app/components/activity/items/comment.vue";
import ProjectItem from "@app/components/activity/items/project.vue";
import ThreadItem from "@app/components/activity/items/thread-resolve.vue";
import ImageItem from "@app/components/activity/items/image-approve.vue";
import Activity from "@app/store/models/Activity";

import {
  Pagination,
  DatePicker,
  Switch,
  Dropdown,
  DropdownMenu,
  DropdownItem,
  Timeline,
  TimelineItem
} from "element-ui";

import { __ } from "@wordpress/i18n";
import { get } from "@app/utility/functions";

// vuex
import { createNamespacedHelpers } from "vuex";
const { mapState } = createNamespacedHelpers("entities/activity");
var distanceInWordsToNow = require("date-fns/distance_in_words_to_now");

let { registerComponent } = ph.components;

export default registerComponent({
  name: "largeTimeline",
  data() {
    return {
      dateQuery: null,
      projectId: null,
      searchingProjects: false,
      defaultVal: true,
    };
  },

  props: {
    filter: {
      type: Boolean,
      default: false
    },
    subscribeControls: {
      type: Boolean,
      default: true
    }
  },

  components: {
    CommentItem,
    ProjectItem,
    ThreadItem,
    ImageItem,
    Pagination,
    DatePicker,
    ElSwitch: Switch,
    Dropdown,
    DropdownMenu,
    DropdownItem,
    Timeline,
    TimelineItem
  },

  mounted() {
    this.fetch();
    if (this.$route.query.after && this.$route.query.before) {
      this.dateQuery = [this.$route.query.before, this.$route.query.after];
    }
  },

  watch: {
    $route(val, oldVal) {
      this.fetch();
      this.$root.scrollTop();
    }
  },

  computed: {
    canFilterMembership() {
      return ph.data.access_unsubscribed;
    },

    startDate() {
      return __("Start date", "project-huddle");
    },

    endDate() {
      return __("End date", "project-huddle");
    },

    dateGroup() {
      // group by type, author and date
      return _.groupBy(this.activity, function(item) {
        return distanceInWordsToNow(item.date_gmt);
      });
    },

    ...mapState({
      fetching: state => state.fetching,
      totalPages: state => state.totalPages,
      total: state => state.total,
      postsPerPage: state => state.postsPerPage,
      currentPage: state => state.currentPage,
      activity: state =>
        Activity.query()
          .orderBy("date_gmt", "desc")
          .get()
    }),

    hasPagination() {
      return this.totalPages > 1;
    },

    membership() {
      if (_.isUndefined(this.$route.query.project_member)) {
        return true;
      }
      return this.$route.query.project_member;
    },

    activityText() {
      switch (this.$route.query.type) {
        case "comment":
          return this.__("Comments Only", "project-huddle");
          break;
        case "approval":
          return this.__("Status Only", "project-huddle");
          break;
        default:
          return this.__("All Activity", "project-huddle");
          break;
      }
    }
  },

  methods: {
    // set the type of component to load in the loop
    activityEventType(comment) {
      if (this.isProjectApproval(comment)) {
        return ProjectItem;
      } else if (this.isItemApproval(comment)) {
        return ImageItem;
      } else if (this.isThreadResolve(comment)) {
        return ThreadItem;
      } else {
        return CommentItem;
      }
    },

    // check if the comment is for a project approval
    isProjectApproval(comment) {
      return (
        comment.type == "ph_approval" &&
        (comment.post_type == "ph-project" || comment.post_type == "ph-website")
      );
    },

    // check if the comment is for a project approval
    isItemApproval(comment) {
      return (
        comment.type == "ph_approval" &&
        (comment.post_type == "project_image" ||
          comment.post_type == "ph-webpage")
      );
    },

    // check if the comment is for a project approval
    isThreadResolve(comment) {
      return (
        comment.type == "ph_approval" || comment.type == "ph_status"  &&
        (comment.post_type == "phw_comment_loc" ||
          comment.post_type == "ph_comment_location")
      );
    },

    // show the human date
    humanDate(date) {
      return distanceInWordsToNow(new Date(date + "+00:00"), {
        addSuffix: true
      });
    },

    // change membership query
    changeMember(val) {
      this.$router.push({
        path: `/activity`,
        query: _.defaults({ project_member: val }, this.$route.query)
      }).catch(err => {});
    },

    // date query
    dateRoute(dates) {
      if (!get([0], dates)) {
        this.$router.push({ path: `/activity` });
        return;
      }
      this.$router.push({
        path: `/activity`,
        query: _.defaults(
          {
            after: dates[0],
            before: dates[1]
          },
          this.$route.query
        )
      });
    },

    commentsQuery(commentType) {
      this.$router.push({
        path: `/activity`,
        query: _.defaults(
          {
            type: commentType
          },
          this.$route.query
        )
      });
    },

    // set query before fetchin
    setQuery() {
      let data = {};
      _.extend(data, this.$route.params);
      _.extend(data, this.$route.query);
      return data;
    },

    // fetch activity
    fetch: function(e) {
      Activity.dispatch("$fetch", {
        query: _.extend(
          {
            per_page: 10,
            type: "timeline",
            page: this.$route.params.page || 1,
            _embed: true
          },
          this.$route.query
        ),
        options: {
          replace: true
        }
      }).catch(([xhr, response, textStatus]) => {
        let alert = this.errorMessage(xhr);
        Vue.prototype.$alert(alert.message, alert.title, {
          type: "warning",
          center: true
        });
      });
    },

    // handle page change
    pageChange(page) {
      this.$router.push({
        path: `/activity/page/${page}`,
        query: this.$route.query
      });
    },
  }
});
</script>

<style lang="scss">
@media only screen and ( max-width: 768px ) {
  .project-huddle .ph-activity-controls__dropdown.el-dropdown 
  {
    margin: 10px 0px;
  }
}
.ph-timeline-pagination {
  text-align: center;
  margin: 35px 0 25px;
}
.ph-membership-switch {
  margin: 0 20px;
}

.activity {
  &__none {
    color: #999;
  }
}
.ph-activity-controls {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  margin: 0 0 40px;
  align-items: center;

  &__dropdown {
    cursor: pointer;
    white-space: nowrap;
    margin-right: 20px;
  }
}

.ph-activity-feed {
  padding-top: 5%;
  max-width: 500px;
  margin: auto;

  &__fetching {
    max-height: 200px;
    overflow: hidden;

    .ph-activity-feed__timeline {
      opacity: 0;
    }
  }

  &__timeline {
    &.el-timeline {
      max-width: 500px;
      margin: auto;
    }
  }

  .el-timeline-item__timestamp {
    &.is-top {
      margin-bottom: 30px;
    }
  }

  .el-timeline-item__wrapper {
    padding-left: 40px;
  }
}

.el-pagination {
  text-align: center;
}
.ph-activity__none {
  padding: 8%;
  text-align: center;
  font-size: 18px;
}
</style>
