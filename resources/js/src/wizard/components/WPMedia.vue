<template>
  <div>
    <div class="ph-text-gray-500">
      <div v-if="url" class="ph-p-4 ph-mb-4 ph-rounded ph-inline-block" :class="bgClass">
        <img :src="url" class="ph-object-contain" :width="width" :height="height" />
      </div>
      <svg
        v-else
        @click.prevent="openFrame"
        fill="currentColor"
        viewBox="0 0 20 20"
        class="ph-h-20 ph-w-20 text-gray-300"
      >
        <path
          fill-rule="evenodd"
          d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
          clip-rule="evenodd"
        />
      </svg>
    </div>
    <div class="ph-flex ph-justify-between ph-items-center">
      <span class="ph-rounded-md ph-shadow-sm">
        <button
          @click.prevent="openFrame"
          data-cy="upload"
          type="button"
          class="ph-py-2 ph-px-3 ph-border ph-border-gray-300 ph-rounded-md ph-leading-4 ph-font-medium ph-text-gray-700 hover:ph-text-gray-500 focus:ph-outline-none focus:ph-border-blue-300 focus:ph-shadow-outline-blue active:ph-bg-gray-50 active:ph-text-gray-800 ph-transition ph-duration-150 ph-ease-in-out"
        >
          <slot>{{ __('Upload', 'project-huddle') }}</slot>
        </button>
        <button
          v-if="media.id"
          @click.prevent="$emit('update:media', {})"
          data-cy="remove"
          type="button"
          class="ph-py-2 ph-px-3 ph-border ph-border-red-300 ph-rounded-md ph-leading-4 ph-font-medium ph-text-red-700 hover:ph-text-red-500 focus:ph-outline-none focus:ph-border-blue-300 focus:ph-shadow-outline-blue active:ph-bg-red-50 active:ph-text-gray-800 ph-transition ph-duration-150 ph-ease-in-out"
        >{{ __('Remove', 'project-huddle') }}</button>
      </span>
      <slot name="retina" />
    </div>
  </div>
</template>

<script>
import _get from "lodash.get";
export default {
  data() {
    return {
      file_frame: {}
    };
  },

  props: {
    media: Object,
    retina: Boolean,
    bgClass: String
  },

  computed: {
    url() {
      return _get(this, "media.url");
    },
    width() {
      return this.retina
        ? _get(this, "media.width") / 2
        : _get(this, "media.width");
    },
    height() {
      return this.retina
        ? _get(this, "media.height") / 2
        : _get(this, "media.height");
    }
  },

  methods: {
    openFrame() {
      wp.media.frames.file_frame = wp.media({
        title: this.__("Choose logo", "project-huddle"),
        button: {
          text: this.__("Choose logo", "project-huddle")
        },
        library: {
          type: ["image/jpg", "image/jpeg", "image/png", "image/gif"]
        },
        multiple: false // Set to true to allow multiple files to be selected
      });

      // select event for frame
      wp.media.frames.file_frame.on("select", this.selected);

      // Finally, open the modal
      wp.media.frames.file_frame.open();
    },
    selected() {
      this.media = wp.media.frames.file_frame
        .state()
        .get("selection")
        .first()
        .toJSON();

      this.$emit("update:media", this.media);
    }
  }
};
</script>