<template>
  <Dropdown placement="bottom-right" :open.sync="open" classes="ph-p-6 ph-py-4">
    <template v-slot:trigger>
      <div
        style="color: white; padding-bottom: 5px; padding-top: 3px"
        class="ph-px-3 ph-mx-2 ph-rounded-md ph-cursor-pointer ph-flex ph-items-center"
        :style="{ background: statusColor + ' !important' }"
      >
        {{ statusName }}
        <feather
            type="chevron-down"
            class="ph-ml-2 ph-text-white ph-mt-1"
            :size="12"
          />
      </div>
    </template>

    <DropdownItem
      v-for="takestatus in allstatus"
      :key="takestatus.name"
      @click.native="setStatus(takestatus.value)"
      >{{ takestatus.name }}</DropdownItem
    >
  </Dropdown>
</template>
<script>
let { registerComponent } = ph.components;
import Dropdown from "@app/components/ui/shared/Dropdown";
import DropdownItem from "@app/components/ui/shared/DropdownItem";
import Thread from "@models/MockupThread";
import { EventBus } from "@app/utility/event-bus";

export default registerComponent({
  name: "shared.statusTag",
  props: {
    is_status: String,
    resolved: Boolean,
    thread: Object,
  },

  components: {
    Dropdown,
    DropdownItem,
  },

  data() {
    return {
      open: false,
      status: "active",
      statusColor: null,
      statusName: this.__("Status", "project-huddle"),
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
    this.status = this.thread.is_status || "active";
    var threadStatus = this.status;
    this.statusName = PH_Settings.comment_status_names[threadStatus];
    this.statusColor = PH_Settings.comment_status_colors[threadStatus];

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

  methods: {
    check_access() {
      let ph_auth_user = localStorage.getItem("ph_authorization");
      let ph_auth_user_role = localStorage.getItem("ph_user_role");
      let ph_accessible = parseInt( PH_Settings.comments_status_role_access );
      let all_access = ( "" !== PH_Settings.get_comments_status_access ) ? parseInt(PH_Settings.get_comments_status_access) : false;
      let dashboard_user_role = PH_Settings.current_user_role;
      
      if( ph_accessible || ! all_access) {
        return true;
      }
      
      var accessible = PH_Settings.comments_status_access;

      if ( ph_auth_user == null && ( ph_auth_user_role === null || ph_auth_user_role === undefined ) ) {
        if ( dashboard_user_role !== null && dashboard_user_role !== undefined && Array.isArray( dashboard_user_role ) && dashboard_user_role.length > 0 ) {
          // Normalize each role in the array
          const normalizedRoles = dashboard_user_role.map( role => {
            return /\s/.test(role) ? role.split(" ").join("_").toLowerCase() : role.toLowerCase();
          });

          // Check if any normalized role is included in the accessible array
          if (normalizedRoles.some(role => accessible.includes(role))) {
            return true;
          }
          return false;
        }
      } else if( ph_auth_user !== null) {

        if (/\s/.test(ph_auth_user_role)) {
          ph_auth_user_role = ph_auth_user_role
            .split(" ")
            .join("_")
            .toLowerCase();
          if (ph_auth_user_role === "project_administrator") {
            ph_auth_user_role = "project_admin";
          }
        } else {
          ph_auth_user_role = ph_auth_user_role.toLowerCase();
        }
        if (accessible.includes(ph_auth_user_role)) {
          return true;
        }
        return false;
      }
      return false;
    },

    not_allowed() {
      this.$notification({
        text: this.__(
          "You don't have permission to change the comment status.",
          "project-huddle"
        ),
        actionType: "error",
        duration: 2000,
      });

      
    },

    setStatus(val) {
      if (this.check_access()) {
        this.statusName = PH_Settings.comment_status_names[val];
        this.statusColor = PH_Settings.comment_status_colors[val];

        if (val == "resolved") {
          this.saveStatus(val, true);
          this.open = false;
        } else {
          let resolveVal = this.thread.resolved;
          resolveVal == true ? (resolveVal = false) : resolveVal;
          this.saveStatus(val, resolveVal);
          this.open = false;
        }
      } else {
        this.not_allowed();
        this.open = false;
      }
    },

    async saveStatus(val, ResolveValue) {
      // prevent loop
      if (this.fetching) {
        return;
      }

      let is_status = val;

      this.fetching = true;
      EventBus.$emit("status", val);

      EventBus.$emit("mockupThreadId", this.thread.id);
      EventBus.$emit("mockupThreadStatus", val);

      // cache old and update.
      let old = this.thread.is_status;
      this.thread.$update({ is_status: val });

      try {
        await this.$store.dispatch("entities/mockup-threads/patch", {
          post: this.thread,
          data: {
            is_status: val,
            resolved: ResolveValue,
          },
           params: {
            _embed: true,
            _expand: {
              all: "all"
            }
          }
        });
        this.$notification({
          text: this.__(
            `Changed comment status as ${this.statusName}`,
            "project-huddle"
          ),
          actionType: "success",
          duration: 2000,
        });
      } catch (err) {
        err === "register" &&
          ph.store.commit("ui/SET_DIALOG", {
            name: "register",
            success: () => {
              return this.save(is_status);
            },
          });
        this.thread.$update({ is_status: old });
      } finally {
        this.$nextTick(() => {
          this.fetching = false;
        });
      }
    },
  },
});
</script>
