<template>
  <Dropdown data-cy="assign" class="ph-select-none" :placement="placement" :open.sync="open">
    <template v-slot:trigger>
      <div class="ph-flex ph-justify-center ph-items-center ph-text-gray-500">
        <template v-if="assignedUser">
          <Tooltip :position="tooltipPosition">
            <template #reference>
              <Avatar :user="assignedUser" class="ph-w-6 ph-h-6" />
            </template>
            {{ sprintf(__('Assigned to %1s', 'project-huddle'), assignedUser.name )}}
          </Tooltip>
        </template>

        <template v-else>
          <Tooltip :position="tooltipPosition">
            <template #reference>
              <AvatarAdd />
            </template>
            {{ __('Assign Someone', 'project-huddle' ) }}
          </Tooltip>
        </template>

        <feather class="ph-ml-1" type="chevron-down" size="10" stroke-width="2" />
      </div>
    </template>
    <div
      data-cy="assign-options"
      class="ph-assign__options ph-overflow-auto ph-scrollbar-min"
      style="max-height: 110px; width: 175px;"
    >
      <template v-for="member in list">
        <UserListItem
          data-cy="user-item"
          v-if="member.id"
          :key="member.id"
          :member="member"
          :current="assigned === member.id"
          @click.native.prevent="$emit('update:assigned', member.id); open = false"
          @remove="$emit('update:assigned', 0); open = false;"
        />
      </template>
    </div>
  </Dropdown>
</template>

<script>
import Dropdown from "@app/components/ui/shared/Dropdown";
import Avatar from "@app/components/ui/shared/UserAvatar";
import AvatarAdd from "@app/components/ui/shared/parts/AvatarAdd";
import UserListItem from "@app/components/ui/shared/parts/UserListItem";
import Tooltip from "@app/components/ui/shared/Tooltip";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "shared.assign",
  data() {
    return {
      open: false
    };
  },

  props: {
    limit: {
      type: Number,
      default: 5
    },
    assigned: {
      type: Number
    },
    tooltipPosition: {
      type: String,
      default: "bottom"
    },
    placement: {
      type: String,
      default: "bottom-right"
    },
    members: {
      type: Array
    }
  },

  components: {
    Dropdown,
    Avatar,
    AvatarAdd,
    UserListItem,
    Tooltip
  },

  computed: {
    list() {
      return this.members;
    },
    assignedUser() {
      return _.find(this.members, member => {
        return member.id == this.assigned;
      });
    }
  }
});
</script>