export default {
  data () {
    return {
      savedScrollPosition: 0,
      savedScrollHeight: 0
    }
  },

  methods: {
    saveScrollPosition (el) {
      const $el = jQuery(el)
      this.savedScrollHeight = $el.prop('scrollHeight')
      this.savedScrollPosition = $el.scrollTop()
    },

    restoreScrollPosition (el) {
      const $el = jQuery(el)
      $el.scrollTop(
        $el.prop('scrollHeight') -
          this.savedScrollHeight +
          this.savedScrollPosition
      )
    }
  }
}
