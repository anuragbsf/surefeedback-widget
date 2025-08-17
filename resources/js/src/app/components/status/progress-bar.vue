<template>
  <Progress :percentage="percentage" :show-text="false" :status="progressStatus" />
</template>

<script>
import { Progress } from "element-ui";
export default {
  components: {
    Progress
  },
  props: {
    total: {
      type: Number,
      default: 0
    },
    resolved: {
      type: Number,
      default: 0
    },
    on: {
      default: ""
    },
    by: {
      default: ""
    }
  },
  computed: {
    percentage() {
      return this.total ? (this.resolved / this.total) * 100 : 0;
    },
    isResolved() {
      return this.total > 0 && this.resolved == this.total ? true : false;
    },
    progressStatus() {
      return this.isResolved > 0 ? "success" : null;
    }
  }
};
</script>