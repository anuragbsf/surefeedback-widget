import _get from 'lodash.get'
import phAjax from '@app/store/ajax/ph-ajax'

export default {
  methods: {
    _embedded (item, resource) {
      const embedded = _get(item, ['_embedded', resource, 0])
      const linked = _get(item, ['_links', resource, 0, 'href'])

      if (embedded) {
        return embedded
      }

      if (linked) {
        // do multiple get
        jQuery.ajax(
          _.defaults(
            {
              url: linked,
              method: 'GET',
              data: {
                _embed: true
              },
              success: data => {
                this.$set(item._embedded, resource, [data])
              },
              error: (...args) => {
                console.error(args)
              }
            },
            phAjax
          )
        )
      }
    }
  }
}
