<template>
  <div class="ph-mockup-list ph-project-list project-huddle">
    <Row
      v-if="filter"
      class="ph-project-list__controls"
      type="flex"
      justify="space-between"
      align="middle"
    >
      <div style="width: 100%; padding-right: 20px;">
        <Input
          :placeholder="__('Search...', 'project-huddle')"
          v-model="searchTerm"
          @change="fetchSearch"
          @clear="clearSearch"
          size="large"
          clearable
          style="width: 100%"
        >
          <i slot="prefix" class="el-input__icon el-icon-search"></i>
        </Input>
      </div>
      <div>
        <ElSwitch
          v-if="subscribeControls && canFilterMembership"
          v-model="defaultVal"
          :value="$route.query.project_member"
          :active-text="__('Subscribed', 'project-huddle')"
          :active-value="true"
          :inactive-value="false"
          :inactive-text="__('All', 'project-huddle')"
          @change="changeMember"
        ></ElSwitch>
      </div> 
    </Row>

    <div
      v-if="projects.length == 0 && !fetching"
      class="ph-project-list__none ph-group"
    >{{ __("No Projects!", "project-huddle") }}</div>

    <div class="ph-project-list__page" :class="layoutClass" v-loading="fetching">
      <transition name="el-fade-in">
        <Row class="ph-project-list-row" :gutter="40" type="flex">
          <Col
            class="ph-project-list-item"
            :class="'ph-layout-' + itemLayout"
            v-for="project in projects"
            v-bind:key="project.id"
            :xs="24"
            :sm="col('sm')"
            :md="col('md')"
            :lg="col('lg')"
          >
            <ProjectItem
              :layout="itemLayout"
              v-on:selected="handleProjectSelect(project)"
              :id="project.id"
              :type="type"
              :link="project.link"
              :itemsStatus="project.items_status"
              :resolveStatus="project.resolve_status"
              :title="project.title.rendered"
              :members="project.members"
            ></ProjectItem>
          </Col>
        </Row>
      </transition>

      <Pagination
        class="ph-project-pagination"
        v-if="totalPages > 1"
        background
        :pager-count="5"
        layout="prev, pager, next"
        :total="total"
        :page-size="perPage"
        :current-page="parseInt($route.params.page) || 1"
        @current-change="handleCurrentChange"
      ></Pagination>
    </div>
  </div>
</template>

<script>
import Vue from "vue";
// components
import Mockup from "@app/store/models/Mockup";
import Website from "@app/store/models/Website";

// store classes in object
const classes = {
  mockups: Mockup,
  websites: Website
};

import ProjectItem from "@app/components/items/project-item.vue";

import {
  Row,
  Col,
  Pagination,
  Switch,
  Select,
  Option,
  Input
} from "element-ui";

export default {
  props: {
    type: {
      type: String,
      default: "mockups"
    },
    load: {
      default: true
    },
    perPage: {
      default: 10
    },
    columns: {
      default: 3
    },
    filter: {
      type: Boolean,
      default: false
    },
    subscribeControls: {
      type: Boolean,
      default: true
    }
  },

  data() {
    return {
      loaded: false,
      searchTerm: "",
      defaultVal: true,
    };
  },

  components: {
    Row,
    Col,
    ElSwitch: Switch,
    Pagination,
    Input,
    ProjectItem
  },

  mounted() {
    classes[this.type].commit(state => {
      state.perPage = this.perPage;
    });

    this.searchTerm = this.$route.query.search;

    this.load && this.fetch();
  },

  computed: {
    canFilterMembership() {
      return ph.data.access_unsubscribed;
    },
    layoutClass() {
      return "ph-layout-" + this.itemLayout;
    },
    fetching() {
      return this.$store.state.entities[this.type].fetching;
    },
    totalPages() {
      return this.$store.state.entities[this.type].totalPages;
    },
    total() {
      return this.$store.state.entities[this.type].total;
    },
    postsPerPage() {
      return this.$store.state.entities[this.type].perPage;
    },
    currentPage() {
      return this.$store.state.entities[this.type].currentPage;
    },
    approval() {
      return this.$store.state.entities[this.type].approval;
    },
    projects() {
      return classes[this.type]
        .query()
        .orderBy("date_gmt", "desc")
        .get();
    },
    itemLayout() {
      return this.type == "mockups" ? "grid" : "list";
    }
  },

  watch: {
    $route(val, oldVal) {
      this.fetch();
      this.$root.scrollTop();
    }
  },

  methods: {
    itemStatus(project) {
      return project.items_status;
    },

    col(size) {
      // full for list
      if (this.itemLayout == "list") {
        return 24;
      }

      // grid for grid
      switch (size) {
        case "sm":
          return 12;
          break;
        case "md":
          return this.columns > 3
            ? parseInt(24 / 3)
            : parseInt(24 / this.columns);
          break;
        case "lg":
          return parseInt(24 / this.columns);
          break;
        default:
          return 24;
          break;
      }
    },

    fetchSearch(val) {
      this.$router.push({ path: `/${this.type}/?search=${val}` });
    },

    clearSearch() {
      this.$router.push({ path: `/${this.type}` });
    },

    handleProjectSelect(project) {
      if (project instanceof Website) {
        this.$router.push({ path: `/website/${project.$id}` });
      } else {
        this.$router.push({ path: `/mockup/${project.$id}` });
      }
      this.$root.scrollTop();
    },

    handleCurrentChange(page) {
      this.$router.push({
        path: `/${this.type}/page/${page}`,
        query: this.$route.query
      });
    },

    changeMember(val) {
      this.$router.push({
        path: `/${this.type}`,
        query: _.defaults({ project_member: val }, this.$route.query)
      }).catch(err => {});
    },

    filterApproval(val) {
      classes[this.type].commit(state => {
        state.approval = val;
      });
      this.fetch();
    },

    setQuery() {
      let data = {};
      _.extend(data, this.$route.params);
      _.extend(data, this.$route.query);
      return data;
    },

    fetch() {
      classes[this.type]
        .dispatch("$fetch", {
          query: _.extend(
            {
              per_page: this.perPage,
              page: this.$route.params.page || 1,
              _embed: true,
              _expand: {
                images: 1
              }
            },
            this.$route.query
          ),
          options: {
            replace: true
          }
        })
        .catch(([xhr, response, textStatus]) => {
          this.loading = false;
          let alert = this.errorMessage(xhr);
          Vue.prototype.$alert(alert.message, alert.title, {
            type: "warning",
            center: true
          });
        });
    }
  }
};
</script>

<style lang="scss">
.ph-project-pagination {
  text-align: center;
  margin: 35px 0 25px;
}
.ph-project-list {
  min-height: 100px;

  &__controls {
    margin: 0 0 40px;
  }

  &__none {
    padding: 30px;
    text-align: center;
    opacity: 0.5;
  }

  &__page {
    max-width: 900px;
    padding: 0 25px;
    margin: auto;

    &.ph-layout-grid {
      max-width: 1180px;
    }
  }
}
.ph-project-list-row {
  flex-wrap: wrap;
  transition: opacity 0.35s ease;
}
.ph-project-list-item {
  margin-bottom: 40px;

  &.ph-layout-list {
    margin-bottom: 20px;
  }
}
</style>
