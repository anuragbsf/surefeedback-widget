<template>
  <ph-select
    v-model="id"
    :loading="loading"
    popper-class="ph-items-selector"
    filterable
    clearable
    remote
    :remote-method="searchDB"
    @clear="search = null"
    @visible-change="maybeFetch"
    @change="changed"
    :automatic-dropdown="true"
    :placeholder="placeholder"
  >
    <ph-option
      v-for="item in items"
      :key="item.id"
      :label="item.title ? item.title.rendered : __('Untitled', 'project-huddle')"
      :value="item.id"
    >
      <div class="ph-items-selector__option">
        <span
          class="ph-items-selector__option-title"
        >{{ item.title ? item.title.rendered : __('Untitled', 'project-huddle') }}</span>
        <ph-comment-icon
          class="ph-items-selector__option-icon"
          color="grey"
        >{{ item.resolve_status ? item.resolve_status.total - item.resolve_status.resolved : 0 }}</ph-comment-icon>
      </div>
    </ph-option>
  </ph-select>
</template>
<script>
import { Select, Option } from "element-ui";
import phAjax from "@app/store/ajax/ph-ajax";
import CommentIcon from "@app/components/ui/comment-icon.vue";
import request from "@app/mixins/request";

export default {
  mixins: [request],
  props: {
    placeholder: String,
    parentID: Number
  },

  data() {
    return {
      id: null,
      loading: false,
      search: "",
      items: []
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
      let item = _.find(this.items, function(item) {
        return item.ID == val;
      });
      this.$emit("change", val, item);
    },

    maybeFetch(visible) {
      if (!visible || this.items.length) {
        return;
      }
      this.fetch();
    },

    searchDB(query) {
      this.search = query;
    },

    fetch() {
      this.loading = true;
      // do multiple get
      this.$get({
        url: wpApiSettings.root + "projecthuddle/v2/multiple",
        data: {
          type: ["project_image", "ph-webpage"],
          search: this.search,
          parent_id: this.parentID,
          per_page: 100
        }
      })
        .then(data => {
          this.items = data;
        })
        .finally(() => {
          this.loading = false;
        });
    }
  }
};
</script>
<style lang="scss">
.ph-items-selector__option {
  display: flex;
  align-items: center;
  justify-content: space-between;

  &-subtitle {
    display: block;
    line-height: 1;
    opacity: 0.5;
  }
}
.ph-comment-count-icon.ph-items-selector__option-icon {
  margin-left: 8px;
}
.ph-items-selector {
  .el-select-dropdown__item {
    height: 60px;
    border-bottom: 1px solid #e3e3e3;
    margin-bottom: 0;
    padding-top: 2px;
  }
}
</style>