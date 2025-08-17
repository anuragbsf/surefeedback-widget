import Page from '@app/store/models/Page'

export default {
  computed: {
    // current page
    currentPage: {
      get () {
        return Page.query()
          .whereId(this.$store.state.entities.pages.current)
          .first()
      },
      set (val) {
        return this.$store.commit('entities/pages/current', val)
      }
    }
  }
}
