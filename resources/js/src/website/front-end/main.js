import "./globals";
import Vue from "vue";
import Site from "@app/components/websites/site/Site";

// cypress api tests
if (parent.window.Cypress) {
  /* eslint-disable */
  XMLHttpRequest = parent.window.XMLHttpRequest;
  /* eslint-enable */
}

// translations
import "@app/utility/translate";

// global api
import phApi from "@app/store/ajax/ph-fetch-vue";
Vue.use(phApi, { jwt: true });

// notifications
import Notifications from "@app/components/websites/notifications/plugin/index.js";
Vue.use(Notifications);

// error handling
import errors from "@app/services/error-handing";
Vue.use(errors);

// event bus
import events from "@app/services/events-bus.js";
Vue.use(events);

// global me
import me from "@app/components/websites/mixins/state/me";
Vue.mixin(me);

import { loadRegisteredComponents } from "@app/globals/components";
loadRegisteredComponents();

import Loading from "@app/utility/loading/directive";
Vue.use(Loading);

import VueFeather from "vue-feather";
Vue.use(VueFeather);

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

/**
 * Start App
 * @since 3.0.0
 */
ph.start = function(data) {
  // only allow one to load
  if (parent.window.phLoaded) return;
  parent.window.phLoaded = true;

  // store initial data
  _.extend(ph, {
    data,
  });

  // create and mount
  ph.parent.document
    .find("#_PH_frame")
    .after('<div id="_projecthuddle-container"></div>');
  const app = new Vue(Site);
  app.$mount(ph.parent.document.find("#_projecthuddle-container")[0]);
};
