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
import Thread from "@models/MockupThread";
import _get from "lodash.get";

let { registerComponent } = ph.components;

export default registerComponent({
  name: "shared.assign",
  props: {
    thread: Object,
    position: String,
    tooltipPosition: String
  },

  data() {
    return {
      fetching: false
    };
  },

  computed: {
    members() {
      return User.all();
    }
  },

  components: {
    Assign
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
        await this.$store.dispatch("entities/mockup-threads/patch", {
          post: this.thread,
          data: {
            assigned: id || 0
          },
          params: {
            _embed: true,
            _expand: {
              all: "all"
            }
          }
        });
      } catch (err) {
        err === "register" &&
          ph.store.commit("ui/SET_DIALOG", {
            name: "register",
            success: () => {
              return this.assign(id);
            }
          });
        this.thread.$update({ assigned: old });
      } finally {
        this.$nextTick(() => {
          this.fetching = false;
        });
      }
    }
  }
});
</script>