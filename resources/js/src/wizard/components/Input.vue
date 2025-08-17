<template>
  <div>
    <div class="ph-flex ph-justify-between ph-items-end">
      <label v-if="label" class="ph-block ph-leading-normal ph-font-medium" :for="id">{{ label }}</label>
    </div>
    <div class="ph-mt-2 ph-relative ph-rounded-md ph-shadow-sm">
      <input
        :id="id"
        ref="input"
        v-bind="$attrs"
        class="large-text"
        style="padding: 4px 10px"
        :style="{ 'border: #feb2b2; color: #742a2a;': errors.length }"
        :type="type"
        :value="value"
        @input="$emit('input', $event.target.value)"
      />
    </div>
  </div>
</template>

<script>
export default {
  inheritAttrs: false,
  props: {
    id: {
      type: String,
      default() {
        return `text-input-${this._uid}`;
      }
    },
    type: {
      type: String,
      default: "text"
    },
    value: String,
    label: String,
    errors: {
      type: Array,
      default: () => []
    },
    doc: String
  },
  methods: {
    focus() {
      this.$refs.input.focus();
    },
    select() {
      this.$refs.input.select();
    },
    setSelectionRange(start, end) {
      this.$refs.input.setSelectionRange(start, end);
    }
  }
};
</script>