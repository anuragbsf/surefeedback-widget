<template>
  <DialogTemplate v-on="$listeners">
    <form class="ph-m-0" @submit.prevent="submit">
      <div
        class="ph-text-3xl ph-mb-6 ph-leading-tight ph-tracking-tight"
        v-html="approvalText"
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
          class="ph-text-xs ph-mr-auto"
          data-cy="approve-project"
          v-if="!websiteApproved && dialog.type === 'approve'"
          v-model="shouldApproveWebsite"
          >{{ __("Approve the entire website?", "project-huddle") }}</Toggle
        >
        <!-- <ph-button @click.native="$emit('close')" :text="true">{{ __('Cancel', 'project-huddle') }}</ph-button> -->
        <ph-button
          type="submit"
          data-cy="submit"
          :class="
            dialog.type === 'unapprove' ? 'ph-bg-red-500' : 'ph-bg-green-500'
          "
          >{{
            dialog.type === "unapprove"
              ? __("Unapprove", "project-huddle")
              : __("Approve", "project-huddle")
          }}</ph-button
        >
      </div>
    </form>
  </DialogTemplate>
</template>

<script>
import DialogTemplate from "@app/components/websites/dialog/DialogTemplate";
import Button from "@app/components/ui/shared/Button";
import Toggle from "@app/components/ui/shared/Toggle";
import Page from "@models/Page";
import Website from "@models/Website";
import tags from "@app/utility/tags";

export default {
  components: {
    DialogTemplate,
    Toggle,
    "ph-button": Button,
  },
  data() {
    return {
      open: false,
    };
  },
  computed: {
    website() {
      return Website.query().first();
    },
    websiteApproved() {
      return this?.website?.approved;
    },
    shouldApproveWebsite: {
      get() {
        return this.approvalType == "project" ? true : false;
      },
      set(val) {
        this.approvalType = val ? "project" : this.defaultApprovalType;
      },
    },
    dialog() {
      return this.$store.state.ui.dialog;
    },
    currentItem() {
      return Page.find(this.$store.state.entities.pages.current);
    },
    requireTerms() {
      return PH_Settings?.approval?.require_terms;
    },
    checkboxText() {
      return this.tags(PH_Settings?.approval?.checkbox_text);
    },
    terms() {
      return PH_Settings?.approval?.terms;
    },
    defaultApprovalType() {
      return PH_Settings?.approval?.approval_type;
    },
    approvalType: {
      get() {
        return this.$store.getters["ui/approvalType"](this.website);
      },
      set(val) {
        this.$store.commit("ui/SET_APPROVAL_TYPE", val);
      },
    },
    itemName() {
      return this.approvalType === "project"
        ? ph?.data?.title?.rendered
        : this?.currentItem?.title?.rendered;
    },
    approvalText() {
      if (this.dialog.type === "unapprove") {
        return this.approvalType === "project"
          ? this.__(
              "Are you sure you want to unapprove this website project?",
              "project-huddle"
            )
          : this.__(
              "Are you sure you want to unapprove this page?",
              "project-huddle"
            );
      } else {
        return this.approvalType === "project"
          ? this.__(
              "Are you sure you want to approve this website project?",
              "project-huddle"
            )
          : this.__(
              "Are you sure you want to approve this page?",
              "project-huddle"
            );
      }
    },
  },

  mounted() {
    if (this.$refs.termsText) {
      jQuery(this.$refs.termsText).on("click", (e) => {
        if( !this.terms ) return;
        this.open = !this.open;
        e.preventDefault();
      });
    }
    if (PH_Settings?.approval?.approval_type === "project") {
      this.shouldApproveWebsite = true;
    }
  },

  methods: {
    submit() {
      this.$emit("success", {
        type: this.approvalType,
      });
      this.$emit("close");
    },
    tags(text) {
      return tags(text, {
        item_name: this.__("this page", "project-huddle"),
        project_name: this.__("this website", "project-huddle"),
        user_name: this?.me?.name || "",
        terms: `<a href="#" class="terms-link ph-text-gray-900 ph-underline">${
          PH_Settings?.approval?.link_text || this.__("terms", "project-huddle")
        }<a>`,
      });
    },
  },
};
</script>