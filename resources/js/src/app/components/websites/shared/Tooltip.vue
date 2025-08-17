<template>
  <transition name="ph-fade">
    <div
      class="ph-frame-tooltip"
      v-if="show"
      :style="{ 
        top: top + 'px', 
        left: left + 'px',
        bottom: `auto`,
        right: `auto`
        }"
    >{{ text }}</div>
  </transition>
</template>
<script>
export default {
  computed: {
    tooltip() {
      return this.$store.state.ui.tooltip;
    },
    show() {
      return this.tooltip.show;
    },
    left() {
      return this.tooltip.left;
    },
    top() {
      return this.tooltip.top;
    },
    text() {
      return this.tooltip.text;
    }
  }
};
</script>