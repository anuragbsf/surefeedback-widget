<template>
  <Dropdown placement="bottom-right" :open.sync="open">
    <template #trigger>
      <Tooltip position="bottom" :delay="true">
        <template #reference>
          <div class="ph-flex ph-items-center ph-select-none ph-truncate">
            {{ statusVal }}
            <feather
              type="chevron-down"
              class="ph-ml-2 ph-text-gray-600"
              :size="12"
            />
          </div>
        </template>
        {{ __("Filter by status", "project-huddle") }}
      </Tooltip>
    </template>
    <DropdownItem
      v-for="status in allstatus"
      :key="status.name"
      @click.native="showStatus(status.value, status.name)"
      class="ph-flex ph-items-center ph-p-2 ph-pr-3 ph-whitespace-no-wrap"
      >{{ status.name }}</DropdownItem
    >
  </Dropdown>
</template>

<script>
import Dropdown from "@app/components/ui/shared/Dropdown";
import DropdownItem from "@app/components/ui/shared/DropdownItem";
import Tooltip from "@app/components/ui/shared/Tooltip";
import { sync, get } from "vuex-pathify";
import Thread from "@models/WebsiteThread";
import Vue from "vue";
import fetchFilteredThreads from "@app/components/websites/mixins/fetchFilteredThreads";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "panel.threads.threadPageFilter",
  mixins: [fetchFilteredThreads],

  props: {
    show: Boolean,
  },

  data() {
    return {
      open: false,
      showing: false,
      statusVal: this.__("Status", "project-huddle"),
      allstatus: [
        {
          name: PH_Settings.comment_status_names.active,
          value: "active",
        },
        {
          name: PH_Settings.comment_status_names.resolved,
          value: "resolved",
        },
      ],
    };
  },

  mounted() {
    this.showing = this.show || this.showing;

    var progressObj = [
      {
        name: PH_Settings.comment_status_names.in_progress,
        value: "in_progress",
      },
    ];

    var reviewObj = [
      {
        name: PH_Settings.comment_status_names.in_review,
        value: "in_review",
      },
    ];

    if (PH_Settings.comment_status_names.in_review !== "off") {
      this.allstatus.splice(1, 0, ...reviewObj);
    }

    if (PH_Settings.comment_status_names.in_progress !== "off") {
      this.allstatus.splice(1, 0, ...progressObj);
    }
  },

  components: {
    Dropdown,
    DropdownItem,
    Tooltip,
  },

  methods: {
    showStatus(val, name) {
      this.statusVal = name;
      if ("resolved" == val) {
        var showResolve = !this.showing;
        this.$emit("update:show", showResolve);
        this.$store.set("entities/website-threads/status", val);
        this.open = false;
      } else {
        this.$emit("update:show", showResolve);
        this.$store.set("entities/website-threads/status", val);
        this.open = false;
      }
    },
  },
});
</script>
