<template>
  <div
    class="ph-dropdown-wrap"
    @click.prevent="clicked"
    :class="[`ph-${position}-dropdown`, `ph-${position}-arrow`, `ph-${behavior}-open`, { 'ph-open' : isOpen }, {'ph-has-arrow': arrow}]"
  >
    <slot name="trigger" />
    <div class="ph-dropdown">
      <div class="ph-dropdown-inner">
        <slot />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      isOpen: false
    };
  },

  props: {
    position: {
      type: String,
      default: "left"
    },
    behavior: {
      type: String,
      default: "click"
    },
    direction: {
      type: String,
      default: "down"
    },
    arrow: {
      type: Boolean,
      default: true
    }
  },

  methods: {
    clicked() {
      //   if (this.behavior === "click") {
      this.isOpen = !this.isOpen;
      //   }
    }
  }
};
</script>