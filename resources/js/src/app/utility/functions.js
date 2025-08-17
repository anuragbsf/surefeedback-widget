export function get (p, o) {
  return p.reduce((xs, x) => (xs && xs[x] ? xs[x] : null), o)
}

export function getOrFetch (instance, resource, args) {
  return new Promise((resolve, reject) => {
    // check for embedded resource
    let embedded = get(['_embedded', resource, 0], instance)

    if (!embedded) {
      embedded = get(['$attrs', '_embedded', resource, 0], instance)
    }

    if (embedded) {
      resolve({ data: embedded })
    }

    let linked = get(['$attrs', '_links', resource, 0, 'href'], instance)

    if (!linked) {
      linked = get(['_links', resource, 0, 'href'], instance)
    }

    if (!linked) {
      console.error('not linked', instance)
      reject()
    }

    jQuery.ajax({
      url: linked,
      data: _.defaults(args, {
        _expand: 1,
        per_page: 100,
        page: 1
      }),
      method: 'GET',
      dataType: 'json',
      beforeSend: function (xhr, request) {
        xhr.setRequestHeader('X-WP-Nonce', wpApiSettings.nonce)
      },
      success: (data, textState, response) => {
        resolve({ data, textState, response })
      },
      error: function (error) {
        console.error(error)
      }
    })
  })
}

export function mimeTypes () {
  return [
    'image/jpeg',
    'image/gif',
    'image/png',
    'image/bmp',
    'image/tiff',
    'image/x-icon'
  ]
}
