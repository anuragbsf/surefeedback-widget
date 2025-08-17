<template>
  <Layout>
    <transition name="ph-fade" mode="out-in">
      <router-view :key="$route.fullPath" />
    </transition>
  </Layout>
</template>

<script>
import Layout from "./layout/Default";
import store from "./store";
import router from "./router";
import { sync } from "vuex-pathify";

export default {
  store,
  router,
  components: {
    Layout
  },
  computed: {
    color: sync("color"),
    dark: sync("dark@media"),
    dark_retina: sync("dark@retina"),
    light: sync("light@media"),
    light_retina: sync("light@retina"),
    sender_name: sync("sender@name"),
    sender_email: sync("sender@email"),
    delivery: sync("delivery@throttle"),
    daily: sync("delivery@daily"),
    weekly: sync("delivery@weekly"),
    jetpack: sync("jetpack@enabled"),
    monitoring: sync("jetpack@monitoring")
  },
  created() {
    this.color = phData.highlight_color;
    this.light = phData.light_logo;
    this.light_retina = !!phData.light_retina;
    this.dark = phData.dark_logo;
    this.dark_retina = !!phData.dark_retina;
    this.sender_name = phData.sender_name;
    this.sender_email = phData.sender_email;
    this.delivery = phData.email_throttle;
    this.daily = phData.daily_email;
    this.weekly = phData.weekly_email;
    this.jetpack = phData.jetpack_installed;
    this.monitoring = phData.jetpack_monitoring_enabled;
  }
};
</script>

<style lang="scss" >
button .ph-util-loading-spinner {
  width: 24px;
  height: 24px;
  margin-top: -12px;

  .ph-util-loading-path {
    stroke-width: 4px;
    stroke: #007cba;
  }
}
.wp-core-ui .button-group.button-large .button,
.wp-core-ui .button.button-large {
  padding: 0 18px;
  min-height: 36px;
  line-height: 36px;
}
div[id^="__wp-uploader-id"] {
  z-index: 9999999999;
}
img {
  border: none;
}
</style>