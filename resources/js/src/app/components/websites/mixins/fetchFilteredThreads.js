import { sync } from 'vuex-pathify'
import Thread from '@models/WebsiteThread'

export default {
  computed: {
    loading: sync('entities/website-threads/loading'),
    fetching: sync('entities/website-threads/fetching'),
    params: sync('entities/website-threads/filtered@params'),
    total: sync('entities/website-threads/filtered@total'),
    totalPages: sync('entities/website-threads/filtered@totalPages')
  },

  methods: {
    fetchFilteredThreads () {
      return Thread.dispatch('fetchFiltered')
        .then(([data, _, xhr]) => {
          this.total = xhr.getResponseHeader('X-WP-Total')
          this.totalPages = xhr.getResponseHeader('X-WP-TotalPages')
        })
        .finally(() => {
          this.loading = this.fetching = false
        })
    },
    fetchMoreFilteredThreads () {
      if (this.params.page >= this.totalPages) {
        return
      }
      if (!this.fetching) {
        this.fetching = true
        this.params.page = this.params.page + 1
        this.fetchFilteredThreads()
      }
    }
  }
}
