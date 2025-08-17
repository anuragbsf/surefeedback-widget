<template>
  <div class="ph-threads-list__items">
    <Tabs v-model="activeName">
      <TabPane :label="__('Pending', 'project-huddle')" name="pending" :lazy="true">
        <ThreadItems :id="id" :type="type" :resolved="false"></ThreadItems>
      </TabPane>
      <TabPane :label="__('Resolved', 'project-huddle')" name="resolved" :lazy="true">
        <ThreadItems :id="id" :type="type" :resolved="true"></ThreadItems>
      </TabPane>
    </Tabs>
  </div>
</template>

<script>
import ThreadItems from "@app/components/items/thread-items.vue";
import { Tabs, TabPane } from "element-ui";

export default {
  props: {
    type: {
      type: String,
      default: "mockups"
    },
    id: {
      type: Number,
      default: 0
    }
  },

  data() {
    return {
      activeName: "pending"
    };
  },

  components: {
    Tabs,
    TabPane,
    ThreadItems
  }
};
</script>

<style lang="scss">
.el-tabs__item {
  .el-badge__content.is-fixed {
    top: 8px;
    right: 0;
    opacity: 0.5;
  }

  .el-badge__content {
    font-size: 8px;
    line-height: 16px;
    padding: 0 5px;
    height: 16px;
  }
}
</style>
