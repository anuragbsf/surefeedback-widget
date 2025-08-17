export default {
  mounted () {
    this.tutorialPopup()
  },
  methods: {
    tutorialPopup () {
      if (
        window.localStorage &&
        ph.hooks.applyFilters('ph_tutorial_popup', true)
      ) {
        if (
          localStorage.getItem('phTutorialPopup') <
          ph.hooks.applyFilters('ph_tutorial_popup_times_shown', 1)
        ) {
          this.$store.commit('ui/SET_DIALOG', {
            name: 'tutorial',
            success: () => {
              localStorage.setItem(
                'phTutorialPopup',
                parseInt(localStorage.getItem('phTutorialPopup') || 0) + 1
              )
            }
          })
        }
      }
    }
  }
}
