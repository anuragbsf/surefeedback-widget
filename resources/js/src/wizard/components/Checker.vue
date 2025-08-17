<template>
  <div>
    <StatusItem :state="state">
      <slot />
    </StatusItem>

    <div class="ph-mb-8" v-if="errors.length > 0">
      <Notice
        class="ph-mt-2"
        v-for="(error, index) in errors"
        :key="index"
        :type="error.type"
        :contact="error.contact"
        :link="error.link"
        :title="error.title"
        :note="error.notice_type"
      >
        <template #title v-if="error.title">{{ error.title }}</template>
        {{ error.message }}
      </Notice>
    </div>
  </div>
</template>

<script>
import StatusItem from "../layout/StatusItem";
import Notice from "./Notice";
import _get from "lodash.get";

export default {
  data() {
    return {
      state: "",
      errors: []
    };
  },
  props: {
    check: {
      type: Boolean,
      default: true
    },
    action: String,
    custom: Function
  },
  components: {
    StatusItem,
    Notice
  },
  mounted() {
    if (this.check) {
      this.request();
    }
  },
  methods: {
    async request() {
      if (!this.action) {
        return;
      }
      if (this.custom) {
        this.state = "loading";
        let result;
        try {
          result = await this.custom();
        } catch (e) {
          this.errors = [e];
          console.error(e);
          this.state = e.type === "error" ? "error" : "warning";
        } finally {
          this.loading = false;
          this.$emit("fetched");
        }

        if (result) {
          this.state = "success";
        }
        return;
      }

      this.state = "loading";
      jQuery.ajax({
        url: ajaxurl,
        method: "POST",
        data: {
          _ajax_nonce: phData.nonce,
          action: this.action
        },
        success: resp => {
          this.state = "success";
          let response = _get(resp, "responseJSON.data");
          if (resp.data.length) {
            this.errors = resp.data;
            this.state = "warning";
            _.each(resp.data, error => {
              if (error.type == "error") {
                this.state = "error";
              }
            });
          } else {
            this.state = "success";
          }
        },
        error: resp => {
          console.error(resp);
          this.state = "error";
          this.errors.push({
            title: this.__("Something went wrong", "project-huddle"),
            message: this.__("Please contact support.", "project-huddle"),
            type: "error",
            contact: true
          });
        },
        complete: () => {
          this.loading = false;
          this.$emit("fetched");
        }
      });
    }
  }
};
</script>