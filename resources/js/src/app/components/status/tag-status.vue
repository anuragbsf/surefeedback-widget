<template>
  <Tag :type="status" v-on:click="$emit('click')" :size="size">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="12"
      height="12"
      style="margin-bottom:-2px"
      fill="currentColor"
    >
      <path
        d="M19,2H5A3,3,0,0,0,2,5V15a3,3,0,0,0,3,3H16.59l3.7,3.71A1,1,0,0,0,21,22a.84.84,0,0,0,.38-.08A1,1,0,0,0,22,21V5A3,3,0,0,0,19,2Zm1,16.59-2.29-2.3A1,1,0,0,0,17,16H5a1,1,0,0,1-1-1V5A1,1,0,0,1,5,4H19a1,1,0,0,1,1,1Z"
      ></path>
    </svg>

    <span v-if="!total">{{ total }}</span>
    <span v-if="total">{{ sprintf( __('%1s of %2s', 'project-huddle'), resolved, total) }}</span>
  </Tag>
</template>

<script>
import { Tag } from "element-ui";

export default {
  props: {
    total: {
      type: Number,
      default: 0
    },
    resolved: {
      type: Number,
      default: 0
    },
    size: {
      type: String,
      default: "small"
    }
  },

  components: {
    Tag
  },

  computed: {
    isResolved() {
      return this.total > 0 && this.resolved == this.total ? true : false;
    },
    status() {
      return this.isResolved > 0 ? "success" : "info";
    }
  }
};
</script>

<style lang="scss">
</style>
