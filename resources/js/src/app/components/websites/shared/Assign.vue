<template>
  <Assign
    v-bind="$props"
    v-on="$listeners"
    :members="members"
    :assigned="thread && thread.assigned"
    @update:assigned="assign"
  ></Assign>
</template>

<script>
import Assign from "@app/components/ui/shared/Assign";
import User from "@models/User";
import Thread from "@models/WebsiteThread";

import { getAccessToken } from "@app/store/ajax/ph-fetch-jwt";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "shared.assign",
  props: {
    thread: Object,
    position: String,
    tooltipPosition: String,
  },

  data() {
    return {
      fetching: false,
    };
  },

  computed: {
    members() {
      return User.all();
    },
  },

  components: {
    Assign,
  },

  methods: {
    async assign(id) {
      // prevent loop
      if (this.fetching) {
        return;
      }
      this.fetching = true;

      // cache old and update
      let old = this.thread.assigned;
      this.thread.$update({ assigned: id });

      try {
        await this.$store.dispatch("entities/website-threads/patch", {
          thread: this.thread,
          data: {
            assigned: id || 0,
          },
        });
      } catch (err) {
        err === "register" &&
          ph.store.commit("ui/SET_DIALOG", {
            name: "register",
            success: async () => {
              await getAccessToken();
              return this.assign(id);
            },
          });
        this.thread.$update({ assigned: old });
      } finally {
        this.$nextTick(() => {
          this.fetching = false;
        });
      }
    },
  },
});
</script>