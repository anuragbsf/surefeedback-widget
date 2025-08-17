export default {
  props: {
    thread: Object
  },
  computed: {
    disabled: {
      get () {
        return this.thread.disabled
      },
      set (val) {
        return this.thread.$update({
          disabled: val
        })
      }
    }
  }
}
