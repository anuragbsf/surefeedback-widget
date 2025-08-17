<template>
  <Layout @submit.native.prevent="submit" :error="error">
    <template #title>{{__('Branding', 'project-huddle')}}</template>

    <div class="ph-text-base ph-text-gray-800 ph-mb-4">
      {{__('The branding section allows you to customize the branding of your SureFeedback site.', 'project-huddle')}}
    </div>

    <div class="ph-border-b ph-border-gray-200 ph-pb-8 ph-mb-8">
      <div class="ph-mb-4">
        <div
          class="ph-text-xl ph-font-bold ph-mb-1 ph-leading-normal"
        >{{ __('Dark Background Logo', 'project-huddle') }}</div>
        <div
          class="ph-text-gray-600"
        >{{ __('Logo for displaying on dark backgrounds.', 'project-huddle') }}</div>
      </div>

      <div class="ph-mb-4">
        <DarkLogo data-cy="dark-logo" />
      </div>
    </div>

    <div class="ph-border-b ph-border-gray-200 ph-pb-8 ph-mb-8">
      <div class="ph-mb-4">
        <div
          class="ph-text-xl ph-font-bold ph-mb-1 ph-leading-normal"
        >{{ __('Light Background Logo', 'project-huddle') }}</div>
        <div
          class="ph-text-gray-600"
        >{{ __('Logo for displaying on light backgrounds.', 'project-huddle') }}</div>
      </div>

      <div class="ph-mb-4">
        <div class="ph-flex ph-items-end ph-justify-between">
          <LightLogo data-cy="light-logo" />
        </div>
      </div>
    </div>

    <div class="ph-mb-4">
      <div
        class="ph-text-xl ph-font-bold ph-mb-1 ph-leading-normal"
      >{{ __('Brand Color', 'project-huddle') }}</div>
      <div class="ph-text-gray-600">{{ __('Choose your brand color', 'project-huddle') }}</div>
    </div>
    <input type="text" v-model="color" ref="color" />

    <template #footer>
      <button
        v-loading="loading"
        type="submit"
        class="button button-primary button-large"
      >{{__('Next', 'project-huddle')}}</button>
    </template>
  </Layout>
</template>

<script>
import Layout from "../layout/Content";
import DarkLogo from "../components/DarkLogo";
import LightLogo from "../components/LightLogo";
import { sync } from "vuex-pathify";
import _get from "lodash.get";

export default {
  data() {
    return {
      error: "",
      loading: false
    };
  },

  computed: {
    color: sync("color"),
    dark: sync("dark@media"),
    dark_retina: sync("dark@retina"),
    light: sync("light@media"),
    light_retina: sync("light@retina")
  },

  components: {
    Layout,
    DarkLogo,
    LightLogo,
  },

  mounted() {
    this.$nextTick(() => {
      jQuery(this.$refs.color).wpColorPicker({
        defaultColor: "#4353ff",
        change: (event, ui) => {
          this.color = ui.color.toString();
        }
      });
    });
  },
  methods: {
    submit() {
      this.loading = true;

      jQuery.ajax({
        url: ajaxurl,
        method: "POST",
        data: {
          _ajax_nonce: phData.nonce,
          action: "ph_set_branding",
          dark_logo: _get(this, "dark.id") || 0,
          dark_logo_retina: this.dark_retina,
          light_logo: _get(this, "light.id") || 0,
          light_logo_retina: this.light_retina,
          color: this.color
        },
        success: () => {
          this.$router.push("email");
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
    }
  }
};
</script>
<style scoped>
.wp-picker-container input[type="text"].wp-color-picker {
  width: 6.5rem;
}
</style>