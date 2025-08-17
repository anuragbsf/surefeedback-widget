<template>
  <div class="ph-bg-dark-gray-700">
    <div class="ph-mx-auto ph-px-8 ph-p-4 ph-flex ph-justify-between ph-items-center">
      <LogoBreadcrumbs />
    </div>
  </div>
</template>

<script>
import Logo from "@ui/Logo";
import LogoBreadcrumbs from "@app/components/mockups/shared/LogoBreadcrumbs";

export default {
  components: {
    LogoBreadcrumbs
  }
};
</script>