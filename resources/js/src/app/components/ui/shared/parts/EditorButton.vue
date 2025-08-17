<template>
  <button
    class="ph-inline-flex ph-justify-center ph-rounded ph-border ph-border-gray-800 ph-text-white ph-bg-transparent ph-text-center ph-color-white ph-px-2 ph-py-1 ph-border-rounded-sm ph-cursor-pointer ph-appearance-none"
    :class="{ 'ph-bg-gray-700': active }"
  >
    <slot />
  </button>
</template>

<script>
export default {
  props: {
    active: Boolean
  }
};
</script>