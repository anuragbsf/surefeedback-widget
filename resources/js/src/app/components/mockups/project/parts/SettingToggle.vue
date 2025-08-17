<template>
  <div class="ph-relative ph-flex ph-items-start">
    <div class="ph-absolute ph-flex ph-items-center ph-h-5">
      <Toggle class="ph-mt-2" :size="30" :value="value" @input="$emit('input', $event)" />
    </div>
    <div class="ph-pl-16 ph-space-y-1">
      <label for="comments" class="ph-font-medium ph-text-gray-700">
        <slot />
      </label>
      <p class="ph-text-gray-600">
        <slot name="description"></slot>
      </p>
    </div>
  </div>
</template>

<script>
import Toggle from "@app/components/ui/shared/Toggle";
export default {
  components: {
    Toggle
  },
  props: {
    value: {
      type: Boolean,
      default: false
    }
  }
};
</script>