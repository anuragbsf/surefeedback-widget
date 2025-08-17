<template>
  <div
    class="ph-tooltip-wrap has-arrow ph-z-40"
    :class="[position, delay ? 'has-delay' : '' ]"
    @mouseover="fixOverflow"
  >
    <slot name="reference" />
    <div class="ph-tooltip ph-select-none" ref="tooltip" :style="{marginLeft: margin + 'px'}">
      <slot />
      <div class="ph-tooltip-arrow" :style="{transform: 'translateX(' + (-margin) + 'px)'}"></div>
    </div>
  </div>
</template>

<script>
let { registerComponent } = ph.components;

export default registerComponent({
  name: "shared.tooltip",
  data() {
    return {
      margin: 0,
      container: {}
    };
  },

  props: {
    delay: {
      type: Boolean,
      default: false
    },
    position: {
      type: String,
      default: "top"
    }
  },

  mounted() {
    this.container = jQuery(this.$el).closest(".ph-tooltip-container")[0];
  },

  methods: {
    fixOverflow() {
      let elementDem = ( undefined !== this.$refs.tooltip ) ? this.$refs.tooltip.getBoundingClientRect() : '';
      let child = jQuery(this.$el)
        .children()
        .first();
      let referenceDem = child.length
        ? child[0].getBoundingClientRect()
        : false;
      let clientWidth = this.$el.ownerDocument.body.clientWidth;

      if (!referenceDem) {
        referenceDem = {
          x: 0,
          y: 0,
          width: 0,
          height: 0
        };
      }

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
});
</script>