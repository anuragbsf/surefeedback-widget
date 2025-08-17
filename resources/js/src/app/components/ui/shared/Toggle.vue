<template>
  <span
    data-cy="toggle"
    class="ph-flex ph-cursor-pointer ph-select-none ph-space-x-2"
    @click.prevent="handleChange"
  >
    <span v-if="placement === 'before'">
      <slot />
    </span>
    <input type="checkbox" class="ph-hidden" ref="input" style="display: none;" v-model="value" />
    <span
      :style="`width: ${size}px; height: ${size/2}px;`"
      :class="value ? activeClass : 'ph-bg-gray-500'"
      class="ph-rounded-full ph-flex ph-relative ph-cursor-pointer ph-transition-all ph-duration-200"
    >
      <span
        :style="`width: ${size/2}px; height: ${size/2}px; left: 50%; transform: translateX(${value ? '0' : '-100%'})`"
        :class="value ? borderActiveClass + ' ph-right-0': 'ph-border-gray-500 ph-left-0'"
        class="ph-rounded-full ph-shadow-inner ph-bg-white ph-border ph-absolute ph-transition-all ph-duration-200"
      ></span>
    </span>
    <span v-if="placement !== 'before'">
      <slot />
    </span>
  </span>
</template>

<script>
let { registerComponent } = ph.components;

export default registerComponent({
  name: "shared.toggle",
  props: {
    placement: {
      type: String,
      default: "after"
    },
    size: {
      type: Number,
      default: 25
    },
    value: {
      type: Boolean,
      default: false
    },
    activeClass: {
      type: String,
      default: "ph-bg-green-500"
    },
    borderActiveClass: {
      type: String,
      default: "ph-border-green-500"
    }
  },
  mounted() {
    this.$emit("input", this.value);
    this.$emit("change", this.value);
    this.$nextTick(() => {
      this.$refs.input.checked = this.value;
    });
  },
  methods: {
    handleChange(event) {
      _.defer(() => {
        this.$emit("input", !this.value);
        this.$emit("change", !this.value);
        this.$nextTick(() => {
          // set input's checked property
          // in case parent refuses to change component's value
          this.$refs.input.checked = !this.value;
        });
      }, 300);
    }
  }
});
</script>