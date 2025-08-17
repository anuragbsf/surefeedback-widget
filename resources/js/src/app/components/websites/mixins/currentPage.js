import Page from '@app/store/models/Page'

export default {
  computed: {
    // current page
    currentPage: {
      get () {
        return Page.find(this.$store.state.entities.pages.current)
      },
      set (val) {
        return this.$store.commit('entities/pages/SET_CURRENT', val)
      }
    }
  }
}
