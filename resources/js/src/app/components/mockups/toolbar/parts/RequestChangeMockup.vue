<template>
  <div
    class="ph-request-changes ph-rounded-md ph-shadow-lg ph-bg-white ph-p-4 w-[250px]"
  >
    <div></div>
    <!-- Comment (optional) -->
    <div class="ph-mb-4">
      <label class="ph-block ph-text-sm ph-font-medium ph-text-gray-700 ph-mb-2">
        {{ __("Comment (Optional)", "project-huddle") }}
      </label>
      <textarea
        v-model.trim="comment"
        class="ph-w-full ph-h-24 ph-border ph-border-gray-300 ph-rounded-md ph-px-3 ph-py-2 ph-text-sm ph-resize-none focus:ph-outline-none focus:ph-ring-2 focus:ph-ring-blue-500"
        :placeholder="__('Add details about the requested changes...', 'project-huddle')"
      ></textarea>
    </div>

    <!-- Members Selection Section -->
    <div class="ph-mb-4">
      <div class="ph-flex ph-justify-end">
        <Members
          :members="members"
          :selected="selectedMembers"
          @selected="toggleMember"
          @remove="removeMember"
          @deSelectAll="deselectAllMembers"
          @selectAll="selectAllMembers"
        />
      </div>
    </div>

    <!-- Last Request Text -->
    <div class="ph-mb-4">
      <p class="ph-text-xs ph-text-gray-500">{{ lastRequestText }}</p>
    </div>

    <!-- Action Buttons -->
    <div class="ph-flex ph-justify-center ph-mt-6">
      <button
        class="ph-select-none ph-rounded ph-transition-bg ph-transition-color ph-p-4 ph-leading-none ph-cursor-pointer ph-flex ph-items-center ph-justify-center ph-text-xs ph-uppercase ph-font-bold ph-leading-none ph-tracking-widest ph-bg-green-600 ph-text-white ph-w-full"
        :class="buttonClasses"
        @click="handleSendEmail"
        :disabled="loading || !canSend"
      >
        <div class="ph-flex ph-items-center ph-justify-center w-full">
          <feather
            :type="loading ? 'loader' : 'mail'"
            size="14"
            class="ph-mr-1"
            :class="{ 'ph-animate-spin': loading }"
          />
          {{ loading
            ? __("Sending...", "project-huddle")
            : __("Send Request", "project-huddle")
          }}
        </div>
      </button>
    </div>
  </div>
</template>

<script>
import Dropdown from "@app/components/ui/shared/Dropdown";
import UserListItem from "@app/components/ui/shared/parts/UserListItem";
import Members from "@app/components/ui/shared/Members";
import { get, sync } from "vuex-pathify";

const { registerComponent } = ph.components;

function utcToLocal(dateTime) {
  if (!dateTime) return "";
  let iso = dateTime.includes("T") ? dateTime : dateTime.replace(" ", "T");
  if (!iso.endsWith("Z")) iso += "Z";
  const date = new Date(iso);
  console.log("date:", date);
  if (String(date) === "Invalid Date") return dateTime;
  return `${date.toLocaleString('default', { month: 'long', day: 'numeric' })}, ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
  console.error(" date format:", dateTime);
}

export default registerComponent({
  name: "mockup.requestChanges",
  components: { Dropdown, UserListItem, Members },
  props: {
    thread: Object,
    project: { type: Object },
    users: { type: Array, default: () => [] },
    tooltipPosition: { type: String, default: "top" },
  },
  data() {
    return {
      comment: "",
      loading: false,
      selectedMembers: [],
      placement: this.tooltipPosition,
      lastRequestTime: null,
    };
  },
  computed: {
    members() {
      return this.$store.getters["entities/users/all"]() || [];
    },
    canSend() {
      return this.selectedMembers.length > 0;
    },
    buttonClasses() {
      return this.loading || !this.canSend
        ? "ph-bg-green-400 ph-cursor-not-allowed"
        : "ph-bg-green-600 hover:ph-bg-green-700";
    },
    lastRequestText() {
      return this.lastRequestTime
        ? this.__("Last request sent on: ", "project-huddle") + utcToLocal(this.lastRequestTime)
        : this.__("No previous requests", "project-huddle");
    },
    currentUser: get("entities/users/me"),
    getUserName() {
      if (!this.currentUser) {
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
    toggleMember(id) {
      const index = this.selectedMembers.findIndex(member => member.id === id);
      index === -1 ? this.addMember(id) : this.removeMember(id);
    },
    addMember(id) {
      const member = this.members.find(m => m.id === id);
      if (member && !this.selectedMembers.some(m => m.id === id)) {
        this.selectedMembers.push(member);
      }
    },
    removeMember(id) {
      this.selectedMembers = this.selectedMembers.filter(m => m.id !== id);
    },
    selectAllMembers(e, members) {
      this.selectedMembers = [...members];
    },
    deselectAllMembers() {
      this.selectedMembers = [];
    },
    async handleSendEmail() {
      if (!this.canSend) {
        this.showValidationError();
        return;
      }
      this.loading = true;
      this.$store.set("entities/mockups/loading", true);

      try {
        const results = await Promise.all(
          this.selectedMembers.map(member => this.sendEmailRequest(member))
        );
        const failed = results.find(res => !res.success);
        if (!failed) {
          this.handleSuccess();
        } else {
          this.handleError(failed);
        }
      } catch (error) {
        this.handleError(error);
      } finally {
        this.loading = false;
        this.$store.set("entities/mockups/loading", false);
      }
    },
    showValidationError() {
      if (!this.selectedMembers.length) {
        this.$notification({
          text: this.__("Please select at least one member to assign.", "project-huddle"),
          duration: 5000,
          type: "warning",
        });
      }
    },
    async sendEmailRequest(member) {
      try {
        const params = {
          assignee_email: member.email || "",
          assignee_id: member.id || "",
          comments: this.comment,
          project_approved: this.project.approved,
          project_model_type: this.project.model_type,
          requested_by: this.getUserName || "",
          project_link: this.project.link,
          project_id: this.project.id,

        };
        const queryString = Object.entries(params)
          .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
          .join("&");
        const { data } = await this.$http.post(`/request-changes?${queryString}`);
        return { success: true, data };
      } catch (error) {
        return {
          success: false,
          data: error?.response?.data || { message: error.message },
        };
      }
    },
    async getLastRequestTime() {
      try {
        const params = {
          project_id: this.project.id,
          project_model_type: this.project.model_type,
          
        };
        const queryString = Object.entries(params)
          .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
          .join("&");
        const [data] = await this.$http.post(`/request-changes/log?${queryString}`);
        this.lastRequestTime = data.last_request_time;
      } catch (error) {
        console.error("Error fetching last request time:", error);
      }
    },
    handleSuccess() {
      this.$emit("submit-request", {
        comment: this.comment,
        notifyMembers: this.selectedMembers,
      });
      this.lastRequestTime = new Date().toISOString();
      this.$notification({
        text: this.__("Sent successfully!", "project-huddle"),
        duration: 5000,
        type: "success",
      });
      this.resetForm();
    },
    handleError(response) {
      this.$notification({
        text: response?.data?.message || this.__("There was an issue sending the email.", "project-huddle"),
        duration: 5000,
        type: "error",
      });
    },
    resetForm() {
      this.comment = "";
      this.selectedMembers = [];
    },
  },
});
</script>

<style>
.ph-request-changes.ph-rounded-md.ph-shadow-lg.ph-bg-white.ph-p-4.w-\[250px\] {
  width: 250px;
}
</style>