<template>
  <transition name="ph-slide" v-on="$listeners">
    <i-frame
      ref="frame"
      styles="panel"
      class="project-huddle-panel vue-panel"
      style="z-index:2147483010 !important"
      v-if="showing"
    >
      <slot />
    </i-frame>
  </transition>
</template>

<script>
import iFrame from "@app/components/websites/iframe.vue";

export default {
  components: {
    "i-frame": iFrame
  },

  data() {
    return {
      loaded: false,
      showing: false
    };
  },

  props: {
    show: {
      type: String | Boolean,
      default: false
    }
  },

  mounted() {
    this.showing = this.show;
  },

  watch: {
    showing(val) {
      this.$emit("update:show", val);
    },
    show(val) {
      this.showing = val;
      if (val) {
        this.loaded = true;
      }
    }
  }
};
</script>
