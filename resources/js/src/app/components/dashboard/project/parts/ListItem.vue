<template>
  <div
    class="ph-border-l-2"
    v-if="item"
    :class="item.approved ? 'ph-border-green-500' : 'ph-border-white'"
  >
    <a
      :href="item.link"
      class="ph-block hover:ph-bg-gray-100 focus:ph-outline-none focus:ph-bg-gray-100 ph-transition ph-duration-150 ph-ease-in-out"
    >
      <div class="ph-px-4 ph-py-4 ph-flex ph-items-center sm:ph-px-6">
        <div class="ph-min-w-0 ph-flex-1 sm:ph-flex sm:ph-items-center sm:ph-justify-between">
          <div class="ph-flex ph-items-center">
            <div
              class="ph-flex-shrink-0 ph-mr-4 ph-h-24 ph-w-24 ph-shadow ph-relative ph-rounded ph-overflow-hidden ph-bg-gray-900"
              v-if="item.model_type === 'image'"
              v-loading="!loaded"
            >
              <MockupImage :image="item" :loaded.sync="loaded" class="ph-w-full ph-h-full" />
            </div>
            <div>
              <div class="ph-leading-5 ph-font-medium ph-text-primary ph-truncate">
                <span v-html="item.title.rendered"></span>
                <span class="ph-ml-1 ph-font-normal ph-text-gray-500">
                  <Badge v-if="item.approved" type="success">{{ __('Approved', 'project-huddle') }}</Badge>
                </span>
              </div>
              <div class="ph-mt-2 ph-flex">
                <div class="ph-flex ph-items-center ph-leading-5 ph-text-gray-500">
                  <svg
                    class="ph-flex-shrink-0 ph-mr-1.5 ph-h-5 ph-w-5 ph-text-gray-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  <span>
                    {{ __('Closing on', 'project-huddle') }}
                    <time datetime="2020-01-07">January 7, 2020</time>
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div class="ph-mt-4 ph-flex-shrink-0 sm:ph-mt-0">
            <Badge type="info">5 {{ __('Replies', 'project-huddle') }}</Badge>
          </div>
        </div>
        <div class="ph-ml-5 ph-flex-shrink-0">
          <svg class="ph-h-5 ph-w-5 ph-text-gray-400" fill="currentColor" viewBox="0 0 20 20">
            <path
              fill-rule="evenodd"
              d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
              clip-rule="evenodd"
            />
          </svg>
        </div>
      </div>
    </a>
  </div>
</template>

<script>
import MockupImage from "@app/components/mockup-images/Image";
import Badge from "@app/components/ui/shared/Badge";

export default {
  data() {
    return {
      loaded: false
    };
  },
  components: {
    Badge,
    MockupImage
  },
  props: {
    item: Object
  }
};
</script>