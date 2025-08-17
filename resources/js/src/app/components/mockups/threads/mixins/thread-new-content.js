export default {
  props: {
    thread: Object
  },
  computed: {
    content: {
      get () {
        return this.$store.getters['entities/mockup-threads/newContentById'](
          this.thread.id
        )
      },
      set (val) {
        return this.$store.commit('entities/mockup-threads/SET_NEW_CONTENT', {
          id: this.thread.id,
          content: val
        })
      }
    }
  }
}
