<template>
  <Dropdown
    class="ph-thread-members ph-group"
    placement="top-right"
    :open.sync="open"
    data-cy="members"
  >
    <template v-slot:trigger>
      <div class="ph-flex ph-items-center">
        <span
          class="ph-change-subscribed ph-text-xs ph-text-gray-600 ph-opacity-0 group-hover:ph-opacity-100 ph-transition-opacity ph-transition-250"
          @click.prevent="opened = !opened"
        >
          <template v-if="Object.keys(selected).length">{{
            membersLabel
          }}</template>
          <template v-else>{{
            __("Subscribe Someone", "project-huddle")
          }}</template>
        </span>

        <div
          v-if="Object.keys(selected).length"
          class="ph-flex ph-items-center ph-cursor-pointer ph-mx-2 ph-mr-3"
        >
          <Tooltip
            class="ph-member-avatar ph--mr-3"
            position="top"
            v-for="member in limitedMembers"
            :key="member.id"
            data-cy="member-avatar"
          >
            <template #reference>
              <Avatar
                :user="member"
                class="ph-border-2 ph-border-white ph-w-7 ph-h-7"
              />
            </template>
            {{ member.name }}
          </Tooltip>

          <Tooltip v-if="overflowCount" placement="top" class="ph--mr-3">
            <template #reference>
              <div
                class="ph-member-overflow ph-avatar ph-rounded-full ph-overflow-hidden ph-border-white ph-border-2 ph-w-7 ph-h-7"
              >
                <div
                  class="ph-avatar-stack__overflow--count ph-w-full ph-h-full ph-border-white ph-flex ph-font-bold ph-text-xs ph-bg-gray-200 ph-items-center ph-justify-center ph-text-gray-700"
                >
                  +{{ overflowCount }}
                </div>
              </div>
            </template>
            {{ overflowText }}
          </Tooltip>
        </div>

        <Tooltip position="top" class="ph-flex ph-items-center">
          <template #reference>
            <AvatarAdd v-if="!Object.keys(selected).length" class="ph-ml-3" />

            <i class="icon-subscribe" style="margin-left: 5px">
              <!--prettyhtml-ignore-->
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 28"
                width="18"
                height="18"
                fill="currentColor"
              >
                <!--prettyhtml-ignore-->
                <path
                  d="M2.88,16.88a3,3,0,1,0,4.24,4.24h0a3,3,0,0,0,0-4.24A3.08,3.08,0,0,0,2.88,16.88Zm2.83,2.83h0a1,1,0,0,1-1.42,0,1,1,0,0,1,0-1.42,1,1,0,0,1,1.42,0A1,1,0,0,1,5.71,19.71ZM5,12a1,1,0,0,0,0,2,5,5,0,0,1,5,5,1,1,0,0,0,2,0A7,7,0,0,0,5,12ZM5,8a1,1,0,0,0,0,2,9,9,0,0,1,9,9,1,1,0,0,0,2,0A11,11,0,0,0,5,8Z"
                />
              </svg>
            </i>
          </template>
          {{ __("Subscribe Someone", "project-huddle") }}
        </Tooltip>
      </div>
    </template>
    <div class="ph-flex ph-items-center ph-justify-end ph-pb-2">
      <a @click="onSelectall" class="hover:ph-text-primary">{{ __("Select All", "project-huddle") }}</a>
      <span class="ph-px-1"> | </span>
      <a @click="onDeselectall" class="hover:ph-text-primary">{{ __("Deselect All", "project-huddle") }}</a>
    </div>

    <div
      class="ph-assign-options ph-overflow-auto ph-scrollbar-min"
      style="max-height: 110px; width: 175px"
      data-cy="member-options"
    >
      <template v-for="member in members">
        <UserListItem
          data-cy="member"
          v-if="member.id"
          :key="member.id"
          :member="member"
          :current="isSelected(member) ? true : false"
          @click.native.prevent="$emit('selected', member.id);"
          @remove="$emit('remove', member.id);"
        />
      </template>
    </div>
  </Dropdown>
</template>

<script>
import Dropdown from "@app/components/ui/shared/Dropdown";
import Avatar from "@app/components/ui/shared/UserAvatar";
import Tooltip from "@app/components/ui/shared/Tooltip";
import AvatarAdd from "@app/components/ui/shared/parts/AvatarAdd";
import UserListItem from "@app/components/ui/shared/parts/UserListItem";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "shared.members",
  components: {
    Dropdown,
    Tooltip,
    Avatar,
    AvatarAdd,
    UserListItem,
  },

  props: {
    limit: {
      type: Number,
      default: 5,
    },
    selected: {
      type: Array,
      default() {
        return [];
      },
    },
    members: {
      type: Array,
      default() {
        return [];
      },
    },
    tooltip: {
      type: String,
      default: "",
    },
    label: {
      type: String,
      default: "",
    },
  },

  data() {
    return {
      open: false,
      membersLabel: this.__("Notifying", "project-huddle"),
    };
  },

  // close outside
  mounted() {
    this.membersLabel = this.label ? this.label : this.membersLabel;
  },

  computed: {
    // truncate members
    limitedMembers() {
      return this.selected ? this.selected.slice(0, this.limit) : [];
    },

    // get overflow
    overflow() {
      if (_.isFunction(_.takeRight)) {
        return this.selected
          ? _.takeRight(this.selected, this.selected - this.limit)
          : [];
      } else {
        return this.selected ? _.rest(this.selected, this.limit) : [];
      }
    },

    // get overflow count
    overflowCount: function () {
      return this.overflow.length;
    },

    // dynamic overflow text
    overflowText: function () {
      let names = [];
      _.each(this.overflow, (member) => {
        names.push(member.name);
      });
      return names.join(", ");
    },
  },

  methods: {
    isSelected(member) {
      return !!_.findWhere(this.selected, member);
    },
    close() {
      this.open = false;
    },
    onSelectall(e) {
      this.$emit('selectAll', e, this.members);
    },
    onDeselectall(e) {
      this.$emit('deSelectAll', e, this.members);
    },
  },
});
</script>
