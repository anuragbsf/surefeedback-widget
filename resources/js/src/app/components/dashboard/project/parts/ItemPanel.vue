<template>
  <Panel :show="show" class="ph-max-w-xl ph-z-50" style="z-index: 99999999;">Test</Panel>
</template>

<script>
import Panel from "@app/components/ui/shared/Panel";

export default {
  components: {
    Panel
  },
  computed: {
    show() {
      return this?.$route?.params?.itemId;
    }
  }
};
</script>