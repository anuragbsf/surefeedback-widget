export default {
  data() {
    return {
      scrollPosition: 0,
    };
  },
  mounted() {
    this.$refs.container.$el.addEventListener("scroll", this._handleScroll);
  },
  beforeDestroy() {
    this.$refs.container.$el.removeEventListener("scroll", this._handleScroll);
  },
  activated: function() {
    if (this?.$refs?.container?.$el) {
      this.$refs.container.$el.scrollTop = this.scrollPosition;
    }
  },
  methods: {
    _handleScroll(e) {
      this.scrollPosition = e.target.scrollTop;
    },
  },
};
