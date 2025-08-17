<template>
  <button class="ph-comment-icon ph-secondary-link" @click="$emit('clicked')">
    <slot>
      <i class="ph-icon ion-chatboxes" :title="__('Click To See All Comments', 'project-huddle' )">
        <div class="ph-spinner ph-spinner-dark" v-if="loading"></div>
        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="feather feather-message-square"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>

        <span class="ph-comment-count">{{ count }}</span>
      </i>
    </slot>
  </button>
</template>

<script>
import Vue from "vue";
import "@app/utility/translate";

export default Vue.extend({
  data() {
    return {
      loading: false,
      status: {
        total: 0,
        resolved: 0
      },
      show_resolved: false
    };
  },

  computed: {
    count() {
      return this.show_resolved
        ? this.status.total
        : this.status.total - this.status.resolved;
    }
  }
});
</script>