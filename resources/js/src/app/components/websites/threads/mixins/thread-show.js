export default {
  props: {
    thread: Object
  },

  computed: {
    hover: {
      get () {
        return (
          this.$store.state.entities['website-threads'].hover == this.thread.id
        )
      },
      set (val) {
        if (val) {
          this.$store.commit(
            'entities/website-threads/SET_HOVER',
            this.thread.id
          )
        } else if (this.hover) {
          this.$store.commit('entities/website-threads/SET_HOVER', null)
        }
      }
    },

    // control show/hiding of thread
    show: {
      get () {
        return (
          this.$store.state.entities['website-threads'].active == this.thread.id
        )
      },

      set (val) {
        if (val) {
          this.$store.commit(
            'entities/website-threads/SET_ACTIVE',
            this.thread.id
          )
        } else if (this.show) {
          this.$store.commit('entities/website-threads/SET_ACTIVE', null)
        }
      }
    },

    // control show/hiding of thread
    scroll: {
      get () {
        return (
          this.$store.state.entities['website-threads'].scroll == this.thread.id
        )
      },

      set (val) {
        if (val) {
          this.$store.commit(
            'entities/website-threads/SET_SCROLL',
            this.thread.id
          )
        } else if (this.scroll) {
          this.$store.commit('entities/website-threads/SET_SCROLL', null)
        }
      }
    }

    // get the thread index
    // index() {
    //   return Thread.all().indexOf(Thread.find(this.thread.id));
    // }
  }
}
