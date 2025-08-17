<template>
  <div
    class="ph-flex ph-justify-center ph-items-center ph-cursor-pointer"
    @mouseenter="listen"
    @mouseleave="unlisten"
  >
    <slot />
  </div>
</template>

<script>
let { registerComponent } = ph.components;

export default registerComponent({
  name: "toolbar.icon",
  props: {
    tooltip: String,
  },
  methods: {
    showToolTip(e) {
      //
    },
    hideToolTip(e) {
      //
    },
    track(e) {
      //
    },
    listen() {
      ph.parent.body.on("mousemove", this.track);
      ph.parent.body.on("mouseenter", this.showToolTip);
      ph.parent.body.on("mouseleave", this.hideToolTip);
    },

    unlisten() {
      ph.parent.body.off("mousemove", this.track);
      ph.parent.body.off("mouseenter", this.showToolTip);
      ph.parent.body.off("mouseleave", this.hideToolTip);
    },
  },
});
</script>