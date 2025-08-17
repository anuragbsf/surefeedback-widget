<template>
  <div
    class="ph-mockup ph-bg-dark-gray-900 ph-flex ph-flex-col ph-w-full ph-h-full"
    v-loading="loading"
    :style="{ 
      backgroundColor: bgColor || '',
     backgroundImage:`url(${bgImage})` || '',
      backgroundSize: bgImageSize || 'cover' }"
  >
    <div class="ph-flex-1 ph-overflow-hidden ph-relative">
      <transition name="ph-fade-fast" mode="out-in" appear>
        <router-view :key="$route.fullPath"></router-view>
      </transition>
      <Controls />
      <Panel />
    </div>
    <Toolbar class="ph-z-50 ph-mt-auto" :class="order" />
    <ImageGrid class="ph-z-50" />
    <Notifications />
    <Dialog />
    <Settings />
    <Versions data-cy="versions-dialog" class="ph-z-50" />
  </div>
</template>

<script>
// models
import Mockup from "@models/Mockup";
import User from "@models/User";
import Image from "@models/Image";
import Thread from "@models/MockupThread";
import Activity from "@models/Activity";

// components
import Toolbar from "@app/components/mockups/toolbar/Toolbar";
import ImageGrid from "@app/components/mockups/grid/ImageGrid";
import Controls from "@app/components/mockups/controls/Controls";
import Panel from "@app/components/mockups/panel/Panel";
import Dialog from "@app/components/dialog/DialogWrapper";
import Settings from "./Settings";
import Versions from "@app/components/mockups/image/versions/Versions";
import Notifications from "@app/components/ui/notifications/Notifications";

// sync router and store
import { sync as routerSync } from "vuex-router-sync";
import { get, sync } from "vuex-pathify";
import store from "@mockup/store";
import router from "@mockup/router";
routerSync(store, router);

// functions
import hotkeys from "hotkeys-js";

export default {
  store,
  router,

  components: {
    Notifications,
    Dialog,
    Toolbar,
    ImageGrid,
    Settings,
    Versions,
    Panel,
    Controls,
  },

  beforeCreate() {
    Mockup.create({ data: ph.data });
    User.insertOrUpdate({ data: ph.data?._embedded?.members?.[0] });
    User.insertOrUpdate({ data: ph.data?._embedded?.author?.[0] });
    this.$store.set("entities/users/me", ph.data.me || {});
    this.$store.commit("entities/activity/SET_PROJECT", ph.data.id);

    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    const comment_id = urlParams.get("ph_comment");
    PH_Settings.comment_scroll = comment_id || 0;
    // maybe go to image if we have a comment scroll.
    if (PH_Settings.comment_scroll) {
      let thread = Thread.find(PH_Settings.comment_scroll);
      let image = Image.find(thread.parent_id);

      // remove query vars
      var parsed = new URL(window.location);
      parsed.search = parsed.search.replace(
        /&?ph_access_token=([^&]$|[^&]*)/i,
        ""
      );
      parsed.search = parsed.search.replace(/&?ph_comment=([^&]$|[^&]*)/i, "");
      window.history.replaceState({}, window.title, parsed.toString());

      this.$router.push({
        name: "image",
        params: { slug: image.slug },
      }).catch(err => err);
      return;
    }
  },

  mounted() {
    this.heartbeat();
    this.registerHotkeys();
  },

  computed: {
    bgColor() {
      return this?.currentImage?.options?.background_color;
    },
    bgImage() {
      return this?.currentImage?.options?.background_image;
    },
    bgImageSize() {
      return this?.currentImage?.options?.background_image_size;
    },
    order() {
      return PH_Settings.toolbar_position === "top" ? "ph-order-first" : "";
    },
    loading: get("entities/mockups/loading"),
    content: sync("entities/mockup-threads/newContent"),
  },

  watch: {
    // handle beforeunload
    content: {
      deep: true,
      handler(val) {
        window.removeEventListener("beforeunload", this.unload);
        Object.keys(val).forEach((index) => {
          if (val[index] && val[index] !== "<p></p>") {
            window.addEventListener("beforeunload", this.unload);
          }
        });
      },
    },
  },

  methods: {
    registerHotkeys() {
      hotkeys("ctrl+0, command+0", (event, handler) => {
        this.$store.set("ui/scale", 1);
        return false;
      });
      hotkeys("ctrl+i, command+i", (event, handler) => {
        this.$store.set("ui/grid@open", !this.$store.get("ui/grid@open"));
        return false;
      });
      hotkeys("left", (event, handler) => {
        Image.dispatch("previous");
      });
      hotkeys("right", (event, handler) => {
        Image.dispatch("next");
      });
    },
    heartbeat() {
      setInterval(() => {
        this.$event.$emit("heartbeat");
      }, 500);
    },
    unload(event) {
      // Cancel the event as stated by the standard.
      event.preventDefault();
      // Chrome requires returnValue to be set.
      event.returnValue = "";
    },
  },
};
</script>

<style>
.ph-mockup {
  position: fixed !important;
  top: 0 !important;
  left: 0 !important;
  right: 0 !important;
  bottom: 0 !important;
  z-index: 99999999999 !important;
}
</style>