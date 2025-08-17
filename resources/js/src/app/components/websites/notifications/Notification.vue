<template>
  <div
    :class="classes"
    @mouseenter="item.pause()"
    @mouseleave="item.unpause()"
    class="ph-pointer-events-auto ph-text-white ph-flex ph-py-4 ph-px-6 ph-z-30 ph-mb-4 ph-content-between ph-mx-auto ph-rounded ph-items-center ph-shadow-md ph-bottom-0 snackbar"
  >
    <div v-html="item.text" ref="text"></div>
    <div class="ph-flex-grow"></div>
    <div class="action ph-flex ph-items-center" ref="action-items">
      <button
        v-if="item.action"
        data-cy="action-button"
        @click="item.link(); item.close()"
        class="ph-py-2 ph-px-4 ph-uppercase ph-font-medium ph-relative ph-overflow-hidden ph-tracking-widest ph-text-sm ph-bg-transparent ph-border-none ph-px-3 hover:ph-bg-transparent button ph-rounded"
        :class="item.actionType === 'danger' ? 'ph-text-red-500' : 'ph-text-white'"
        data-dismiss="alert"
        aria-label="Close"
        v-text="item.action"
      ></button>
      <a 
        class="ph-py-2 ph-uppercase ph-font-medium ph-relative ph-overflow-hidden ph-text-white ph-tracking-widest ph-text-sm ph-bg-transparent ph-border-none ph-px-3 hover:ph-bg-transparent button ph-rounded" 
        href="https://surefeedback.com/docs/a-guide-to-roles-capabilities-and-permissions" 
        target="_blank"
      >{{__('Learn more', 'project-huddle')}}</a>
      <button
        @click="item.close()"
        data-cy="close-button"
        class="ph-py-2 ph-px-4 ph-uppercase ph-font-medium ph-relative ph-overflow-hidden ph-text-white ph-tracking-widest ph-text-sm ph-bg-transparent ph-border-none ph-px-3 hover:ph-bg-transparent button ph-rounded"
      >{{ __('Hide', 'project-huddle') }}</button>
    </div>
  </div>
</template>

<script>
import iFrame from "@app/components/websites/iframe.vue";
let { registerComponent } = ph.components;

export default registerComponent({
  name: "notification",
  props: ["item", "item_index"],
  components: {
    iFrame
  },
   data() {
    return {
      expectedIndex: 1,
    };
  },
  mounted() {
    return false;
  },
  computed: {
    classes() {
      if( this.expectedIndex != this.item_index ) {
        return "ph-hidden";
      }
      if (this.item.type === "success") {
        return "ph-bg-green-500";
      }
      if (this.item.type === "error" || this.item.type === "danger") {
        return "ph-bg-red-500";
      }
      return "ph-bg-gray-800";
    }
  }
});
</script>