<template>
  <DialogTemplate v-on="$listeners">
    <div
      class="ph-dialog-message ph-text-3xl ph-mb-6 ph-leading-tight ph-tracking-tight"
    >{{ dialog.title }}</div>
    <div class="ph-mb-8 ph-text-lg ph-text-gray-700" v-html="dialog.message"></div>
    <div
      class="ph-dialog-buttons ph-dialog-buttons ph-flex ph-flex-wrap ph-items-center ph-justify-end"
    >
      <ph-button
        :text="true"
        type="button"
        @click.native="$emit('close')"
      >{{ __('Cancel', 'project-huddle') }}</ph-button>
      <ph-button
        type="submit"
        class="ph-bg-primary"
        @click.native="$emit('success')"
      >{{ __('Ok', 'project-huddle') }}</ph-button>
    </div>
  </DialogTemplate>
</template>

<script>
import Button from "@app/components/ui/shared/Button";
import DialogTemplate from "./DialogTemplate";
export default {
  components: {
    "ph-button": Button,
    DialogTemplate
  },
  computed: {
    dialog() {
      return this.$store.state.ui.dialog;
    }
  }
};
</script>