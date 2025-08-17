import currentPage from '@app/components/websites/mixins/currentPage'

export default {
  mixins: [currentPage],
  props: {
    thread: Object
  },
  computed: {
    isOnPage () {
      return this.thread.parent_id === this.currentPage.id
    }
  },
  methods: {
    navigate () {
      if (!this.thread.id && !this.thread.link) {
        return
      }

      if (this.isOnPage) {
        this.$store.commit(
          'entities/website-threads/SET_SCROLL',
          this.thread.id
        )
      } else {
        this.confirmNavigate(this.thread.link)
      }
    },
    confirmNavigate (link) {
      this.$store.commit('ui/SET_DIALOG', {
        name: 'dialog',
        title: this.__('Navigate away from this page?', 'project-huddle'),
        message: `<p>${this.__(
          'This link leads to another page. Do you want to navigate to that page now?',
          'project-huddle'
        )}</p>`,
        success: () => {
          window.parent.location.href = this.thread.link
        }
      })
    }
  }
}
