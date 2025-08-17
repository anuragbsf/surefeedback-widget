export default {
  data () {
    return {
      windowWidth: parent.window.innerWidth
    }
  },
  mounted () {
    ph.parent.window.on('resize', this.setWindowWidth)
  },
  beforeDestroy () {
    ph.parent.window.off('resize', this.setWindowWidth)
  },
  methods: {
    setWindowWidth (e) {
      this.windowWidth = e.target.innerWidth
    }
  }
}
