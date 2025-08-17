<template>
  <div class="ph-avatar" :style="{'width': width + 'px'}" v-if="initials">
    <img
      :src="url"
      v-if="url && url.length"
      :style="{'width': width + 'px', 'height': width + 'px', 'object-fit' : 'cover'}"
      class="avatar"
    />
    <div
      class="ph-avatar-fallback"
      :width="width"
      :style="{ 
        'min-width': width + 'px', 
        'min-height': width + 'px', 
        'line-height': width + 'px',
        'font-size': (width > 18 ? 14 : 11) + 'px' 
      }"
      v-else
    >{{initials}}</div>
  </div>
</template>

<script>
import _get from "lodash.get";

export default {
  data: () => {
    return {
      url: ""
    };
  },

  props: {
    user: {
      type: Object,
      default: () => {
        0;
      }
    },
    size: {
      type: Number,
      default: 48
    },
    width: {
      type: Number,
      default: 18
    }
  },

  mounted() {
    this.getURL();
  },

  watch: {
    user() {
      this.getURL();
    }
  },

  computed: {
    initials() {
      let name = _get(this.user, "name");
      return name ? name.charAt(0).toUpperCase() : false;
    }
  },

  methods: {
    getURL() {
      let avatar = _get(this.user, ["avatar_urls", this.size]);

      if (!avatar) {
        return;
      }

      // Image Does Not Exist
      jQuery.ajax({
        url: avatar.includes("?") ? avatar + "&d=404" : avatar + "?d=404",
        type: "HEAD",
        async: true,
        crossDomain: true,
        success: () => {
          this.url = _get(this.user, ["avatar_urls", this.size]);
        },
        error: () => {
          this.url = "";
        }
      });
    }
  }
};
</script>
