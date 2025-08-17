<template>
  <div class="ph-comment-assigned ph-comment-members" :class="{'ph-open': opened}">
    <span
      v-if="threadMembers.length"
      class="ph-change-subscribed"
      @click.prevent="opened = !opened"
    >{{ labelData }}</span>

    <div class="ph-assigned ph-show-info" @click="opened = !opened">
      <template v-if="threadMembers.length">
        <Tooltip
          class="ph-member-avatar stacked"
          position="top"
          data-cy="avatar-member"
          v-for="member in limitedMembers"
          :key="member.id"
        >
          <Avatar :user="member" slot="reference" />
          {{member.name}}
        </Tooltip>

        <div
          class="ph-member-avatar stacked"
          data-cy="avatar-member-overflow"
          v-if="overflowMembersCount"
        >
          <div class="ph-member-overflow">
            <Tooltip placement="top">
              <div
                class="ph-avatar-stack__overflow--count"
                slot="reference"
              >+{{overflowMembersCount}}</div>
              {{overflowMembersText}}
            </Tooltip>
          </div>
        </div>

        <Tooltip position="top">
          <i slot="reference" class="icon-subscribe" style="margin-left: 5px;">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 28"
              width="18"
              height="18"
              fill="currentColor"
            >
              <path
                d="M2.88,16.88a3,3,0,1,0,4.24,4.24h0a3,3,0,0,0,0-4.24A3.08,3.08,0,0,0,2.88,16.88Zm2.83,2.83h0a1,1,0,0,1-1.42,0,1,1,0,0,1,0-1.42,1,1,0,0,1,1.42,0A1,1,0,0,1,5.71,19.71ZM5,12a1,1,0,0,0,0,2,5,5,0,0,1,5,5,1,1,0,0,0,2,0A7,7,0,0,0,5,12ZM5,8a1,1,0,0,0,0,2,9,9,0,0,1,9,9,1,1,0,0,0,2,0A11,11,0,0,0,5,8Z"
              />
            </svg>
          </i>
          {{ __('Subscribe Someone', 'project-huddle') }}
        </Tooltip>
      </template>

      <template v-else>
        <div class="ph-tooltip-wrap top">
          <div class="ph-assign-user ph-unassigned">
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
          <div class="ph-tooltip">{{ __('Subscribe Someone', 'project-huddle') }}</div>
        </div>
        <i class="icon-subscribe" style="margin-left: 5px;">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 28"
            width="18"
            height="18"
            fill="currentColor"
          >
            <path
              d="M2.88,16.88a3,3,0,1,0,4.24,4.24h0a3,3,0,0,0,0-4.24A3.08,3.08,0,0,0,2.88,16.88Zm2.83,2.83h0a1,1,0,0,1-1.42,0,1,1,0,0,1,0-1.42,1,1,0,0,1,1.42,0A1,1,0,0,1,5.71,19.71ZM5,12a1,1,0,0,0,0,2,5,5,0,0,1,5,5,1,1,0,0,0,2,0A7,7,0,0,0,5,12ZM5,8a1,1,0,0,0,0,2,9,9,0,0,1,9,9,1,1,0,0,0,2,0A11,11,0,0,0,5,8Z"
            />
          </svg>
        </i>
      </template>

      <div class="ph-assign-options top" data-cy="assign-dropdown">
        <div class="ph-assign-options-select">
          <div
            class="ph-single-user-option-wrap"
            data-cy="assign-member"
            v-for="member in projectMembers"
            :key="member.id"
          >
            <div
              class="ph-single-user-option"
              :class="{'ph-assigned-selection': isSelected(member.id)}"
              @click.stop.prevent="toggle(member.id)"
            >
              <span class="ph-avatar">
                <Avatar :user="member" slot="reference" />
              </span>
              <span class="ph-display-name">{{member.name}}</span>

              <i
                class="icon-close ph-close"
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
import { sync } from "vuex-pathify";

export default Vue.extend({
  data() {
    return {
      opened: false,
      labelData: this.__("Notifying", "project-huddle")
    };
  },

  props: {
    limit: {
      type: Number,
      default: 5
    },
    membersProp: {
      type: Array
    },
    members: {
      type: Array,
      default: () => {
        return [];
      }
    },
    label: {
      type: String,
      default: ""
    }
  },

  components: {
    Tooltip,
    Avatar
  },

  // close outside
  mounted() {
    jQuery(this.$el.ownerDocument).on("click", this.maybeClose);
    if (this.label) {
      this.labelData = this.label;
    }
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
    projectMembers: {
      get() {
        return _get(this, ["$store", "state", "members", "items"])
          ? this.$store.state.members.items
          : this.membersProp;
      },
      set(value) {
        if (_get(this, ["$store", "state", "members", "items"])) {
          this.$store.dispatch(`members/setValue`, {
            name: this.controlName,
            value
          });
        } else {
          this.membersProp = value;
        }
      }
    },

    // get thread members from their ids
    threadMembers() {
      return _.filter(this.projectMembers, member => {
        return _.contains(this.members, member.id);
      });
    },

    // truncate members
    limitedMembers() {
      return this.threadMembers ? this.threadMembers.slice(0, this.limit) : [];
    },

    // get overflow
    overflowMembers() {
      if (_.isFunction(_.takeRight)) {
        return this.threadMembers
          ? _.takeRight(this.threadMembers, this.threadMembers - this.limit)
          : [];
      } else {
        return this.threadMembers ? _.rest(this.threadMembers, this.limit) : [];
      }
    },

    // get overflow count
    overflowMembersCount: function() {
      return this.overflowMembers.length;
    },

    // dynamic overflow text
    overflowMembersText: function() {
      let names = [];
      _.each(this.overflowMembers, member => {
        names.push(member.name);
      });
      return names.join(", ");
    }
  },

  methods: {
    avatar(member) {
      return _get(member, ["avatar_urls", 48]);
    },

    isSelected(id) {
      return _.contains(this.members, id);
    },

    toggle(id) {
      let index = this.members.indexOf(id);

      // add or remove
      if (index === -1) {
        this.members.push(id);
      } else {
        this.members.splice(index, 1);
      }

      this.$emit("change", this.members);
      this.$emit("update:members", this.members);

      // this.$forceUpdate();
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

<style>
</style>
