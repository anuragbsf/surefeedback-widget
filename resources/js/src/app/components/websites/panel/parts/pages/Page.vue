<template>
  <div
    class="ph-group ph-border-l-4"
    :class="approved ? 'ph-border-green-500' : 'ph-border-transparent'"
  >
    <div class="ph-p-12 ph-border-b ph-border-gray-200 ph-relative group">
      <PageControls
        v-if="!isEditing"
        @edit="toggleEdit"
        @trash="confirmTrash"
        class="ph-absolute ph-top-0 ph-right-0"
      />

      <Tooltip
        v-if="approved"
        class="ph-px-2 ph-py-1 ph-leading-tight ph-inline-flex ph-items-center ph-bg-green-200 ph-rounded ph-text-sm ph-font-bold ph-text-green-700 ph-mb-3"
      >
        <template #reference>
          <svg class="ph-mr-1" xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          {{ __('Approved', 'project-huddle') }}
        </template>
        {{ approvalText }}
      </Tooltip>

      <!-- Edit Mode -->
      <div v-if="isEditing" class="ph-comment-item__edit ph-mb-6">
        <input
          class="ph-mb-3 ph-bg-gray-200 ph-appearance-none ph-border-2 ph-border-gray-200 ph-rounded ph-w-full ph-py-2 ph-px-4 ph-text-gray-700 ph-leading-tight focus:ph-outline-none focus:ph-bg-white focus:ph-border-primary"
          type="text"
          v-model="editableTitle"
        />
        <input
          class="ph-mb-3 ph-bg-gray-200 ph-appearance-none ph-border-2 ph-border-gray-200 ph-rounded ph-w-full ph-py-2 ph-px-4 ph-text-gray-700 ph-leading-tight focus:ph-outline-none focus:ph-bg-white focus:ph-border-primary"
          type="text"
          v-model="editableUrl"
        />

        <ph-button
          class="ph-button ph-bg-primary ph-text-white"
          size="small"
          @click.native.prevent="saveChanges"
        >{{ __('Save', 'project-huddle') }}</ph-button>
        <ph-button
          class="ph-button ph-bg-transparent ph-text-gray-600"
          size="small"
          :text="true"
          @click.native.prevent="cancelEdit"
        >{{ __('Cancel', 'project-huddle') }}</ph-button>
      </div>

      <!-- View Mode -->
      <template v-else>
        <a
          :href="page.link"
          class="ph-font-bold ph-truncate ph-mb-1 ph-block"
        >{{ pageTitle }}</a>
        <a
          :href="page.link"
          class="ph-text-gray-700 ph-mb-2 ph-truncate ph-block"
        >{{ page.page_url }}</a>
      </template>

      <div class="ph-flex ph-items-center ph-justify-between">
        <!-- Comments Status Bar -->
        <div class="ph-w-48 ph-flex ph-items-center">
          <div
            class="ph-h-5 ph-px-2 ph-util-comment-icon ph-text-white ph-flex ph-items-center ph-justify-center ph-rounded ph-mr-3 ph-text-xs ph-font-bold"
            :class="commentColor"
          >{{ total }}</div>

          <Tooltip class="ph-w-full ph-flex-1">
            <template #reference>
              <div
                class="bar ph-bg-gray-200 ph-rounded-full ph-relative ph-overflow-hidden"
                style="height: 4px"
              >
                <div
                  class="ph-absolute ph-h-full ph-top-0 ph-left-0"
                  :class="commentColor"
                  :style="{width: percentage + '%'}"
                ></div>
              </div>
            </template>
            {{ sprintf(__('%1d of %2d resolved', 'project-huddle'), resolved, total) }}
          </Tooltip>
        </div>

        <!-- View Page Button -->
        <a
          :href="page.link"
          class="ph-opacity-0 group-hover:ph-opacity-100 ph-transition-opacity ph-transition-250 ph-px-2 ph-py-1 ph-leading-tight ph-inline-flex ph-items-center ph-rounded"
          :class="approved ? 'ph-text-green-700 ph-bg-green-200' : 'ph-text-primary ph-bg-primary-100'"
        >
          <span class="ph-text-sm ph-font-medium ph-whitespace-no-wrap ph-items-center">
            {{ __('View Page', 'project-huddle') }}
            <i class="ph-inline-block ph-ml-1 ph-align-baseline">
              <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-arrow-right">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </i>
          </span>
        </a>
      </div>
    </div>
  </div>
</template>

<script>
import Tooltip from "@app/components/ui/shared/Tooltip";
import Button from "@app/components/ui/shared/Button";
import PageControls from "./parts/PageEditControls";
import Page from "@models/Page";
import Website from "@models/Website";
import time from "@app/mixins/time";
import websiteApprovalHistory from "@app/components/websites/mixins/websiteApprovalHistory";

const { registerComponent } = ph.components;

export default registerComponent({
  name: "panel.pages.page",
  mixins: [time, websiteApprovalHistory],
  components: {
    Tooltip,
    PageControls,
    "ph-button": Button
  },
  props: {
    page: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      isEditing: false,
      editableTitle: "",
      editableUrl: ""
    };
  },
  computed: {
    pageTitle() {
      return this.page.title && this.page.title.rendered;
    },
    website() {
      return Website.query().first();
    },
    approved() {
      return this.website.approved ? true : this.page.approved;
    },
    approvalText() {
      return this.website.approved
        ? this.websiteApprovalText
        : this.pageApprovalText;
    },
    pageApprovalText() {
      const history = this.page.embedded("approval_history");
      if (!history || !history.length) {
        return false;
      }
      
      const latest = history[0];
      if (!latest?.author_name || !latest?.date) {
        return "";
      }
      
      return this.sprintf(
        this.__("By %1s on %2s", "project-huddle"),
        latest.author_name,
        this.localTime(latest.date)
      );
    },
    resolved() {
      return parseInt(this?.page?.resolve_status?.resolved) || 0;
    },
    total() {
      return parseInt(this?.page?.resolve_status?.total) || 0;
    },
    allResolved() {
      return this.total > 0 && this.resolved === this.total;
    },
    percentage() {
      return this.total > 0 ? (this.resolved / this.total) * 100 : 0;
    },
    commentColor() {
      if (!this.total) {
        return "ph-bg-gray-500";
      }
      return this.allResolved ? "ph-bg-green-500" : "ph-bg-primary";
    }
  },
  watch: {
    page: {
      immediate: true,
      handler(newPage) {
        if (newPage) {
          this.resetEditableFields();
        }
      }
    }
  },
  methods: {
    resetEditableFields() {
      this.editableTitle = this.pageTitle || "";
      this.editableUrl = this.page.page_url || "";
    },
    toggleEdit() {
      this.isEditing = !this.isEditing;
      if (this.isEditing) {
        this.resetEditableFields();
      }
    },
    cancelEdit() {
      this.isEditing = false;
      this.resetEditableFields();
    },
    saveChanges() {
      Page.dispatch("patch", {
        page: this.page,
        data: {
          page_url: this.editableUrl,
          title: this.editableTitle
        }
      }).then(() => {
        // Update local page data
        this.page.$update({
          page_url: this.editableUrl,
          title: { rendered: this.editableTitle }
        });
        
        this.isEditing = false;
        this.$notification({
          text: this.__("Updated.", "project-huddle"),
          type: "success"
        });
      }).catch(error => {
        this.$notification({
          text: this.__("Failed to update page.", "project-huddle"),
          type: "error"
        });
        console.error("Page update failed:", error);
      });
    },
    confirmTrash() {
      this.$store.commit("ui/SET_DIALOG", {
        name: "dialog",
        title: this.__("Are you sure you want to trash this page and its comments?", "project-huddle"),
        message: `<p>${this.__("This will remove the page from your project.", "project-huddle")}</p>`,
        success: this.trashPage
      });
    },
    trashPage() {
      Page.dispatch("trash", { page: this.page })
        .then(() => {
          this.$notification({
            text: this.__("Trashed.", "project-huddle"),
            action: this.__("Undo", "project-huddle"),
            actionType: "danger",
            link: () => {
              Page.dispatch("untrash", { page: this.page });
            },
            duration: 5000
          });
        })
        .catch(error => {
          this.$notification({
            text: this.__("Failed to trash page.", "project-huddle"),
            type: "error"
          });
          console.error("Page trash failed:", error);
        });
    }
  }
});
</script>