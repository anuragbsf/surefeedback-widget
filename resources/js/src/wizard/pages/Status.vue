<template>
  <Layout>
    <template #title>{{__('System Check', 'project-huddle')}}</template>

    <div class="ph-text-base ph-text-gray-800 ph-mb-4">
      {{__('The system check shows critical information about your WordPress/Server configuration and compatibility required for the SureFeedback to work correctly.', 'project-huddle')}}
    </div>

    <div class="ph-mt-8">
      <Checkers @complete="complete = true" />
    </div>

    <template #footer>
      <button
        type="button"
        :disabled="disabled"
        data-cy="next"
        @click.prevent.stop="$router.push('branding')"
        class="button button-primary button-large"
      >{{__('Next', 'project-huddle')}}</button>
    </template>
  </Layout>
</template>

<script>
import Layout from "../layout/Content";
import Checkers from "../components/Checkers";
import { __ } from "@wordpress/i18n";

export default {
  data() {
    return {
      complete: false
    };
  },

  components: {
    Checkers,
    Layout
  },

  computed: {
    disabled() {
      return !this.complete;
    }
  }
};
</script>