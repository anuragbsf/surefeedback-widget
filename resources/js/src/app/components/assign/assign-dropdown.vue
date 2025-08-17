<template>
  <Tooltip :content="tooltipText" :placement="placement">
    <Popover placement="bottom" width="225" trigger="click" @show="loadMembers" v-model="opened">
      <div class="ph-assign__user-options" v-loading="loading">
        <div
          class="ph-assign__user-option"
          v-for="member in members"
          :class="{ 'ph-selected': member.id === assignedID }"
          :key="member.id"
          @click="assign(member)"
        >
          <div class="ph-assign__user-avatar">
            <img :src="_get(member, 'avatar_urls.96')" />
          </div>

          <div class="ph-assign__user-name">{{ member.name }}</div>

          <i
            class="ph-assign__close"
            v-if="member.id === assignedID"
            @click.stop="
              $emit('unassign');
              opened = false;
            "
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

      <div class="ph-assign" slot="reference">
        <template v-if="assignedID">
          <div class="ph-assign__icon--assigned">
            <img :src="avatar(assigned)" />
          </div>
        </template>
        <template v-else>
          <div class="ph-assign__icon--unassigned">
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
        </template>
        <i class="icon-chevron-down">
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
      </div>
    </Popover>
  </Tooltip>
</template>

<script>
import Vue from "vue";
import { get, call } from "vuex-pathify";
import { Tooltip, Popover } from "element-ui";

// element global loading directive
import { Loading } from "element-ui";
Vue.use(Loading.directive);

export default Vue.extend({
  data() {
    return {
      loading: false,
      opened: false
    };
  },

  props: {
    assigned: {
      type: Object,
      default: () => {
        0;
      }
    },
    placement: {
      type: String,
      default: "top"
    },
    load: {
      type: Boolean,
      default: true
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
    Popover
  },

  computed: {
    members() {
      return this.$store.state[`members`]
        ? this.$store.get("members/items")
        : this.projectMembers;
    },

    loaded: get("members/loaded"),

    assignedID() {
      return this?.assigned?.id;
    },

    tooltipText() {
      let name = this?.assigned?.name;

      if (!name || name == "User") {
        name = this?.assigned?.attributes?.name;
      }
      return this.assignedID
        ? this.sprintf(this.__("Assigned to %s", "project-huddle"), name)
        : this.__("Assign Someone", "project-huddle");
    }
  },

  methods: {
    assign(member) {
      this.opened = false;
      if (this?.member?.id !== this.assignedID) {
        this.$emit("assign", member.id, member);
      }
    },

    loadMembers() {
      if (this.loaded || !this.load) {
        return;
      }
      this.loading = true;
      this.load(ph.api.project.id).then(() => {
        this.loading = false;
      });
      this.loaded = true;
    },

    // wire actions
    load: call("members/loadItems"),

    avatar(user) {
      return user?.avatar_urls?.[96] || user?.attributes?.avatar_urls?.[96];
    }
  }
});
</script>

<style lang="scss">
.ph-assign {
  display: flex;
  align-items: center;

  &__icon {
    &--assigned {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      max-width: 18px;
      height: auto;
      border-radius: 50%;
      overflow: hidden;

      img {
        max-width: 100% !important;
        height: auto !important;
      }
    }

    &--unassigned {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 18px;
      height: 18px;
      border: 1px dashed #51595f;
      opacity: 0.5;
      text-align: center;
      border-radius: 50%;
      font-size: 10px;
      cursor: pointer;

      i {
        font-size: 10px;
        margin: auto;
        display: inline-block;
        line-height: 0;
      }
    }
  }

  .icon-chevron-down {
    font-size: 8px;
    margin-left: 5px;
    color: #b1b1b1;
  }

  &__user-options {
    min-height: 30px;
    max-height: 250px;
    overflow: scroll;
    @import "@app/ui/components/scroll-bar.scss";
  }

  &__user-option {
    display: flex;
    align-items: center;
    border-radius: 3px;
    cursor: pointer;
    padding: 5px;
    transition: background 0.35s ease, color 0.35s ease;

    &:hover {
      color: #51595f;
      background: #f3f3f3;
    }

    &.ph-selected,
    &.ph-selected:hover {
      background: var(--ph-accent-color, #4353ff);
      color: #fff;
    }
  }

  &__user-avatar {
    margin-right: 5px;

    img {
      border-radius: 50%;
      width: 20px;
      height: auto;
      display: inline-block;
      vertical-align: middle;
    }
  }

  &__user-name {
    overflow: hidden;
    text-overflow: ellipsis;
    max-height: 13px;
    line-height: 13px;
    font-size: 13px;
  }

  &__close {
    margin-left: auto;
    padding: 5px;
    line-height: 0;
    position: relative;
    z-index: 9;
  }
}
</style>
