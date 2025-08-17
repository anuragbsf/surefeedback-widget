import { sync } from 'vuex-pathify'

export default {
  computed: {
    newContent: sync('newContent/content')
  },

  methods: {
    beforeTaskClose (done) {
      if (!this.newContent || this.newContent == '<p></p>') {
        done()
        return
      }

      this.$confirm(
        this.__('Do you want to discard your comment text?', 'project-huddle'),
        this.__('Warning', 'project-huddle'),
        {
          confirmButtonText: this.__('OK', 'project-huddle'),
          cancelButtonText: this.__('Cancel', 'project-huddle'),
          type: 'warning',
          center: true
        }
      )
        .then(() => {
          this.newContent = ''
          done()
        })
        .catch(_ => {})
    }
  }
}
