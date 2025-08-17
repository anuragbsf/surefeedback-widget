<template>
  <Resolve
    data-cy="resolve"
    :resolved="thread && thread.resolved"
    @update:resolved="resolve"
  ></Resolve>
</template>

<script>
import Resolve from "@app/components/ui/threads/Resolve";
import Thread from "@models/WebsiteThread";
import { getAccessToken } from "@app/store/ajax/ph-fetch-jwt";

// component registration
let { registerComponent } = ph.components;

export default registerComponent({
  name: "thread.resolve",
  data() {
    return {
      fetching: false,
    };
  },

  props: {
    thread: Object,
  },

  components: {
    Resolve,
  },

  methods: {
    async resolve(val) {
      // prevent loop
      if (this.fetching) {
        return;
      }

      let resolved = val;

      this.fetching = true;

      // cache old and update
      let old = this.thread.resolved;
      this.thread.$update({ resolved: val });

      try {
        await this.$store.dispatch("entities/website-threads/patch", {
          thread: this.thread,
          data: {
            resolved: val,
          },
        });
      } catch (err) {
        err === "register" &&
          ph.store.commit("ui/SET_DIALOG", {
            name: "register",
            success: async () => {
              await getAccessToken();
              return this.resolve(resolved);
            },
          });
        this.thread.$update({ resolved: old });
      } finally {
        this.$nextTick(() => {
          this.fetching = false;
        });
      }
    },
  },
});
</script>