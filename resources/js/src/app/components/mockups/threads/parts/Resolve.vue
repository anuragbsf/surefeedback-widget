<template>
  <Resolve data-cy="resolve" :resolved="thread && thread.resolved" @update:resolved="resolve"></Resolve>
</template>

<script>
import Resolve from "@app/components/ui/threads/Resolve";
import Thread from "@models/MockupThread";

// component registration
let { registerComponent } = ph.components;

export default registerComponent({
  name: "thread.resolve",
  data() {
    return {
      fetching: false
    };
  },

  props: {
    thread: Object
  },

  components: {
    Resolve
  },

  methods: {
    async resolve(resolved) {
      // prevent loop
      if (this.fetching) {
        return;
      }

      this.fetching = true;

      // cache old and update
      let old = this.thread.resolved;
      await this.thread.$update({ resolved });

      try {
        await Thread.dispatch("patch", {
          post: this.thread,
          data: {
            resolved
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
              return this.resolve(resolved);
            }
          });
        this.thread.$update({ resolved: old });
      } finally {
        this.$nextTick(() => {
          this.fetching = false;
        });
      }
    }
  }
});
</script>