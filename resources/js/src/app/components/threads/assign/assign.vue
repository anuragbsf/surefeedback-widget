<template>
  <div class="ph-comment-assigned" :class="{'ph-open': opened}">
    <div class="ph-assigned ph-show-info" @click="opened = !opened">
      <template v-if="assignedMember">
        <Tooltip class="ph-member-avatar" :position="tooltipPosition">
          <Avatar :user="assignedMember" slot="reference" />
          {{ sprintf(__('Assigned to %1s', 'project-huddle'), assignedName )}}
        </Tooltip>

        <i class="icon-chevron-down" style="margin-left: 5px;">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="feather feather-chevron-down"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </i>
      </template>

      <template v-else>
        <Tooltip class="ph-member-avatar" :position="tooltipPosition">
          <div class="ph-assign-user ph-unassigned" slot="reference">
            <i class="icon-plus">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="feather feather-plus"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </i>
          </div>
          {{ __('Assign Someone', 'project-huddle') }}
        </Tooltip>

        <i class="icon-chevron-down" style="margin-left: 5px;">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="feather feather-chevron-down"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </i>
      </template>

      <div class="ph-assign-options bottom">
        <div class="ph-assign-options-select">
          <template v-if="members">
            <div class="ph-single-user-option-wrap" v-for="member in members" :key="member.id">
              <div
                class="ph-single-user-option"
                :class="{'ph-assigned-selection': isSelected(member.id)}"
                @click="assign(member.id)"
              >
                <span class="ph-avatar">
                  <Avatar :user="member" slot="reference" />
                </span>
                <span class="ph-display-name">{{member.name}}</span>

                <i
                  class="icon-close ph-close"
                  @click.stop="unassign(member.id)"
                  :style="{ 'visibility' : isSelected(member.id) ? 'visible': 'hidden'}"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="10"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="feather feather-x"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </i>
              </div>
            </div>
          </template>
          <template v-else>{{ __('No project members', 'project-huddle')}}</template>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Vue from "vue";
import _get from "lodash.get";
import Tooltip from "@app/components/ui/tooltip.vue";
import Avatar from "@app/components/ui/avatar.vue";
import { get } from "vuex-pathify";

import User from "@app/services/api/user";

export default Vue.extend({
  data() {
    return {
      opened: false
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
    assignedUser: {
      type: Object
    },
    tooltipPosition: {
      type: String,
      default: "bottom"
    },
    projectMembers: {
      type: Array,
      default() {
        return [];
      }
    }
  },

  components: {
    Tooltip,
    Avatar
  },

  // close outside
  mounted() {
    jQuery(this.$el.ownerDocument).on("click", this.maybeClose);
    if (_get(ph.api, ["parent"])) {
      ph.api.parent.on("click", this.close);
    }
  },

  beforeDestroy() {
    if (_get(ph.api, ["parent"])) {
      ph.api.parent.off("click", this.close);
    }
    jQuery(this.$el.ownerDocument).off("click", this.maybeClose);
  },

  computed: {
    members() {
      return this.$store.state[`members`]
        ? this.$store.get("members/items")
        : this.projectMembers;
    },

    // get assigned by id
    assignedMember() {
      if (this.assignedUser && this.assigned === this.assignedUser.id) {
        return this.assignedUser;
      }
      return _.find(this.members, member => {
        return member.id == this.assigned;
      });
    },

    assignedName() {
      return _get(this.assignedMember, ["name"]);
    }
  },

  methods: {
    isSelected(id) {
      return this.assigned === id;
    },

    assign(id) {
      this.$emit("assign", id, this.assignedMember);
      this.$emit("update:assigned", id, this.assignedMember);
    },

    unassign() {
      this.$emit("assign", null);
      this.$emit("update:assigned", null);
      this.close();
    },

    close() {
      this.opened = false;
    },

    maybeClose(ev) {
      if (!this.opened) {
        return;
      }
      var path = ev.path || (ev.composedPath ? ev.composedPath() : undefined);
      if (path ? path.indexOf(this.$el) < 0 : !this.$el.contains(ev.target)) {
        this.opened = false;
      }
    }
  }
});
</script>