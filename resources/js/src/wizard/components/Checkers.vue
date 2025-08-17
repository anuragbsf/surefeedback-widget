<template>
  <div>
    <Checker
      v-for="(name, action) in checkers"
      :key="action"
      class="ph-mb-4"
      :action="action"
      :custom="name.check || null"
      @fetched="fetched++"
    >{{ name.title ? name.title : name }}</Checker>
  </div>
</template>

<script>
import Checker from "../components/Checker";
import { __ } from "@wordpress/i18n";

export default {
  data() {
    return {
      fetched: 0,
      checkers: {
        ph_wordpress_check: __("WordPress Settings", "project-huddle"),
        ph_server_check: __("Server Settings", "project-huddle"),
        custom_rest_check: {
          title: __("REST API Check", "project-huddle"),
          check: this.check
        },
        ph_plugin_check: __("Plugin Compatibility", "project-huddle")
      }
    };
  },

  components: {
    Checker
  },

  watch: {
    fetched() {
      if (this.fetched < Object.keys(this.checkers).length) {
        this.$emit("complete");
      }
    }
  },
  methods: {
    async check() {
      try {
        await this.test("PUT");
        await this.test("PATCH");
        await this.test("DELETE");
      } catch (e) {
        throw {
          title: "Required REST API methods are not available.",
          message:
            "PUT, PATCH, DELETE requests are not enabled for this server, or are being blocked by a security plugin.",
          type: "error",
          article_id: ""
        };
      }

      return true;
    },

    test(method) {
      return new Promise((success, error) => {
        jQuery.ajax({
          url: phData.rest_root + "projecthuddle/v1/test",
          method,
          success,
          error
        });
      });
    }
  }
};
</script>