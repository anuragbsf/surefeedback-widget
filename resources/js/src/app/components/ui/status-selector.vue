<template>
  <ph-select
    v-model="id"
    :loading="loading"
    clearable
    remote
    @clear="clear()"
    filterable
    @change="changed"
    :automatic-dropdown="true"
    @visible-change="maybeFetch"
    :placeholder="placeholder"
  >
    <ph-option
      v-for="status in allstatus"
      :key="status.name"
      :label="status.name"
      :value="status.value"
    >
      <span style="font-size: 13px">{{ status.name }}</span>
    </ph-option>
    <template v-slot:suffix="slotProps">
      <i
        v-show="!slotProps.showClose"
        :class="[
          'el-select__caret',
          'el-input__icon',
          'el-icon-' + slotProps.visible ? 'arrow-up is-reverse' : 'arrow-up',
        ]"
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
import { __ } from "@app/utility/translation-functions";
import { exportDefaultSpecifier } from "@babel/types";

export default {
  props: {
    include: Array,
    placeholder: {
      type: String,
      default: __("Status", "project-huddle"),
    },
    unassigned: {
      type: Boolean,
      default: true,
    },
  },

  data() {
    return {
      statusVal: "Status",
      id: null,
      loading: false,
      loaded: false,
      allstatus: [
        {
          name: __("All", "project-huddle"),
          value: 'all'
        },
        {
          name: PH_Settings.comment_status_names.active,
          value: "active",
        },
        {
          name: PH_Settings.comment_status_names.resolved,
          value: "resolved",
        },
      ],
    };
  },

  components: {
    "ph-select": Select,
    "ph-option": Option,
  },

  watch: {},

  mounted() {
    var progressObj = [
      {
        name: PH_Settings.comment_status_names.in_progress,
        value: "in_progress",
      },
    ];

    var reviewObj = [
      {
        name: PH_Settings.comment_status_names.in_review,
        value: "in_review",
      },
    ];

    if (PH_Settings.comment_status_names.in_review !== "off") {
      this.allstatus.splice(1, 0, ...reviewObj);
    }

    if (PH_Settings.comment_status_names.in_progress !== "off") {
      this.allstatus.splice(1, 0, ...progressObj);
    }

    let filter_status = sessionStorage.getItem("ph_filtered_status");
    if (filter_status) {
      this.allstatus.forEach(status => {
        if (status.value === filter_status) {
          this.id = status.name;
          this.resolved = (filter_status == 'resolved' || filter_status == 'all') ? true : false;
        } else if( 'in_review' === filter_status ) {
          this.id = 'Review';
        } else if( 'in_progress' === filter_status ) {
          this.id = 'Progress';
        }
      });
    }
  },

  methods: {
    changed(val) {
      let status = _.find(this.allstatus, function (status) {
        return status.name == val;
      });
      this.$emit("input", val);
      this.$emit("change", val, status);
    },
    maybeFetch(visible) {
      if (!visible || this.loaded) {
        return;
      }
    },
    clear(){
      this.search = null;
      sessionStorage.removeItem('ph_filtered_status');
    },
  },
};
</script>
