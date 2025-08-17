<template>
  <div class="ph-image-grid__item" data-cy="grid-item" v-if="item">
    <div
      class="ph-relative ph-border-4 ph-border-transparent ph-cursor-pointer ph-rounded-md hover:ph-opacity-75 ph-transition-opacity ph-duration-200 ph-transition-ease"
    >
      <div class="ph-bg-gray-300 ph-rounded-md ph-overflow-hidden ph-shadow-md" v-loading="!loaded">
        <MockupImage
          :image="item"
          :loaded.sync="loaded"
          size="thumb"
          class="ph-object-cover ph-h-64 ph-w-64 ph-overflow-hidden ph-max-w-full"
        />
      </div>
      <ApproveBadge class="ph-absolute ph-top-0 ph-left-0 ph-mt-4 ph-ml-4" :image="item" />
    </div>

    <div class="ph-flex ph-items-center">
      <div
        class="ph-flex-1 ph-my-3 ph-text-lg ph-truncate ph-text-gray-700 ph-mr-2 ph-font-medium"
        v-html="item.title.rendered || 'Untitled'"
      ></div>
    </div>
    <div class="ph-flex ph-items-center ph-space-y-2">
      <div class="ph-flex-1">
        <Badge type="info">v{{ item.current_version }}</Badge>
      </div>
      <Tooltip>
        <template #reference>
          <div
            class="ph-h-5 ph-px-2 ph-util-comment-icon ph-flex ph-items-center ph-justify-center ph-rounded ph-mr-3 ph-text-xs ph-font-bold"
            :class="item.threads.length ? 'ph-bg-primary ph-text-white' : 'ph-bg-white ph-text-gray-900'"
          >{{ item.threads.length }}</div>
        </template>
        {{ sprintf(__('%s comments', 'project-huddle'), item.threads.length) }}
      </Tooltip>
    </div>
  </div>
</template>

<script>
import ApproveBadge from "@app/components/mockups/image/ApproveBadge";
import Badge from "@app/components/ui/shared/Badge";
import Tooltip from "@app/components/ui/shared/Tooltip";
import MockupImage from "@app/components/mockup-images/Image";
import time from "@app/mixins/time";

export default {
  mixins: [time],

  components: {
    ApproveBadge,
    Badge,
    MockupImage,
    Tooltip
  },

  data() {
    return {
      loaded: false,
      load: false
    };
  },

  props: {
    item: Object
  },

  computed: {
    isImage() {
      return this.image?.attached_media?.media_type === "image";
    }
  },
  watch: {
    async load() {
      let response = await this.$http.get(this.item.linked("versions").href, {
        params: {
          per_page: 200
        }
      });
    }
  }
};
</script>

<style lang="scss">
.ph-image-grid__item .ph-util-loading-mask {
  background: #1d2127;
}
</style>