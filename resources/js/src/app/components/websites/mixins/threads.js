import WebsiteThread from '@models/WebsiteThread'

export default {
  computed: {
    // all threads
    threads () {
      return WebsiteThread.all()
    },

    // current page threads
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
    },

    draftThread: {
      get () {
        return WebsiteThread.query()
          .where('parent_id', this.$store.state.entities.pages.current)
          .whereId(0)
          .get()
      },
      set (data) {
        WebsiteThread.insertOrUpdate({
          where: 0,
          data
        })
      }
    }
  }
}
