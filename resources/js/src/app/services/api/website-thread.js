import methods from '@app/store/ajax/generic-methods'
import buildDefaultAjax from '@app/store/ajax/build-default-ajax.js'

export default buildDefaultAjax({
  http: {
    url: '/website-thread'
  },
  methods: methods
})
