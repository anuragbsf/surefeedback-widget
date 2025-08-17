<template>
  <div class="ph-tooltip-wrap has-arrow" :class="position" @mouseover="fixOverflow">
    <slot name="reference"></slot>
    <div class="ph-tooltip" ref="tooltip" :style="{marginLeft: margin + 'px'}">
      <slot />
      <div class="ph-tooltip-arrow" :style="{transform: 'translateX(' + (-margin) + 'px)'}"></div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      margin: 0,
      container: {}
    };
  },

  props: {
    position: {
      type: String,
      default: "top"
    }
  },

  mounted() {
    this.container = jQuery(this.$el.closest(".ph-tooltip-container"))[0];
  },

  methods: {
    fixOverflow() {
      let elementDem = ( undefined !== this.$refs.tooltip ) ? this.$refs.tooltip.getBoundingClientRect() : '';
      let referenceDem = ( undefined !== this.$slots.reference[0] ) ? this.$slots.reference[0].elm.getBoundingClientRect() : '';
      let clientWidth = this.$el.ownerDocument.body.clientWidth;

      if (this.container) {
        clientWidth = clientWidth - 42;
      }

      let overlapLeft =
        clientWidth -
        (elementDem.width / 2 + referenceDem.x + referenceDem.width / 2);

      if (overlapLeft < 0) {
        this.margin = overlapLeft;
        return;
      } else {
        this.margin = 0;
      }

      let overlapRight =
        clientWidth +
        (referenceDem.x - clientWidth) -
        elementDem.width / 2 +
        referenceDem.width / 2;

      if (overlapRight < 0) {
        this.margin = -overlapRight;
      } else {
        this.margin = 0;
      }
    }
  }
};
</script>