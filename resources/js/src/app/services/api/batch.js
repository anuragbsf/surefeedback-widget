import buildDefaultAjax from '@app/store/ajax/build-default-ajax.js'

export default buildDefaultAjax({
  http: {
    url: '/batch'
  },
  methods: {
    $update: {
      name: 'update',
      http: {
        url: '/',
        method: 'put'
      }
    }
  }
})
