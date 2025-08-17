<template>
  <div class="ph-slideout-panel__wrapper">
    <div class="ph-slideout-panel__panel">
      <slot></slot>
      <i class="el-icon-close ph-slideout-panel__close" @click="$emit('close')"></i>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    open: {
      type: Boolean,
      default: false
    }
  }
};
</script>

<style lang="scss">
.ph-slideout-panel {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen,
    Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;

  &__bg {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 999999;
  }

  &__close {
    position: absolute;
    top: 30px;
    left: 30px;
    cursor: pointer;
    padding: 10px;
    margin: -10px;
    opacity: 0.5;
  }

  &__wrapper {
    width: 600px;
    max-width: 100%;
    position: fixed;
    right: 0;
    top: 0;
    bottom: 0;
    z-index: 999999;

    * {
      box-sizing: border-box;
    }
  }

  &__panel {
    width: 100%;
    height: 100%;
    position: relative;
    background-color: #fff;
    padding: 10%;
    box-shadow: 0 0 0 1px rgba(35, 40, 45, 0.05), 0 0 30px rgba(0, 0, 0, 0.05);
    z-index: 1;
    overflow: auto;
    @import "@app/ui/components/scroll-bar.scss";
  }
}

.el-tooltip__popper {
  z-index: 999999 !important;
}
</style>
