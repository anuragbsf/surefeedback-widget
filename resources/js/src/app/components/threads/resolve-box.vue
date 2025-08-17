<template>
  <div class="ph-resolve el-col-12" @click="resolve">
    <ph-tag v-if="resolved" type="success">
      <i class="ph-icon checkbox checkbox-checked ph-approved">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="feather feather-check-square"
        >
          <polyline points="9 11 12 14 22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      </i>
      {{ __('Resolved', 'project-huddle') }}
    </ph-tag>
    <ph-tag v-else>
      <i class="ph-icon checkbox checkbox-empty">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="feather feather-square"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        </svg>
      </i>
      {{ __('Resolve', 'project-huddle') }}
    </ph-tag>
  </div>
</template>
<script>
import { Tag } from "element-ui";

export default {
  components: {
    "ph-tag": Tag
  },

  data() {
    return {
      resolved: false
    };
  },

  props: {
    task: Object,
    default() {
      return {
        resolved: false
      };
    }
  },

  mounted() {
    this.resolved = this.task.resolved || false;
  },

  watch: {
    "task.resolved": function(val) {
      this.resolved = val;
    }
  },

  methods: {
    resolve(val) {
      this.resolved = !this.resolved;
      this.$emit("change", this.resolved);
    }
  }
};
</script>
<style lang="scss">
.ph-resolve {
  user-select: none;
  cursor: pointer;

  .el-tag {
    border: transparent;
  }

  .ph-icon {
    margin-right: 4px;
    display: inline-block;
    line-height: 0;
    vertical-align: middle;
  }

  .ph-approved {
    color: #5cb85c;
  }
}
</style>