<template>
  <div @click="navigate" class="ph-image-grid__item">
    <div
      v-loading="!loaded"
      class="ph-image-grid__image ph-relative ph-border-4 ph-cursor-pointer ph-rounded-md hover:ph-opacity-75 ph-transition-opacity ph-duration-200 ph-transition-ease"
      :class="active ? 'ph-border-dark-gray-600' : 'ph-border-transparent'"
    >
      <div class="ph-bg-dark-gray-600 ph-rounded-md ph-overflow-hidden ph-relative">
        <MockupImage
          :image="image"
          :loaded.sync="loaded"
          size="thumb"
          class="ph-object-cover ph-h-64 ph-w-64 ph-bg-dark-gray-700 ph-rounded-md ph-shadow-lg ph-overflow-hidden ph-max-w-full"
        />
      </div>
      <ApproveBadge class="ph-absolute ph-top-0 ph-left-0 ph-mt-4 ph-ml-4" :image="image" />
    </div>

    <div class="ph-flex ph-items-center">
      <div
        class="ph-flex-1 ph-my-3 ph-text-lg ph-truncate ph-opacity-75 ph-text-gray-400"
        v-html="image.title.rendered || 'Untitled'"
      ></div>
      <Tooltip v-if="image.threads.length">
        <template #reference>
          <div
            class="ph-h-5 ph-px-2 ph-util-comment-icon ph-text-dark-gray-800 ph-flex ph-items-center ph-justify-center ph-rounded ph-mr-3 ph-text-xs ph-font-bold"
            :class="image.threads.length ? 'ph-bg-white' : 'ph-bg-gray-600'"
          >{{ image.threads.length }}</div>
        </template>
        {{ sprintf(__('%s comments', 'project-huddle'), image.threads.length) }}
      </Tooltip>
    </div>
    <div class="ph-flex ph-items-center ph-justify-between">
      <VersionBadge v-if="image.current_version > 1" :image="image" />
    </div>
    <!-- <Tooltip>
        <template #reference>
          <div
            class="ph-h-5 ph-px-2 ph-util-comment-icon ph-text-dark-gray-800 ph-flex ph-items-center ph-justify-center ph-rounded ph-mr-3 ph-text-xs ph-font-bold"
            :class="image.threads.length ? 'ph-bg-white' : 'ph-bg-gray-600'"
          >{{ image.threads.length }}</div>
        </template>
        {{ sprintf(__('%s comments', 'project-huddle'), image.threads.length) }}
    </Tooltip>-->
    <!-- </div> -->
  </div>
</template>

<script>
import ApproveBadge from "@app/components/mockups/image/ApproveBadge";
import VersionBadge from "@app/components/mockups/image/VersionBadge";
import Tooltip from "@app/components/ui/shared/Tooltip";
import MockupImage from "@app/components/mockup-images/Image";

export default {
  components: {
    ApproveBadge,
    VersionBadge,
    MockupImage,
    Tooltip
  },
  props: {
    index: Number
  },
  data() {
    return {
      loaded: false,
      load: false
    };
  },

  props: {
    image: Object
  },

  computed: {
    active() {
      return this?.$route?.params?.slug === this.image.slug;
    },
    isImage() {
      return this.image?.attached_media?.media_type === "image";
    }
  },

  watch: {
    async load(val) {
      if (!val || this.image?.attached_media?.mime_type !== "application/pdf") {
        return;
      }
      window.phPdfFetched = window.phPdfFetched || {};
      window.phPdfFetching = window.phPdfFetching || {};

      let page;

      if (!this.image.canvas) {
        var source_url = this.image?.attached_media?.source_url;
        // if (!window.phPdfFetching[source_url]) {
        //   window.phPdfFetching[source_url] = true;
        //   try {
        //     window.phPdfFetched[source_url] = await PDFJS.getDocument(
        //       source_url
        //     ).promise;
        //   } catch (e) {
        //     console.error(e);
        //   }
        // } else {
        //   await window.phPdfFetched[source_url];
        // }
        let pdf = await PDFJS.getDocument(source_url).promise;
        page = await pdf.getPage(this.image.pdf_page);
        this.image.$update({
          canvas: page
        });
      } else {
        page = this.image.canvas;
      }

      var originalViewport = page.getViewport({ scale: 1 });
      var scale = 400 / originalViewport.width;
      var viewport = page.getViewport({ scale });

      var canvas = this.$refs.canvas;
      var context = canvas.getContext("2d");
      canvas.height = viewport.height;
      canvas.width = viewport.width;

      var renderTask = page.render({
        canvasContext: context,
        viewport: viewport
      });
      renderTask.promise.then(() => {
        this.loaded = true;
      });
    }
  },
  methods: {
    navigate() {
      this.$store.set("ui/grid@open", false);
      this.$router.push({ name: "image", params: { slug: this.image.slug } });
    }
  }
};
</script>

<style lang="scss">
.ph-image-grid__item .ph-util-loading-mask {
  background: #1d2127;
}
</style>