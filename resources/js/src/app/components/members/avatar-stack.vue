<template>
  <div class="ph-avatar-stack">
    <div class="ph-avatar-stack__avatars">
      <div class="ph-avatar-stack__image" v-for="member in limitedMembers" :key="member.id">
        <Tooltip class="item" effect="dark" :content="member.name" placement="top">
          <img v-if="member.avatar_urls" :src="member.avatar_urls[96]">
        </Tooltip>
      </div>
      <div class="ph-avatar-stack__image" v-if="overflowMembersCount">
        <div class="ph-avatar-stack__overflow">
          <Tooltip class="item" effect="dark" :content="overflowMembersText" placement="top">
            <div class="ph-avatar-stack__overflow--count">+{{overflowMembersCount}}</div>
          </Tooltip>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { _n, sprintf } from "@wordpress/i18n";

import { Tooltip } from "element-ui";

export default {
  props: {
    members: {
      type: Array
    },
    limit: {
      type: Number,
      default: 3
    }
  },

  components: {
    Tooltip
  },

  computed: {
    limitedMembers() {
      return this.members ? this.members.slice(0, this.limit) : [];
    },

    membersText() {
      return sprintf(
        _n("%s member", "%s members", this.members.length, "project-huddle"),
        this.members.length
      );
    },

    overflowMembers() {
      if (_.isFunction(_.takeRight)) {
        return this.members
          ? _.takeRight(this.members, this.members - this.limit)
          : [];
      } else {
        return this.members ? _.rest(this.members, this.limit) : [];
      }
    },

    overflowMembersCount: function() {
      return this.overflowMembers.length;
    },

    overflowMembersText: function() {
      let names = [];
      _.each(this.overflowMembers, member => {
        names.push(member.name);
      });
      return names.join(", ");
    }
  }
};
</script>

<style lang="scss">
.ph-avatar-stack {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-wrap: wrap;

  img {
    display: block;
  }

  &__avatars {
    display: flex;
    margin-right: 25px;
  }

  &__member-count {
    color: #222;
    opacity: 0.5;
    font-size: 12px;
  }

  &__image {
    margin-right: -15px;
    overflow: hidden;
    border-radius: 9999px;
    border: 2px solid #fff;
    width: 30px;
    height: 30px;
    cursor: pointer;
  }

  &__overflow {
    overflow: hidden;
    border-radius: 9999px;
    width: 100%;
    height: 100%;
    background: #ebeef5;
    z-index: 9;
    position: relative;
    line-height: 22px;
    display: flex;
    justify-content: center;
    align-items: center;

    &--count {
      color: rgba(#222, 0.5);
      font-size: 10px;
      font-weight: bold;
      margin-left: -3px;
      margin-top: -3px;
    }
  }
}
</style>