<template>
  <div class="ph-loading-dots" :class="{'light': mode === 'light'}">
    <div class="ph-loading-dots__items"></div>
  </div>
</template>

<script>
export default {
  props: {
    loading: {
      type: Boolean,
      default: false
    },
    mode: {
      type: String,
      default: "light"
    }
  }
};
</script>

<style lang="scss">
$second-dot: 16px;
$last-dot: 32px;

.ph-loading-dots {
  text-align: center;

  .ph-loading-dots__items {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    -webkit-animation: typing 1s linear infinite normal;
    -moz-animation: typing 1s linear infinite normal;
    animation: typing 1s linear infinite normal;
    position: relative;
    display: inline-block;
    margin-left: -$last-dot;
    background-color: rgba(255, 255, 255, 1);
    box-shadow: $second-dot 0px 0px 0px rgba(255, 255, 255, 0.2),
      $last-dot 0px 0px 0px rgba(255, 255, 255, 0.2);
  }

  &.light {
    .ph-loading-dots__items {
      background-color: rgba(0, 0, 0, 1);
      box-shadow: $second-dot 0px 0px 0px rgba(0, 0, 0, 0.2),
        $last-dot 0px 0px 0px rgba(0, 0, 0, 0.2);
      -webkit-animation: typing-light 1s linear infinite normal;
      -moz-animation: typing-light 1s linear infinite normal;
      animation: typing-light 1s linear infinite normal;
    }
  }
}
</style>