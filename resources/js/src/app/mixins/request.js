import phAjax from '@app/store/ajax/ph-ajax'

export default {
  methods: {
    $get (request) {
      request.method = 'GET'
      return this.$request(request)
    },
    $create (request) {
      request.method = 'POST'
      return this.$request(request)
    },
    $update (request) {
      request.method = 'PATCH'
      return this.$request(request)
    },
    $trash (request) {
      request.method = 'DELETE'
      return this.$request(request)
    },
    $request (request) {
      return new Promise((resolve, reject) => {
        jQuery.ajax(
          _.defaults(
            {
              url: request.url,
              method: request.method,
              data: request.data,
              success: (...args) => {
                resolve(...args)
              },
              error: (...args) => {
                reject(...args)
              }
            },
            phAjax
          )
        )
      })
    }
  }
}
