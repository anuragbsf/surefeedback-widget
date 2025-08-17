<template>
  <div v-if="project.project_approval">
    <Tooltip v-if="approved">
      <template #reference>
        <ApproveButton
          @click.native="approve"
          :approved="approved"
          :loading="loading"
        >{{ __('Approved', 'project-huddle') }}</ApproveButton>
      </template>
      {{ approvalText(currentImage) }}
    </Tooltip>

    <ApproveButton
      v-else
      @click.native="approve"
      :approved="approved"
      :loading="loading"
    >{{ __('Approve', 'project-huddle') }}</ApproveButton>
  </div>
</template>

<script>
import ApproveButton from "@ui/toolbar/ApproveButton";
import Tooltip from "@app/components/ui/shared/Tooltip";
import Image from "@models/Image";
import Mockup from "@models/Mockup";
import time from "@app/mixins/time.js";
import approvalText from "@app/components/mockups/mixins/approval-text-method";

export default {
  mixins: [time, approvalText],
  components: {
    ApproveButton,
    Tooltip
  },
  data() {
    return {
      loading: false
    };
  },

  computed: {
    approved() {
      return this?.currentImage?.approved;
    }
  },

  methods: {
    register() {
      ph.store.commit("ui/SET_DIALOG", {
        name: "register",
        success: () => {
          return this.approve();
        }
      });
    },

    alreadyApproved: _.debounce(
      function() {
        this.$notification({
          text: this.__("This has already been approved.", "project-huddle"),
          type: "warning"
        });
      },
      5000,
      { leading: true }
    ),

    approve() {
      if (this.approved && !this.project.project_unapproval) {
        this.alreadyApproved();
        return;
      }
      if (!this.me || !this.me.id) {
        this.register();
        return;
      }

      this.$store.commit("ui/SET_DIALOG", {
        name: "approval",
        data: {
          approved: this.approved,
          type: "image"
        },
        success: (model, { project }) => {
          this.loading = true;
          return project ? this.approveProject() : this.approveImage();
        }
      });
    },

    approveImage() {
      Image.dispatch("toggleApproval", this.currentImage)
        .then(([data]) => {
          this.$notification({
            text: data.approved
              ? this.__("Approved.", "project-huddle")
              : this.__("Unapproved.", "project-huddle"),
            type: data.approved ? "success" : "",
            duration: 5000
          });
        })
        .finally(() => {
          this.loading = false;
        });
    },

    approveProject() {
      Mockup.dispatch("toggleApproval", this.approved)
        .then(approved => {
          this.$notification({
            text: approved
              ? this.__("Approved.", "project-huddle")
              : this.__("Unapproved.", "project-huddle"),
            type: approved ? "success" : "",
            duration: 5000
          });
        })
        .finally(() => {
          this.loading = false;
        });
    }
  }
};
</script>