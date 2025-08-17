<template>
  <div
    class="ph-panel ph-w-full ph-h-full ph-shadow ph-bg-white ph-antialiased ph-text-gray-700 ph-flex ph-flex-col"
  >
    <div class="ph-panel-header-wrap ph-bg-gray-900 ph-text-gray">
      <div class="ph-panel-header ph-p-12 ph-pb-8 ph-relative ph-overflow-hidden">
        <div class="ph-mb-8 ph-overflow-hidden ph-inline-block" ref="logo">
          <slot name="logo" />
        </div>

        <slot name="header" />

        <div
          class="ph-absolute ph-text-white ph-p-4 ph-cursor-pointer"
          style="top: 20px;right: 20px;"
          @click.prevent="$emit('close')"
        >
          <!--prettyhtml-ignore-->
          <svg viewBox="0 0 512 512" id="ion-close" width="12" height="12" fill="currentColor">
              <!--prettyhtml-ignore-->
            <path d="M443.6 387.1L312.4 255.4l131.5-130c5.4-5.4 5.4-14.2 0-19.6l-37.4-37.6c-2.6-2.6-6.1-4-9.8-4-3.7 0-7.2 1.5-9.8 4L256 197.8 124.9 68.3c-2.6-2.6-6.1-4-9.8-4-3.7 0-7.2 1.5-9.8 4L68 105.9c-5.4 5.4-5.4 14.2 0 19.6l131.5 130L68.4 387.1c-2.6 2.6-4.1 6.1-4.1 9.8 0 3.7 1.4 7.2 4.1 9.8l37.4 37.6c2.7 2.7 6.2 4.1 9.8 4.1 3.5 0 7.1-1.3 9.8-4.1L256 313.1l130.7 131.1c2.7 2.7 6.2 4.1 9.8 4.1 3.5 0 7.1-1.3 9.8-4.1l37.4-37.6c2.6-2.6 4.1-6.1 4.1-9.8-.1-3.6-1.6-7.1-4.2-9.7z" />
          </svg>
        </div>
      </div>

      <div
        v-if="$slots.subheading"
        class="ph-panel-subheading ph-bg-gray-100 ph-py-3 ph-px-12 ph-flex ph-justify-between"
        style="font-size: 12px"
      >
        <slot name="subheading" />
      </div>
    </div>

    <div
      class="ph-panel-body ph-overflow-x-hidden ph-overflow-y-auto ph-flex-100 ph-scrollbar-min"
      ref="body"
    >
      <slot name="body" />
    </div>

    <div class="ph-panel-footer ph-p-6 ph-px-12 ph-shadow-md">
      <slot name="footer" />
    </div>
  </div>
</template>

<script>
export default {
  mounted() {
    let $logo = jQuery(this.$refs.logo);
    let $body = jQuery(this.$refs.body);
    $body.on("scroll", () => {
      $logo.css({
        "margin-top": -$body.scrollTop() + "px"
      });
    });
  }
};
</script>