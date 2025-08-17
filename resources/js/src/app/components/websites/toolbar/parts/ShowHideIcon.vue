<template>
  <div
    @click="toggle"
    @mouseenter="showToolTip(toolTipText, '.project-huddle-toolbar')"
    @mouseleave="hideToolTip"
    ref="icon"
    class="ph-flex ph-items-center ph-justify-center ph-cursor-pointer"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      :class="{'ph-rotate-180': minimized}"
      class="ph-transition-transform ph-transition-250"
    >
      <polyline points="15 18 9 12 15 6" />
    </svg>
  </div>
</template>

<script>
import tooltip from "@app/components/websites/mixins/tooltip";
let { registerComponent } = ph.components;

export default registerComponent({
  name: "toolbar.minimizeIcon",
  mixins: [tooltip],
  computed: {
    minimized() {
      let is_mini = localStorage.getItem( 'phcomment_widget_minimized' );
      if( '' == is_mini ) {
        return this.$store.state.ui.toolbar.minimize;
      }
      let widget_status = ( is_mini == 'true' ) ? true : false;
      return ( widget_status !== this.$store.state.ui.toolbar.minimize ) ? widget_status : this.$store.state.ui.toolbar.minimize;
    },
    toolTipText() {
      return this.minimized
        ? this.__("Maximize", "project-huddle")
        : this.__("Minimize", "project-huddle");
    }
  },
  watch: {
    minimized() {
      this.hideToolTip();
    }
  },
  methods: {
    toggle() {
      let old_value = localStorage.getItem('phcomment_widget_minimized' );
      let is_toggled = this.$store.state.ui.toolbar.minimize;
       if( '' == old_value ) {
        localStorage.setItem('phcomment_widget_minimized', ! is_toggled );
      } 
      let old_boolean_value = ( 'true' == old_value ) ? true : false;
      if( old_boolean_value == is_toggled ) {
        localStorage.setItem('phcomment_widget_minimized', ! is_toggled );
      } else {
        localStorage.setItem('phcomment_widget_minimized', is_toggled );
      }
      this.$store.commit("ui/TOGGLE_TOOLBAR_MINIMIZE");
    }
  }
});
</script>