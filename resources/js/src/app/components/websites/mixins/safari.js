var platform = require('platform')
export default {
  mounted () {
    this.safariPopup()
  },

  methods: {
    safariPopup () {
      if (platform.name !== 'Safari') {
        return
      }
      if (!this.compareVersion(platform.version, '13')) {
        return
      }

      if (
        window.localStorage &&
        ph.hooks.applyFilters('ph_safari_popup', true)
      ) {
        if (
          localStorage.getItem('phSafariPopup') <
          ph.hooks.applyFilters('ph_safari_popup_times_shown', 2)
        ) {
          localStorage.setItem(
            'phSafariPopup',
            parseInt(localStorage.getItem('phSafariPopup') || 0) + 1
          )

          this.$store.commit('ui/SET_DIALOG', {
            name: 'dialog',
            title: this.__('Browser not supported.', 'project-huddle'),
            message:
              '<p>' +
              this.__(
                'This browser is not supported. Please use another browser to continue.',
                'project-huddle'
              ) +
              '</p>'
          })
        }
      }
    },

    compareVersion (v1, v2) {
      if (typeof v1 !== 'string') return false
      if (typeof v2 !== 'string') return false
      v1 = v1.split('.')
      v2 = v2.split('.')
      const k = Math.min(v1.length, v2.length)
      for (let i = 0; i < k; ++i) {
        v1[i] = parseInt(v1[i], 10)
        v2[i] = parseInt(v2[i], 10)
        if (v1[i] > v2[i]) return 1
        if (v1[i] < v2[i]) return -1
      }
      return v1.length == v2.length ? 0 : v1.length < v2.length ? -1 : 1
    }
  }
}
