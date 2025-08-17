<template>
  <div class="el-col-12 ph-status">
    <Dropdown placement="bottom-right">
      <div
        class="ph-status-tag"
        :style="{ background: statusColor + ' !important' }"
      >
        {{ statusName }}
        <i class="icon-chevron-down" style="margin-left: 5px">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="feather feather-chevron-down ph-down-icon-middle"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </i>
      </div>

      <DropdownMenu slot="dropdown">
        <DropdownItem
          v-for="takestatus in allstatus"
          :key="takestatus.name"
          @click.native="setStatus(takestatus.value)"
          >{{ takestatus.name }}
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  </div>
</template>
<script>
let { registerComponent } = ph.components;
import { Dropdown, DropdownItem, DropdownMenu } from "element-ui";

export default registerComponent({
  name: "shared.statusTag",
  props: {
    thread: Object,
  },

  components: {
    Dropdown,
    DropdownItem,
    DropdownMenu,
  },

  data() {
    return {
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
      this.$message.error(
        this.__(
          "You don't have permission to change the status.",
          "project-huddle"
        )
      );
    },

    setStatus(val) {
      if (this.check_access()) {
        this.statusName = PH_Settings.comment_status_names[val];
        this.statusColor = PH_Settings.comment_status_colors[val];

        if (val == "resolved") {
          this.$emit("status", val);
          this.$emit("resolveStatus", true);
        } else {
          let resolveVal = this.thread.resolved;
          resolveVal == true ? (resolveVal = false) : resolveVal;
          this.$emit("status", val);
          this.$emit("resolveStatus", resolveVal);
        }

        this.$message.success(
          this.__(
            `Comment status is changed as ${this.statusName}.`,
            "project-huddle"
          )
        );
      } else {
        this.not_allowed();
        this.open = false;
      }
    },
  },
});
</script>

<style scoped>
.ph-status .el-dropdown {
  width: 50%;
}

.ph-status {
  margin-bottom: 15px;
}
.ph-bg-primary {
  background-color: var(--ph-accent-color, #4353ff);
}
.ph-bg-yellow-500 {
  background-color: #ecc94b;
}
.ph-bg-orange-500 {
  background-color: #ed8936;
}
.ph-bg-green-500 {
  background-color: #48bb78;
}

.ph-status .el-dropdown-menu {
  margin-top: 40px !important;
}
.ph-status-tag {
  color: white;
  padding: 7px 5px;
  text-align: center;
  border-radius: 4px;
  cursor: pointer;
  width: 85px;
  font-weight: 500;
  font-size: 12px;
}

.ph-down-icon-middle{
  vertical-align: middle;
}
</style>
