<template>
  <div>
    <slot name="failure" v-if="failed"></slot>

    <div v-else>
      <component :is="fetchedComponent" v-bind="$props" v-if="loadedHtml" />

      <slot name="loading" v-else></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: "VueFetchHtml",
  props: { url: String, data: Object },
  data() {
    return {
      loadedHtml: null,
      failed: false
    };
  },
  mounted() {
    jQuery.ajax({
      url: this.url,
      data: this.data,
      success: data => {
        this.loadedHtml = data;
      },
      error: () => {
        this.failed = true;
      }
    });
  },
  computed: {
    fetchedComponent() {
      return {
        template: this.loadedHtml,
        props: this.$options.props
      };
    }
  }
};
</script>