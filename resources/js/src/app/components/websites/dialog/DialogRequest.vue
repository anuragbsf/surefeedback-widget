<template>
  <DialogTemplate v-on="$listeners" class="ph-bg-white ph-w-[420px]">
    <div class="ph-request-changes">
      <div class="ph-flex ph-items-center ph-justify-between ph-mb-6">
        <h2 class="ph-text-2xl ph-font-semibold ph-text-gray-800">
          {{ $t("Request Changes") }}
        </h2>
      </div>

      <!-- Comment Section -->
      <div class="ph-mb-6">
        <div class="ph-flex ph-items-center ph-justify-between ph-mb-2">
          <label class="ph-block ph-text-sm ph-font-medium ph-text-gray-700">
            {{ $t("Add Comment") }}
            <span class="ph-text-gray-500 ph-text-xs"
              >({{ $t("Optional") }})</span
            >
          </label>
          <div class="ph-flex ph-items-center ph-text-xs ph-text-gray-500">
            <span>{{ commentsLength }}</span>
            <span class="ph-mx-1">/</span>
            <span>500</span>
          </div>
        </div>
        <div class="ph-relative">
          <textarea
            v-model.trim="comments"
            class="
              ph-w-full
              ph-h-24
              ph-border
              ph-border-gray-300
              ph-rounded-md
              ph-px-3
              ph-py-2
              ph-text-sm
              ph-resize-none
              focus:ph-outline-none focus:ph-ring-2 focus:ph-ring-blue-500
            "
            :placeholder="$t('Add details about the requested changes...')"
            maxlength="500"
          ></textarea>
        </div>
      </div>

      <!-- User Selection -->
      <div class="ph-flex ph-justify-end ph-mb-6">
        <Members
          :members="members"
          :selected="selectedMembers"
          @selected="toggleMember"
          @remove="removeMember"
          @deSelectAll="deselectAllMembers"
          @selectAll="selectAllMembers"
        />
      </div>
      <div class="ph-mb-4">
        <p class="ph-text-xs ph-text-gray-500">
          {{ lastRequestText.toLocaleString() }}
        </p>
      </div>

      <!-- Action Button -->
      <div class="ph-flex ph-justify-center ph-mt-6">
        <button
          type="button"
          class="
            ph-w-full
            ph-rounded-md
            ph-transition-bg
            ph-transition-color
            ph-py-4
            ph-px-4
            ph-flex
            ph-items-center
            ph-justify-center
            ph-text-sm
            ph-uppercase
            ph-font-bold
            ph-tracking-wider
          "
          :class="
            canSend
              ? 'ph-bg-green-500 hover:ph-bg-green-600 ph-text-white'
              : 'ph-bg-green-300 ph-text-white ph-cursor-not-allowed'
          "
          @click="handleSendEmail"
          :disabled="loading || !canSend"
        >
          <template v-if="loading">
            <svg
              class="ph-animate-spin ph-h-4 ph-w-4 ph-mr-2 ph-text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                class="ph-opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
              ></circle>
              <path
                class="ph-opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            {{ $t("Sending...") }}
          </template>
          <template v-else>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="ph-mr-2"
            >
              <path
                d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
              ></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            {{ $t("REQUEST CHANGES") }}
          </template>
        </button>
      </div>
    </div>
  </DialogTemplate>
</template>

<script>
import DialogTemplate from "@app/components/websites/dialog/DialogTemplate";
import Members from "@app/components/ui/shared/Members";
import { get, sync } from "vuex-pathify";

// Helper function for UTC -> Local conversion
function utcToLocal(dateTime) {
  if (!dateTime) return "";
  let iso = dateTime.includes("T") ? dateTime : dateTime.replace(" ", "T");
  if (!iso.endsWith("Z")) iso += "Z"; // Ensure UTC
  const date = new Date(iso);
  if (String(date) === "Invalid Date") return dateTime;
 const month = date.toLocaleString('default', { month: 'long' });
  return `${date.toLocaleString('default', { month: 'long', day: 'numeric' })}, ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;

}

export default {
  name: "DialogRequestChanges",
  components: {
    DialogTemplate,
    Members,
  },
  props: {
    users: {
      type: Array,
      default: () => [],
    },
    comment: Object,
    thread: Object,
  },
  data() {
    return {
      loading: false,
      comments: "",
      errors: {},
      selectedMembers: [],
      lastRequestTime: null, // Store the last request time
    };
  },
  computed: {
    commentsLength() {
      return this.comments.length;
    },
    members() {
      return this.$store.getters["entities/users/all"]() || [];
    },
    website() {
      if (this.$store.getters["entities/websites/query"]) {
        return this.$store.getters["entities/websites/query"]().first();
      }
      return null;
    },
    authUser() {
      return this.$store.getters["auth/user"];
    },
    canSend() {
      return this.selectedMembers.length > 0;
    },
    lastRequestText() {
      return this.lastRequestTime
        ? this.$t("Last request sent on: ") + utcToLocal(this.lastRequestTime)
        : this.$t("No previous requests");
    },
    currentUser: get("entities/users/me"),

    getUserName() {
      if (!this.currentUser) {
        console.log("No currentUser found.");
        return "";
      }
      const { first_name, name, email } = this.currentUser;
      if (first_name?.trim()) {
        return first_name;
      }
      if (name?.trim()) {
        return name;
      }
      return email || "";
    },

  },
  mounted() {
    // Initialize with thread members if available
    if (this.thread && this.thread.members) {
      this.selectedMembers = this.$store.getters["entities/users/query"]()
        .whereIdIn(this.thread.members)
        .get();
    }
    this.getLastRequestTime();
  },
  methods: {
    closemodal() {
      this.$emit("close");
    },
    toggleMember(id) {
      if (this.selectedMembers.some((member) => member.id === id)) {
        this.removeMember(id);
      } else {
        this.addMember(id);
      }
    },
    addMember(id) {
      const member = this.members.find((m) => m.id === id);
      if (member && !this.selectedMembers.some((m) => m.id === id)) {
        this.selectedMembers = [...this.selectedMembers, member];
      }
    },
    removeMember(id) {
      this.selectedMembers = this.selectedMembers.filter(
        (member) => member.id !== id
      );
    },
    selectAllMembers(_, members) {
      this.selectedMembers = members.slice();
    },
    deselectAllMembers() {
      this.selectedMembers = [];
    },
    formatDateTime(dateTime) {
      return utcToLocal(dateTime);
    },
    $t(key) {
      // Fallback if project-huddle translation not available
      if (typeof this.__ === "function") return this.__(key, "project-huddle");
      return key;
    },
    async handleSendEmail() {
      if (this.loading || !this.canSend) return;
      this.loading = true;
      let allSuccess = true;
      let firstError = null;
      let successCount = 0;
      let failCount = 0;

      // Gather static params once (these do NOT change between members)
      const staticParams = {
        comments: this.comments,
        project_id: this.website?.id || "",
        project_approved: this.website?.project_approval || "",
        project_link: this.website?.link || "",
        project_model_type: this.website?.post_type || "",
      };

      try {
        for (const member of this.selectedMembers) {
          // Only assignee_email and assignee_id change per member
          const memberParams = {
            ...staticParams,
            assignee_email: member.email || "",
            requested_by: this.getUserName || "",
            assignee_id: member.id,
          };
          console.log("Sending request for member:", memberParams);

          const queryString = Object.keys(memberParams)
            .filter((key) => memberParams[key] !== undefined)
            .map((key) => {
              const value = memberParams[key] === null ? "" : memberParams[key];
              return `${encodeURIComponent(key)}=${encodeURIComponent(value)}`;
            })
            .join("&");

          try {
            const response = await this.$http.post(
              `/request-changes?${queryString}`
            );
            if (
              response &&
              ((response.data && response.data.success) || response.success)
            ) {
              successCount++;
            } else {
              allSuccess = false;
              failCount++;
              if (!firstError)
                firstError = (response && response.data) || response;
            }
          } catch (error) {
            allSuccess = false;
            failCount++;
            if (!firstError) firstError = error?.response?.data || error;
          }
        }

        if (successCount > 0) {
          this.$notification({
            text: this.$t("Request(s) sent successfully."),
            duration: 5000,
          });
        }
        if (failCount > 0) {
          this.$notification({
            text: this.$t("Failed to send some requests."),
            duration: 5000,
          });
        }

        // Always close modal after request submission
        this.resetForm();
        this.closemodal();
      } catch (error) {
        this.$notification({
          text: this.$t("Failed to send requests."),
          duration: 5000,
        });
        // Close modal even on general error
        this.resetForm();
        this.closemodal();
      } finally {
        this.loading = false;
      }
    },
    async getLastRequestTime() {
      // Simulate an API call to get the last request time
      try {
        const params = {
          project_id: this.website?.id || "",
          project_model_type: this.website?.post_type || "",
        };
        const queryString = Object.entries(params)
          .map(
            ([key, value]) =>
              `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
          )
          .join("&");
        let [data] = await this.$http.post(
          `/request-changes/log?${queryString}`
        );
        this.lastRequestTime = data.last_request_time;
      } catch (error) {
        console.error("Error fetching last request time:", error);
      }
    },
    resetForm() {
      this.comments = "";
      this.selectedMembers = [];
      this.errors = {};
    },
  },
};
</script>

<style scoped>
.ph-request-changes {
  position: relative;
  max-width: 500px;
  margin: 0 auto;
}
</style>
