<template>
  <div class="ph-flex ph-justify-center ph-cursor-pointer">
    <feather type="activity" style="display: block" size="18" stroke-width="2" />
  </div>
</template>

<script>
let { registerComponent } = ph.components;

export default registerComponent({
  name: "toolbar.activityIcon"
});
</script>