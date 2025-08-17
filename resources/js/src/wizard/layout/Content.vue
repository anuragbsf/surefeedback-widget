<template>
  <form class="ph-text-gray-700">
    <div class="ph-text-2xl ph-mb-6 ph-px-12 ph-pt-12 ph-font-bold ph-text-gray-700">
      <slot name="title" />
    </div>
    <div class="ph-mb-6 ph-px-12" v-if="error">
      <Notice type="error">{{ error }}</Notice>
    </div>
    <div class="ph-mb-10 ph-px-12">
      <slot />
    </div>
    <div class="ph-bg-gray-100 ph-px-12 ph-py-6 sm:ph-rounded-b">
      <slot name="footer-before" />
      <div class="ph-flex ph-items-center ph-justify-end">
        <slot name="footer" />
      </div>
    </div>
  </form>
</template>

<script>
import Notice from "../components/Notice";
export default {
  components: {
    Notice
  },
  props: {
    error: String
  }
};
</script>