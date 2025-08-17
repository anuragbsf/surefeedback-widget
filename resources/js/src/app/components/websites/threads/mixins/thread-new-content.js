export default {
  props: {
    thread: Object
  },
  computed: {
    contentIsEmpty () {
      return !this.content || this.content === '<p></p>'
    },
    content: {
      get () {
        return this.$store.getters['entities/website-threads/newContentById'](
          this.thread.id
        )
      },
      set (val) {
        return this.$store.commit('entities/website-threads/SET_NEW_CONTENT', {
          id: this.thread.id,
          content: val
        })
      }
    }
  }
}
