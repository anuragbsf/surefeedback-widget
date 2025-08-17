<template>
  <Dropdown class="ph-select-none" :placement="placement" :open.sync="open">
    <template v-slot:trigger>
      <div class="ph-flex ph-justify-center ph-items-center">
        <template v-if="memberName">
          <Tooltip :position="tooltipPosition" :delay="true">
            <template #reference>
              <div class="ph-flex ph-items-center">
                <Avatar :user="filteredUser" class="ph-w-6 ph-h-6" />
              </div>
            </template>
            {{ sprintf(__("Assigned to %s", 'project-huddle'), memberName )}}
          </Tooltip>
        </template>

        <template v-else-if="filter === 'unassigned'">
          <Tooltip :position="tooltipPosition" :delay="true">
            <template #reference>
              <div
                class="ph-rounded-full ph-flex ph-justify-center ph-items-center"
              >{{ __('Unassigned', 'project-huddle' ) }}</div>
            </template>
            {{ __('Unassigned Conversations', 'project-huddle' ) }}
          </Tooltip>
        </template>

        <template v-else>
          <Tooltip :position="tooltipPosition" :delay="true">
            <template #reference>
              <div
                class="ph-rounded-full ph-flex ph-justify-center ph-items-center"
              >{{ __('Assigned', 'project-huddle' ) }}</div>
            </template>
            {{ __('Filter by assignee', 'project-huddle' ) }}
          </Tooltip>
        </template>

        <feather type="chevron-down" class="ph-ml-1 ph-text-gray-600" :size="12" />
      </div>
    </template>
    <div
      class="ph-assign__options ph-overflow-auto ph-scrollbar-min"
      style="max-height: 110px; width: 175px;"
    >
      <UserListItem
        @click.native.prevent="filter = null; open = false"
        :current="!filter"
        :removeable="false"
        @remove="filter = null; open = false;"
      >
        <template #avatar>
          <div
            class="ph-flex ph-justify-center ph-items-center ph-bg-gray-100 ph-text-gray-600 ph-h-full ph-w-full"
          >
            <!--prettyhtml-preserve-attribute-wrapping-->
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="feather feather-user">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
        </template>
        {{ __('All', 'project-huddle' ) }}
      </UserListItem>

      <UserListItem
        @click.native="filter = 'unassigned'; open = false;"
        :current="filter === 'unassigned'"
        @remove="filter = null; open = false;"
      >
        <template #avatar>
          <div
            class="ph-flex ph-justify-center ph-items-center ph-bg-orange-200 ph-text-orange-500 ph-h-full ph-w-full"
          >
            <!--prettyhtml-preserve-attribute-wrapping-->
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="feather feather-user">
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </div>
        </template>
        {{ __('Unassigned', 'project-huddle' ) }}
      </UserListItem>

      <UserListItem
        v-for="member in members"
        :key="member.id"
        :member="member"
        :current="filter === member.id"
        @click.native.prevent="filter = member.id; open = false"
        @remove="filter = 0; open = false;"
      />
    </div>
  </Dropdown>
</template>

<script>
import Dropdown from "@app/components/ui/shared/Dropdown";
import Avatar from "@app/components/ui/shared/UserAvatar";
import AvatarAdd from "@app/components/ui/shared/parts/AvatarAdd";
import UserListItem from "@app/components/ui/shared/parts/UserListItem";
import Tooltip from "@app/components/ui/shared/Tooltip";
import User from "@models/User";

import { sync, get } from "vuex-pathify";

let { registerComponent } = ph.components;
export default registerComponent({
  name: "panel.thread.threadAssignedFilter",
  props: {
    tooltipPosition: String,
    placement: {
      type: String,
      default: "bottom-left"
    }
  },
  components: {
    Dropdown,
    Avatar,
    AvatarAdd,
    UserListItem,
    Tooltip
  },

  data() {
    return {
      open: false
    };
  },

  computed: {
    filter: sync("entities/mockup-threads/filters@assigned"),
    imageFilter: sync("entities/mockup-threads/filters@images.current"),
    assignedUsers: get("entities/users/assignedUsers"),
    allUsers() {
      return User.all();
    },
    users() {
      return this.filter === "all" ? this.allUsers : this.assignedUsers;
    },
    // return all users and make sure you show up on top
    members() {
      return _.sortBy(this.users, user => {
        return user.id === this.me.id ? 0 : 1;
      });
    },
    // selected user
    filteredUser() {
      return _.find(this.allUsers, member => {
        return member.id == this.filter;
      });
    },
    // dynamic member name
    memberName() {
      if (!this.filteredUser) {
        return;
      }

      if (this.me.id === this.filteredUser.id) {
        return this.__("Me", "project-huddle");
      }

      return this.filteredUser.name;
    }
  }
});
</script>