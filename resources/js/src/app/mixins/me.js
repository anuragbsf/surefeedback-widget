export default {
  computed: {
    me: {
      get () {
        return this.$store && this.$store.state.entities.users.me
      },
      set (val) {
        this.$store.set('entities/users@me', val || {})
      }
    }
  }
}
