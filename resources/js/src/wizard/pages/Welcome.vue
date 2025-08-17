<template>
  <Layout @submit.native.prevent="submit" :error="error">
    <div
      class="ph-mx-auto ph-flex ph-items-center ph-justify-center ph-h-12 ph-w-12 ph-rounded-full ph-bg-green-100"
    >
      <svg
        class="ph-h-6 ph-w-6 ph-text-green-600"
        stroke="currentColor"
        fill="none"
        viewBox="0 0 24 24"
      >
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
      </svg>
    </div>
    <div class="ph-mt-3 ph-text-center sm:ph-mt-5">
      <h3
        class="ph-text-2xl ph-leading-normal ph-mb-4 ph-font-medium ph-text-gray-900"
      >{{__('Thank you for your purchase!', 'project-huddle') }}</h3>
      <div class="ph-mt-2">
        <p
          class="ph-text-gray-600"
        >{{__('Complete the SureFeedback setup on your website to collect sticky-note style feedback on your designs and web projects.', 'project-huddle')}}</p>
      </div>
    </div>

    <template #footer-before>
      <div
        class="ph-mt-5 sm:ph-mt-6"
      >
        <span class="ph-mt-3 ph-w-full ph-rounded-md ph-shadow-sm sm:ph-mt-0 sm:ph-grid ph-items-center ph-justify-center">
          <button
            @click.prevent="report(false)"
            class="button button-primary button-hero ph-w-full"
          >{{__("Start", 'project-huddle')}}</button>
        </span>
      </div>
    </template>
  </Layout>
</template>

<script>
import Layout from "../layout/Content";
import _get from "lodash.get";
import { sync } from "vuex-pathify";

export default {
  data() {
    return {
      error: "",
      modal: false,
      loading: false,
      reporting: true
    };
  },

  components: {
    Layout,
  },

  mounted() {
    this.license = phData.license_key;
    this.modal = !!(phData.license_status && phData.license_status === "valid");
  },

  computed: {
    license: sync("license"),
    disabled() {
      return !this.license.length;
    }
  },

  methods: {
    submit() {
      this.loading = true;

      jQuery.ajax({
        url: ajaxurl,
        method: "POST",
        data: {
          _ajax_nonce: phData.nonce,
          action: "ph_validate_license",
          license: this.license
        },
        success: () => {
          this.modal = true;
        },
        error: resp => {
          this.error =
            _get(resp, "responseJSON.data[0].message") ||
            this.__(
              "An error has occurred. Please reach out to support@projecthuddle.com",
              "project-huddle"
            );
        },
        complete: () => {
          this.loading = false;
        }
      });
    },

    report(enabled) {
      this.modal = false;
      jQuery.ajax({
        url: ajaxurl,
        method: "POST",
        data: {
          _ajax_nonce: phData.nonce,
          action: "ph_error_reporting",
          enabled
        }
      });
      this.$router.push("status");
    }
  }
};
</script>