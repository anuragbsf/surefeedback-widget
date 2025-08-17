<template>
  <span class="ph-comment-count-icon" :class="colorClass">
    <slot></slot>
  </span>
</template>

<script>
export default {
  props: {
    color: {
      type: String,
      default: "primary"
    }
  },

  computed: {
    colorClass() {
      return "is-" + this.color;
    }
  }
};
</script>

<style lang="scss" scoped>
.ph-comment-count-icon {
  position: relative;
  display: inline-block;
  padding: 3px 5px;
  font-size: 10px;
  border-radius: 2px;
  margin-left: auto;
  background: var(--ph-accent-color, #4353ff);
  color: #fff;
  font-weight: bold;
  line-height: 10px;

  &:after {
    content: "";
    position: absolute;
    bottom: -4px;
    right: 6px;
    border-width: 0 0 5px 5px;
    border-style: solid;
    border-color: transparent var(--ph-accent-color, #4353ff);
    display: block;
    width: 0;
  }

  &.is-grey {
    background: #a8acaf;

    &:after {
      border-color: transparent #a8acaf;
    }
  }

  &.is-green {
    background: #5cb85c;

    &:after {
      border-color: transparent #5cb85c;
    }
  }
}
</style>
