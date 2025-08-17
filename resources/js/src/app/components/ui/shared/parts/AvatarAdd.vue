<template>
  <div
    class="ph-rounded-full ph-border-dashed ph-border ph-border-gray-500 ph-flex ph-justify-center ph-items-center"
    :style="{width: size + 'px', height: size + 'px'}"
  >
    <i class="icon-plus">
      <!--prettyhtml-ignore-->
      <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-plus">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
        </svg>
    </i>
  </div>
</template>

<script>
export default {
  props: {
    size: {
      type: Number,
      default: 18
    }
  }
};
</script>