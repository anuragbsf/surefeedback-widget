<template>
  <div class="ph-avatar ph-rounded-full ph-overflow-hidden ph-relative" v-if="initials">
    <img :src="url" class="avatar ph-block ph-object-contain ph-relative ph-z-10" />
    <div
      class="ph-avatar-fallback ph-rounded-full ph-w-full ph-top-0 ph-left-0 ph-h-full ph-absolute ph-border-white ph-flex ph-font-bold ph-bg-gray-200 ph-items-center ph-justify-center ph-text-gray-700"
      :style="{ 
        'font-size': fontSize + 'px' 
      }"
    >{{initials}}</div>
  </div>
</template>

<script>
import _get from "lodash.get";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "shared.userAvatar",
  props: {
    user: {
      type: Object,
      default: () => {
        0;
      }
    },
    border: {
      type: Number,
      default: 0
    },
    size: {
      type: Number,
      default: 48
    },
    fontSize: {
      type: Number,
      default: 11
    }
  },

  computed: {
    initials() {
      let name = _get(this.user, "name");
      return name ? name.charAt(0).toUpperCase() : false;
    },
    url() {
      let gravatar = _get(this.user, ["avatar_urls", this.size]);

      if (gravatar) {
        try {
          // Check if the URL is relative
          if (gravatar.startsWith("//")) {
            // If relative, construct an absolute URL with the current protocol
            var absoluteUrl = window.location.protocol + gravatar;
            var url = new URL(absoluteUrl);
          } else {
            // If not relative, directly create a URL object
            var url = new URL(gravatar);
          }

          // Modify the URL if needed
          url.searchParams.set("d", "blank");

          // Return the URL string
          return url.href;
        } catch (error) {
          // Handle invalid URL
          console.error("Invalid URL:", gravatar);
          return null; // or return a default/fallback URL
        }
      }
      
      return null; // or return a default/fallback URL if gravatar is not defined
    }
  }
});
</script>
