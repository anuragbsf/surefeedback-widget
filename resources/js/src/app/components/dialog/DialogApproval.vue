<template>
  <DialogTemplate v-on="$listeners">
    <form class="ph-m-0" @submit.prevent="submit">
      <div
        class="ph-text-3xl ph-mb-6 ph-leading-tight ph-tracking-tight"
        v-html="approveText"
      ></div>
      <div v-if="requireTerms">
        <div
          class="ph-bg-gray-200 ph-text-gray-700 ph-p-4 ph-rounded ph-font-bold ph-mb-6 ph-flex ph-items-start"
        >
          <input
            type="checkbox"
            class="ph-terms-checkbox ph-mr-2 ph-mt-1"
            data-cy="approval-checkbox"
            required
          />
          <span v-html="checkboxText" ref="termsText"></span>
        </div>
        <div
          v-if="open"
          v-html="terms"
          class="ph-bg-gray-200 ph-p-6 ph-overflow-auto ph-scrollbar-min-darker ph-mb-6 ph-rounded editor-content ph-terms"
          style="max-height: 150px"
        ></div>
      </div>
      <div
        class="ph-dialog-buttons ph-flex ph-flex-wrap ph-items-center ph-justify-end"
      >
        <Toggle
          v-if="!hideToggle"
          class="ph-text-xs ph-mr-auto"
          data-cy="approve-project"
          v-model="approveProject"
          >{{
            sprintf(
              __("%s all images in the project?", "project-huddle"),
              statusText
            ) | capitalize
          }}</Toggle
        >
        <ph-button
          type="submit"
          data-cy="submit"
          :class="data.approved ? 'ph-bg-red-500' : 'ph-bg-green-500'"
          >{{
            data.approved
              ? __("Unapprove", "project-huddle")
              : __("Approve", "project-huddle")
          }}</ph-button
        >
      </div>
    </form>
  </DialogTemplate>
</template>

<script>
import DialogTemplate from "./DialogTemplate";
import Button from "@app/components/ui/shared/Button";
import Toggle from "@app/components/ui/shared/Toggle";
import Page from "@models/Page";
import Website from "@models/Website";
import tags from "@app/utility/tags";
import _get from "lodash.get";

import { get } from "vuex-pathify";

export default {
  filters: {
    capitalize(string) {
      return string.charAt(0).toUpperCase() + string.slice(1);
    },
  },
  components: {
    DialogTemplate,
    Toggle,
    "ph-button": Button,
  },
  data() {
    return {
      approveProject: ph.hooks.applyFilters("approve_project_default", false),
      open: false,
      hideToggle: ph.hooks.applyFilters("show_approve_project_toggle", false),
    };
  },
  props: {
    data: {
      type: Object,
      default() {
        return {};
      },
    },
  },
  computed: {
    dialog: get("ui/dialog"),
    requireTerms() {
      return _get(PH_Settings, "approval.require_terms");
    },
    checkboxText() {
      return this.tags(_get(PH_Settings, "approval.checkbox_text"));
    },
    terms() {
      return this.tags(_get(PH_Settings, "approval.terms"));
    },
    itemName() {
      return this.approveProject
        ? this.__("project", "project-huddle")
        : this.data?.type || this.__("item", "project-huddle");
    },
    statusText() {
      return this.data.approved
        ? this.__("unapprove", "project-huddle")
        : this.__("approve", "project-huddle");
    },
    approveText() {
      return sprintf(
        this.__("Are you sure you want to %1s this %2s?", "project-huddle"),
        this.statusText,
        this.itemName
      );
    },
  },

  mounted() {
    if (this.$refs.termsText) {
      jQuery(this.$refs.termsText).on("click", (e) => {
         if(!this.terms) return;
        this.open = !this.open;
        e.preventDefault();
      });
    }
  },

  methods: {
    submit() {
      this.$emit("success", {
        project: this.approveProject,
      });
      this.$emit("close");
    },
    tags(text) {
      return tags(text, {
        item_name: this.__("this page", "project-huddle"),
        project_name: this.__("this website", "project-huddle"),
        user_name: _get(this, "$store.state.entities.users.me.name") || "",
        terms: `<a href="#" class="terms-link ph-text-gray-900 ph-underline">${
          _get(PH_Settings, "approval.link_text") ||
          this.__("terms", "project-huddle")
        }<span>`,
      });
    },
  },
};
</script>
