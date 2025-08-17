"use strict";

import Vue from "vue";
Vue.config.devtools = true;

import "./globals.js";
import VueRouter from "vue-router";
Vue.use(VueRouter);

import "@app/utility/translate";

// element global loading directive
import { Loading, MessageBox, Message } from "element-ui";
Vue.use(Loading.directive);

// global me
import me from "@app/mixins/me";
Vue.mixin(me);

// message and message box
Vue.prototype.$msgbox = MessageBox;
Vue.prototype.$alert = MessageBox.alert;
Vue.prototype.$confirm = MessageBox.confirm;
Vue.prototype.$prompt = MessageBox.prompt;
Vue.prototype.$notify = Notification;
Vue.prototype.$message = Message;

Vue.filter("striphtml", function(value) {
  var div = document.createElement("div");
  div.innerHTML = value;
  var text = div.textContent || div.innerText || "";
  return text;
});

Vue.filter("truncate", function(text, length, clamp) {
  clamp = clamp || "...";
  var node = document.createElement("div");
  node.innerHTML = text;
  var content = node.textContent;
  return content.length > length ? content.slice(0, length) + clamp : content;
});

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
      this.$refs[ref]?.appendChild(instance.$el);
      this.$options._insertedComponents.push[key] = instance;
      return instance;
    },
  },
});

// themed element stuff
import "@app/ui/admin.scss";

import "@mockup-admin/plugins/jquery-ui-touch-bridge";
import "@mockup-admin/setup";
import "@mockup-admin/app";
