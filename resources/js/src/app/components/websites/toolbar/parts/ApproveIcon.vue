<template>
  <Icon>
    <div
      class="ph-rounded-full ph-w-8 ph-h-8 ph-mb-1 ph-flex ph-transition-bg ph-items-center ph-justify-center ph-transition-color ph-flex ph-justify-center ph-cursor-pointer"
      @click="approve"
      ref="icon"
      @mouseenter.native="hovered = true"
      @mouseleave.native="hovered = false"
      :class="
        approved
          ? 'ph-text-white ph-bg-green-600 hover:ph-bg-red-600'
          : 'ph-text-green-500'
      "
    >
      <template v-if="approved">
        <svg
          v-if="hovered"
          xmlns="http://www.w3.org/2000/svg"
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="feather feather-thumbs-down"
        >
          <path
            d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"
          />
        </svg>
        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="feather feather-check"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </template>
      <svg
        v-else
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="feather feather-thumbs-up"
      >
        <path
          d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"
        />
      </svg>
    </div>
  </Icon>
</template>
<script>
import Page from "@models/Page";
import currentPage from "@app/components/websites/mixins/currentPage";
import Icon from "../templates/Icon";
import { getAccessToken } from "@app/store/ajax/ph-fetch-jwt";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "toolbar.approveIcon",
  mixins: [currentPage],
  components: {
    Icon
  },
  data() {
    return {
      hovered: false
    };
  },
  computed: {
    approved: {
      get() {
        return this?.currentPage?.approved === "approved";
      },
      set(val) {
        this.currentPage.$update({
          approved: val
        });
      }
    }
  },
  methods: {
    approve() {
      if (!this.me || !this.me.id) {
        ph.store.commit("ui/SET_DIALOG", {
          name: "register",
          success: async () => {
            await getAccessToken();
            return this.approve();
          }
        });
        return;
      }
      let type = this.approved ? "unapprove" : "approve";
      this.$store.commit("ui/SET_DIALOG", {
        name: "approval",
        type,
        success: approveType => {
          Page.dispatch("toggleApproval", this.currentPage).then(() => {
            if (type === "unapprove") {
              this.$notification({
                text: this.__("Unapproved.", "project-huddle"),
                type: "danger",
                duration: 5000
              });
            } else {
              this.$notification({
                text: this.__("Approved.", "project-huddle"),
                type: "success",
                duration: 5000
              });
            }
          });
        }
      });
    },
    reject() {
      this.$store.commit("ui/SET_DIALOG", {
        name: "approval",
        type: "reject",
        success: () => {
          console.log("reject");
        }
      });
    }
  }
});
</script>