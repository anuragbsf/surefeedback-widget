export default {
  methods: {
    showToolTip (text, parentSelector) {
      const iframe = ph.parent.body.find(parentSelector)
      if (!iframe.length) {
        return
      }

      const parent = ph.parent.body
        .find(parentSelector)[0]
        .getBoundingClientRect()
      const element = this.$el.getBoundingClientRect()

      this.$store.commit('ui/SET_TOOLTIP', {
        text: text,
        top: parent.top,
        left: parent.left + element.left + element.width / 2,
        show: true
      })
    },
    hideToolTip () {
      this.$store.commit('ui/HIDE_TOOLTIP')
    }
  }
}
