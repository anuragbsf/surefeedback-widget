<template>
  <div class="ph-max-w-3xl">
    <div
      class="ph-text-2xl ph-my-6 ph-font-bold ph-text-gray-700"
    >{{__('System Status', 'project-huddle')}}</div>

    <div class="ph-text-base ph-text-gray-800 ph-mb-4">
      {{__('The system status shows critical information about your WordPress/Server configuration and compatibility required for the SureFeedback to work correctly.', 'project-huddle')}}
    </div>

    <div class="ph-mt-8">
      <Checkers @complete="complete = true" />
    </div>
  </div>
</template>

<script>
import Checkers from "../components/Checkers";

export default {
  data() {
    return {
      complete: false
    };
  },

  components: {
    Checkers
  },

  computed: {
    disabled() {
      return !this.complete;
    }
  }
};
</script>