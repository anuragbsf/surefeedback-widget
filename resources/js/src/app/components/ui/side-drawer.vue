<template>
  <Drawer
    class="ph-side-dialog"
    @input="$emit('change', $event.target.value)"
    v-bind="$attrs"
    :visible.sync="changeValue"
    v-on="$listeners"
    :destroy-on-close="true"
  >
    <div
      class="ph-side-dialog__body"
      :style="{'min-height': minHeight + 'px'}"
      v-observer:subtree.childList="adjustHeight"
    >
      <slot></slot>
    </div>
  </Drawer>
</template>

<script>
import { Drawer } from "element-ui";
import { observer } from "vue-mutation-observer";

export default {
  directives: { observer },

  props: {
    visible: Boolean,
    appendToBody: Boolean
  },

  data() {
    return {
      open: false,
      minHeight: 500,
    };
  },

  components: {
    Drawer
  },

  mounted() {
    this.adjustHeight();
    jQuery(window).resize(() => {
      this.adjustHeight();
    });
  },

  computed: {
    changeValue: {
      get() {
        return this.visible;
      },
      set(val) {
        this.$emit("update:visible", val);
      }
    }
  },

  watch: {
    open(opened) {
      return opened ? this.$emit("opened") : this.$emit("closed");
    }
  },

  methods: {
    adjustHeight() {
      let summary = jQuery(".ph-task-body__summary").height();
      this.minHeight = summary + 75 + 425;
    }
  }
};
</script>

<style lang="scss">
.admin-bar {
  .ph-side-dialog {
    .el-drawer {
      top: 32px !important;
      height: calc(100% - 32px) !important;
    }
  }
}
.ph-side-dialog {
  section.el-drawer__body {
    margin-top: 40px;
    position: relative;
  }

  &__body {
    padding: 0 40px 30px;
  }

  .el-drawer {
    margin: 0 !important;
    // top: 32px !important;
    bottom: 0;
    right: 0;
    left: unset;
    // height: calc(100% - 32px) !important;
    transform: translateX(0);
    box-shadow: 0 2px 58px 0 rgba(0, 0, 0, 0.15);
    box-sizing: border-box;
    width: 100% !important;
    max-width: 540px;
    height: auto;
    border-radius: 0;
    border-left: 1px solid #e2e6ec;
    overflow: hidden;
  }

  .el-drawer__header {
    align-items: center;
    color: #72767b;
    display: flex;
    margin-bottom: 32px;
    padding: 40px;
    padding-bottom: 0;
    font-size: 20px;
    line-height: 1.5;
    font-weight: 400;
    color: #354052;
    position: absolute;
    top: 0;
    right: 0;
    left: 0;

    .el-drawer__close-btn {
      z-index: 9;
    }
  }
}
</style>