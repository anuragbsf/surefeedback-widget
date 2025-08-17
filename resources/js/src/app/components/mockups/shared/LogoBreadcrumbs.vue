<template>
  <div>
    <div class="ph-flex ph-items-center">
      <Logo
        class="ph-hidden xl:ph-block ph-pr-6 ph-mr-6 ph-border-r ph-border-gray-700"
        style="max-height: 32px; max-width: none; width: auto;"
      />
      <Breadcrumbs class="ph-text-gray-300" />
    </div>
  </div>
</template>

<script>
import Logo from "@ui/Logo";
import Breadcrumbs from "@app/components/mockups/shared/BreadCrumbs";

export default {
  components: {
    Logo,
    Breadcrumbs
  }
};
</script>