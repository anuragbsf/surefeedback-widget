<template>
  <Dropdown class="ph-select-none" :placement="placement" :open.sync="open">
    <template v-slot:trigger>
      <div class="ph-flex ph-justify-center ph-items-center ph-text-gray-500">
        <template v-if="filteredUser">
          <Tooltip :position="tooltipPosition">
            <template #reference>
              <Avatar :user="filteredUser" class="ph-w-6 ph-h-6" />
            </template>
            {{ sprintf(__("%1s's Activity", 'project-huddle'), filteredUser.name )}}
          </Tooltip>
        </template>

        <template v-else>
          <Tooltip :position="tooltipPosition">
            <template #reference>
              <div
                class="ph-rounded-full ph-flex ph-justify-center ph-items-center ph-text-gray-600"
                :style="{width: '18px', height: '18px'}"
              >
                <feather type="user" :size="14" />
              </div>
            </template>
            {{ __('Filter by User', 'project-huddle' ) }}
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
import { get } from "vuex-pathify";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "panel.activity.activityAuthorFilter",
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
    filter: {
      get: get("entities/activity/author"),
      set(val) {
        this.$store.set("entities/activity/author", val);
        this.$store.set("entities/activity/page", 1);
        this.$store.dispatch("entities/activity/fetch");
      }
    },
    members() {
      return this.$store.getters["entities/users/all"]();
    },
    filteredUser() {
      return _.find(this.members, member => {
        return member.id == this.filter;
      });
    }
  }
});
</script>