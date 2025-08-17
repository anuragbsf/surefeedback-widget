<template>
  <ph-select
    v-model="id"
    :loading="loading"
    :remote-method="searchDB"
    clearable
    remote
    @clear="clear()"
    filterable
    @change="changed"
    :automatic-dropdown="true"
    @visible-change="maybeFetch"
    :placeholder="placeholder"
  >
    <ph-option v-for="user in users" :key="user.id" :label="user.name" :value="user.id">
      <template v-if="user.id">
        <span style="float: left; margin-right: 10px; margin-top: 10px;">
          <ph-avatar :user="user" />
        </span>
        <span style="color: #8492a6; font-size: 13px">{{ user.name }}</span>
      </template>
      <div v-else style="color: #E6A23C;">
        <span style="float:left; padding: 0 2px; margin-right: 10px;">
          <i class="el-icon-user"></i>
        </span>

        <span style="font-size: 13px">{{ user.name }}</span>
      </div>
    </ph-option>
    <template v-slot:suffix="slotProps">
      <i
        v-show="!slotProps.showClose"
        :class="['el-select__caret', 'el-input__icon', 'el-icon-' + slotProps.visible ? 'arrow-up is-reverse' : 'arrow-up']"
      ></i>
      <i
        v-if="slotProps.showClose"
        class="el-select__caret el-input__icon el-icon-circle-close"
        @click="slotProps.handleClearClick"
      ></i>
    </template>
  </ph-select>
</template>
<script>
import { Select, Option } from "element-ui";
import phAjax from "@app/store/ajax/ph-ajax";
import Avatar from "@app/components/ui/avatar.vue";
import { __ } from "@app/utility/translation-functions";

export default {
  props: {
    include: Array,
    placeholder: {
      type: String,
      default: __("Assigned", "project-huddle")
    },
    unassigned: {
      type: Boolean,
      default: true
    }
  },

  data() {
    return {
      id: null,
      loading: false,
      loaded: false,
      users: [],
      search: ""
    };
  },

  components: {
    "ph-select": Select,
    "ph-option": Option,
    "ph-avatar": Avatar
  },

  mounted() {
    if (sessionStorage.getItem('ph_filtered_author')) {
      this.id = JSON.parse(sessionStorage.getItem('ph_filtered_author')).name;
    }
  },

  watch: {
    include() {
      this.loaded = false;
    },
    search() {
      this.fetch();
    }
  },

  methods: {
    changed(val) {
      let user = _.find(this.users, function(user) {
        return user.id == val;
      });
      this.$emit("input", val);
      this.$emit("change", val, user);
    },

    maybeFetch(visible) {
      if (!visible || this.loaded) {
        return;
      }
      this.fetch();
    },

    searchDB(query) {
      this.search = query;
    },

    clear(){
      this.search = null;
      sessionStorage.removeItem('ph_filtered_author');
    },

    fetch() {
      this.loading = true;
      // do multiple get
      jQuery.ajax(
        _.defaults(
          {
            url: wpApiSettings.root + wpApiSettings.versionString + "users",
            method: "GET",
            data: {
              per_page: 50,
              search: this.search,
              include: this.include
            },
            success: data => {
              this.users = data;
              if (this.unassigned) {
                this.users.unshift({
                  id: 0,
                  name: "Unassigned"
                });
              }
            },
            complete: () => {
              this.loading = false;
              this.loaded = true;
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