import WebsiteThread from '@app/store/models/WebsiteThread'

export default {
  props: {
    thread: Object
  },

  computed: {
    // current index
    index () {
      return this.thread ? this.currentThreads.indexOf(this.thread) : 0
    },

    currentThreads: {
      get () {
        return WebsiteThread.query()
          .where('parent_id', this.$store.state.entities.pages.current)
          .get()
      },
      set (data) {
        return WebsiteThread.insertOrUpdate({
          data
        })
      }
    }
  }
}
