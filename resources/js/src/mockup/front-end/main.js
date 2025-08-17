"use strict";

import "./globals";
import Vue from "vue";
import MockupProject from "@app/components/mockups/project/Mockup";
import Mockup from "@models/Mockup";
import Image from "@models/Image";

// translations
import "@app/utility/translate";

// global api
import phApi from "@app/store/ajax/ph-fetch-vue";
Vue.use(phApi);

// notifications
import Notifications from "@app/components/ui/notifications/plugin/index.js";
Vue.use(Notifications);

// error handling
import errors from "@app/services/error-handing";
Vue.use(errors);

// event bus
import events from "@app/services/events-bus.js";
Vue.use(events);

// global me
import me from "@app/mixins/me";
Vue.mixin(me);

import Loading from "@app/utility/loading/directive";
Vue.use(Loading);

// feather icons
import VueFeather from "vue-feather";
Vue.use(VueFeather);

import VueKeepScrollPosition from "vue-keep-scroll-position";
Vue.use(VueKeepScrollPosition);

Vue.mixin({
  _insertedComponents: [],

  methods: {
    insertIntoSlot(name, component, options) {
      (this.$slots[name] || (this.$slots[name] = [])).push(
        this.$createElement(component, options)
      );
    },

    insertComponent({ ref, component, data = {}, key = "" }) {
      if (!this.$refs[ref]) {
        console.warn(
          `Reference ${ref} doesn't exist yet or is not in DOM yet.`,
          this.$refs
        );
        return;
      }
      if (!key) {
        console.warn(
          `Key not added to insertComponent. Duplicates may occur.`,
          ref
        );
        key = this._uid;
      }

      if (this.$options._insertedComponents.push[key]) {
        this.$options._insertedComponents.push[key].$destroy();
      }

      var ComponentClass = Vue.extend(component);
      var instance = new ComponentClass({
        parent: this,
        ...data,
      });
      instance.$mount(); // pass nothing
      this.$refs[ref].appendChild(instance.$el);
      this.$options._insertedComponents.push[key] = instance;
      return instance;
    },
  },
});

import { loadRegisteredComponents } from "@app/globals/components";
loadRegisteredComponents();

// always be able to access the current image from any component
Vue.mixin({
  computed: {
    currentImage() {
      return Image.query()
        .where("slug", this.$route.params && this.$route.params.slug)
        .first();
    },
    project() {
      return Mockup.query().first();
    },
  },
});

// this removes the access_token from the link so it's not visible by default
history.replaceState &&
  history.replaceState(
    null,
    "",
    window.location.pathname +
      window.location.search
        .replace(/[\?&]access_token=[^&]+/, "")
        .replace(/^&/, "?") +
      window.location.hash
  );

/**
 * Start App
 * @since 3.0.0
 */
ph.start = function(data) {
  _.extend(ph, {
    data,
  });
  if (jQuery('#app').length) {
    const app = new Vue(MockupProject);
    app.$mount("#app");
  }
};

if (process.env.NODE_ENV === "development" && module.hot) {
  module.hot.accept();
}
