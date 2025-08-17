export default {
  data () {
    return {
      windowHeight: parent.window.innerHeight
    }
  },
  mounted () {
    ph.parent.window.on('resize', this.setWindowHeight)
  },
  beforeDestroy () {
    ph.parent.window.off('resize', this.setWindowHeight)
  },
  methods: {
    setWindowHeight (e) {
      this.windowHeight = e.target.innerHeight
    }
  }
}
