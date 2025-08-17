<template>
  <div
    class="ph-p-2 ph-flex ph-justify-center ph-cursor-pointer"
    @click.prevent="hideComments = !hideComments;"
    ref="icon"
    @mouseenter="showToolTip(commentText, '.project-huddle-toolbar')"
    @mouseleave="hideToolTip"
  >
    <!--prettyhtml-ignore-->
    <svg v-if="hideComments" class="ph-text-red-500" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <!--prettyhtml-ignore-->
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
            <line x1="1" y1="1" x2="23" y2="23" />
        </svg>

    <!--prettyhtml-ignore-->
    <svg v-else xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-eye">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
  </div>
</template>

<script>
import tooltip from "@app/components/websites/mixins/tooltip";
let { registerComponent } = ph.components;

export default registerComponent({
  name: "toolbar.eyeIcon",
  mixins: [tooltip],
  computed: {
    hideComments: {
      get(val) {
        return this.$store.state.ui.hideComments;
      },
      set(val) {
        this.$store.commit("ui/SET_HIDE_COMMENTS", val);
        this.hideToolTip();
      }
    },
    commentText() {
      return this.hideComments
        ? this.__("Show Comments", "project-huddle")
        : this.__("Hide Comments", "project-huddle");
    }
  }
});
</script>