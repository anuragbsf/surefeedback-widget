import screenshot from "@app/utility/screenshot";

export default {
  props: {
    thread: Object,
  },

  mounted() {
    this.newThread();
  },

  methods: {
    newThread() {
      if (!this.thread.isNew) {
        return;
      }
      // show
      this.show = true;
      !this.thread.screenshot && this.screenshot();
      this.thread.$update({
        members: PH_Settings?.default_thread_members,
      });
    },

    screenshot() {
      // let filter disable screenshots
      if (!PH_Settings?.screenshots) {
        console.warn("Screenshots are set to disabled.");
        return false;
      }

      this.disabled = true;

      _.delay(() => {
        screenshot(this.thread)
          .then((url) => {
            this.thread.$update({ screenshot: url });
          })
          .catch((e) => {
            console.warn(e);
          })
          .finally(() => {
            this.disabled = false;
          });
      }, 250);
    },
  },
};
