<template>
  <div
    class="ph-flex ph-items-center ph-p-2 ph-pr-3 hover:ph-bg-gray-300 ph-rounded-sm ph-transition-bg ph-transition-color ph-cursor-pointer"
    :class="{'ph-bg-primary ph-text-white hover:ph-bg-primary': current}"
    style="margin-bottom: 1px;"
  >
    <div class="ph-mr-2 ph-rounded-full ph-overflow-hidden" style="width: 18px; height: 18px;">
      <slot name="avatar">
        <Avatar v-if="member" :user="member" />
      </slot>
    </div>

    <div class="ph-text-base ph-truncate ph-flex-1">
      <slot>{{memberName}}</slot>
    </div>

    <i
      class="ph-close ph-ml-auto ph-text-white ph-p-1"
      @click.stop="$emit('remove', member);"
      v-if="removeable"
      :style="{ 'visibility' : current ? 'visible': 'hidden'}"
    >
      <!--prettyhtml-ignore-->
      <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-x">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
    </i>
  </div>
</template>

<script>
import Avatar from "@app/components/ui/shared/UserAvatar";

export default {
  components: {
    Avatar
  },
  props: {
    current: {
      type: Boolean,
      default: false
    },
    member: Object,
    removeable: {
      type: Boolean,
      default: true
    }
  },
  computed: {
    memberName() {
      if (!this.member) {
        return;
      }

      if (this.me.id === this.member.id) {
        return this.__("Me", "project-huddle");
      }

      return this.member.name;
    }
  }
};
</script>