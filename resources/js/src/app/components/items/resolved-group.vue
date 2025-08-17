<template>
  <div class="ph-resolved-thread-group" v-if="resolvedNumber">
    <div class="ph-resolved-thread-group__trigger" @click="toggle = !toggle">
      <template
        v-if="!toggle"
      >{{ sprintf(__('Show %d Resolved Conversations', 'project-huddle'), resolvedNumber) }}</template>
      <template
        v-else
      >{{ sprintf(__('Hide %d Resolved Conversations', 'project-huddle'), resolvedNumber) }}</template>
      <i class="el-icon-arrow-right" :class="{'is-active': toggle }"></i>
    </div>

    <ResolvedThreads :item="item" :type="type" v-if="toggle"></ResolvedThreads>
  </div>
</template>

<script>
import ResolvedThreads from "@app/components/items/resolved-threads.vue";
import { get } from "@app/utility/functions";

export default {
  props: ["item", "type"],

  data() {
    return {
      toggle: false
    };
  },

  components: {
    ResolvedThreads
  },

  computed: {
    resolvedNumber() {
      return get(["item", "resolve_status", "resolved"], this);
    }
  }
};
</script>

<style lang="scss">
.ph-resolved-thread-group {
  &__trigger {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    height: 48px;
    line-height: 48px;
    color: #9ea1ab;
    cursor: pointer;
    font-size: 13px;
    font-weight: 500;
    outline: none;
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-weight: bold;
  }

  i.el-icon-arrow-right {
    transition: transform 0.3s;
    margin: 0 5px;

    &.is-active {
      transform: rotate(90deg);
    }
  }
}
</style>