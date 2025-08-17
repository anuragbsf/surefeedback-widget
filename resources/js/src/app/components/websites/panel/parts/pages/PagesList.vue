<template>
  <div class="ph-pagelist">
    <template v-if="pages.length > 0">
      <PageItem
        data-cy="page-item"
        class="ph-pagelist__item"
        v-for="page in pages"
        :page="page"
        :key="page.id"
      />
    </template>

    <template v-else>
      <div class="ph-flex ph-items-center ph-h-full ph-justify-center">
        <div class="ph-p-12 ph-text-gray-500">
          <!--prettyhtml-ignore-->
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="ph-block ph-m-auto ph-mb-3"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
          <p class="ph-text-center ph-block">{{ __('No pages!', 'project-huddle') }}</p>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import PageItem from "./Page";
import Page from "@models/Page";
let { registerComponent } = ph.components;

export default registerComponent({
  name: "panel.pages.pagesList",
  components: {
    PageItem
  },
  props: {
    position: Number
  },
  mounted() {
    if (this.position) {
      jQuery(this.$el).scrollTop(this.position);
    }
  },
  computed: {
    pages() {
      return Page.getters("filteredPages");
    }
  }
});
</script>