<template>
  <ph-select
    v-model="id"
    :loading="loading"
    popper-class="ph-projects-selector"
    filterable
    clearable
    remote
    :remote-method="searchDB"
    @clear="clear()"
    @visible-change="maybeFetch"
    @change="changed"
    :placeholder="__( 'Project', 'project-huddle' )"
  >
    <ph-option
      v-for="project in projects"
      :key="project.ID"
      :label="project.post_title || __('Untitled', 'project-huddle') "
      :value="project.ID"
    >
      <div class="ph-projects-selector__option">
        <span class="ph-projects-selector__option-title">
          {{ project.post_title || __('Untitled', 'project-huddle') }}
          <br />
          <small
            class="ph-projects-selector__option-subtitle"
          >{{ project.post_type == 'ph-project' ? 'Mockup' : 'Website' }}</small>
        </span>
        <ph-comment-icon
          class="ph-projects-selector__option-icon"
          color="grey"
        >{{ resolved ? project.total_comments : project.total_comments - project.resolved_comments }}</ph-comment-icon>
      </div>
    </ph-option>
  </ph-select>
</template>
<script>
import { Select, Option } from "element-ui";
import phAjax from "@app/store/ajax/ph-ajax";
import CommentIcon from "@app/components/ui/comment-icon.vue";

export default {
  props: {
    resolved: false
  },

  data() {
    return {
      id: sessionStorage.getItem('ph_filtered_project') ? JSON.parse(sessionStorage.getItem('ph_filtered_project')).post_title : null,
      loading: false,
      search: "",
      projects: []
    };
  },

  components: {
    "ph-select": Select,
    "ph-option": Option,
    "ph-comment-icon": CommentIcon
  },

  watch: {
    search() {
      this.fetch();
    }
  },

  methods: {
    changed(val) {
      let project = _.find(this.projects, function(project) {
        return project.ID == val;
      });
      this.$emit("change", val, project);
    },

    maybeFetch(visible) {
      if (!visible || this.projects.length) {
        return;
      }
      this.fetch();
    },

    searchDB(query) {
      this.search = query;
    },

    clear(){
      this.search = null;
      sessionStorage.removeItem('ph_filtered_project');
    },

    fetch() {
      this.loading = true;
      // do multiple get
      jQuery.ajax(
        _.defaults(
          {
            url: ajaxurl,
            method: "POST",
            data: {
              action: "ph_list_projects",
              search: this.search,
              _wpnonce: wpApiSettings.nonce
            },
            success: response => {
              this.projects = response.data;
            },
            complete: () => {
              this.loading = false;
            },
            error: (...args) => {
              console.error(args);
            }
          },
          phAjax
        )
      );
    }
  }
};
</script>
<style lang="scss">
.ph-projects-selector__option {
  display: flex;
  align-items: center;
  justify-content: space-between;

  &-subtitle {
    display: block;
    line-height: 1;
    opacity: 0.5;
  }
}
.ph-comment-count-icon.ph-projects-selector__option-icon {
  margin-left: 8px;
}
.ph-projects-selector {
  .el-select-dropdown__item {
    height: 60px;
    border-bottom: 1px solid #e3e3e3;
    margin-bottom: 0;
    padding-top: 2px;
  }
}
</style>