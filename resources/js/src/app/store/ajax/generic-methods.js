export default {
  $fetch: {
    name: 'fetch',
    http: {
      url: '',
      method: 'get'
    }
  },
  $get: {
    name: 'get',
    http: {
      url: '/:id',
      method: 'get'
    }
  },
  $create: {
    name: 'create',
    http: {
      url: '',
      method: 'post'
    }
  },
  $update: {
    name: 'update',
    http: {
      url: '/:id',
      method: 'patch'
    }
  },
  $delete: {
    name: 'delete',
    http: {
      url: '/:id',
      method: 'delete'
    }
  }
}
