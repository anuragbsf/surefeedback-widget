import { sync } from 'vuex-pathify'
import Thread from '@models/MockupThread'

export default {
  computed: {
    loading: sync('entities/mockup-threads/loading'),
    fetching: sync('entities/mockup-threads/fetching'),
    params: sync('entities/mockup-threads/filtered@params'),
    total: sync('entities/mockup-threads/filtered@total'),
    totalPages: sync('entities/mockup-threads/filtered@totalPages')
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
