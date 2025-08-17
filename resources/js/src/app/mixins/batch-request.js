import Batch from '@app/services/api/batch'
export default {
  methods: {
    batchRequest (requests, message = false) {
      return new Promise((resolve, reject) => {
        Batch.$update({
          query: {
            requests
          }
        })
          .then(data => {
            message &&
              this.$message({
                showClose: true,
                message,
                type: 'success'
              })
            resolve(data)
          })
          .catch((...args) => {
            this.$message({
              showClose: true,
              message: this.__(
                'Something went wrong. Please reload the page and try again.',
                'project-huddle'
              ),
              type: 'error'
            })
            reject(args)
          })
      })
    }
  }
}
