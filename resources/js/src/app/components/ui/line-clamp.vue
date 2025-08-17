<template>
  <div class="ph-line-clamp" :class="{'is-clamped': isClamped}">
    <div class="ph-line-clamp__container" ref="container" :style="{ 'max-height': clampHeight }">
      <slot></slot>
    </div>
    <span class="ph-line-clamp__more" v-if="showMore" @click="unClamp">
      {{ __('Expand', 'project-huddle') }}
      <i class="el-icon-arrow-down"></i>
    </span>
    <span class="ph-line-clamp__more" v-if="showLess" @click="clamp">
      {{ __('Less', 'project-huddle') }}
      <i class="el-icon-arrow-up"></i>
    </span>
  </div>
</template>

<script>
export default {
  props: {
    height: Number
  },

  data() {
    return {
      clampHeight: "auto",
      isMounted: false
    };
  },

  beforeMount() {
    this.clampHeight = this.height + "px";
  },

  mounted() {
    this.isMounted = true;
  },

  computed: {
    isClamped() {
      if (!this.isMounted || this.clampHeight === "none") {
        return false;
      }
      return this.height < this.$refs.container.scrollHeight;
    },
    showLess() {
      return !this.isClamped && this.clampHeight === "none";
    },
    showMore() {
      return this.isClamped;
    }
  },

  methods: {
    unClamp() {
      this.clampHeight = "none";
      this.isClamped = false;
    },
    clamp() {
      this.clampHeight = this.height + "px";
      this.isClamped = true;
    }
  }
};
</script>
<style lang="scss">
.ph-line-clamp {
  position: relative;
  &.is-clamped:after {
    content: "";
    text-align: right;
    position: absolute;
    bottom: 1.2em;
    left: 0;
    right: 0;
    width: 100%;
    height: 1.2em;
    background: linear-gradient(
      to bottom,
      rgba(255, 255, 255, 0),
      rgba(255, 255, 255, 0.9) 50%
    );
  }
  &__container {
    overflow: hidden;
  }
  &__more {
    cursor: pointer;
    font-size: 13px;
    color: var(--ph-accent-color, #4553ff);
  }
}
</style>