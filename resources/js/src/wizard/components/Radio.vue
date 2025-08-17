<template>
  <div class="ph-flex ph-items-center">
    <input
      :id="id"
      type="radio"
      v-bind="$attrs"
      v-model="value"
      :value="label"
      @input="$emit('input', $event.target.value)"
    />
    <label :for="id" class="ph-ml-2">
      <span class="ph-block">
        <slot />
      </span>
    </label>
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
    value: [Number, String],
    label: [Number, String]
  }
};
</script>