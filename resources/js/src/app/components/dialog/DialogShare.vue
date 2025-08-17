<template>
  <DialogTemplate v-on="$listeners">
    <div class="ph-space-y-6">
      <div class="ph-space-y-4">
        <div
          class="ph-text-3xl ph-leading-tight ph-tracking-tight"
        >{{ __('Share Project', 'project-huddle') }}</div>
        <div
          class="ph-text-lg ph-text-gray-700"
        >{{ __('Share this link with anyone to give them access.', 'project-huddle') }}</div>
      </div>
      <textarea
        class="ph-bg-gray-200 ph-w-full ph-p-6 ph-text-gray-600 ph-scrollbar-min-darker"
        readonly
        v-html="link"
      ></textarea>
      <div
        class="ph-dialog-buttons ph-dialog-buttons ph-flex ph-flex-wrap ph-items-center ph-justify-end"
      >
        <ph-button
          data-cy="copy-link"
          type="submit"
          class="ph-bg-primary ph-flex ph-items-center"
          @click.native="copy"
        >
          <feather class="ph-mr-2" type="clipboard" size="12" stroke-width="3" />
          {{ __('Copy Link', 'project-huddle') }}
        </ph-button>
      </div>
    </div>
  </DialogTemplate>
</template>

<script>
import DialogTemplate from "./DialogTemplate";
import Button from "@app/components/ui/shared/Button";
import { get } from "vuex-pathify";
import Vue from "vue";
import VueClipboard from "vue-clipboard2";
Vue.use(VueClipboard);

export default {
  components: {
    DialogTemplate,
    "ph-button": Button
  },
  computed: {
    link: get("ui/dialog.data.link")
  },
  methods: {
    copy() {
      this.$copyText(this.link)
        .then(e => {
          this.$notification({
            text: this.__("Copied!", "project-huddle"),
            type: "success"
          });
          this.$emit("success");
        })
        .catch(e => {
          this.$notification({
            text: this.__("Could not copy. :(", "project-huddle"),
            type: "error"
          });
          console.log(e);
        });
    }
  }
};
</script>
