// map arguments to field
export default function (route) {
  const wpApiSettings = window.wpApiSettings || {}
  const modelFields = {}

  if (!wpApiSettings.schema || !wpApiSettings.schema.namespace) {
    return
  }

  // get route endpoints
  const routeEndpoint =
    wpApiSettings.schema.routes[
      '/' + wpApiSettings.schema.namespace + '/' + route
    ]

  /**
   * Build the args based on route endpoint data.
   */
  _.each(routeEndpoint.endpoints, endpoint => {
    // Add post and edit endpoints as model args.
    if (
      _.includes(endpoint.methods, 'POST') ||
      _.includes(endpoint.methods, 'PUT')
    ) {
      // Add any non empty args, merging them into the args object.
      if (!_.isEmpty(endpoint.args)) {
        _.each(endpoint.args, (arg, key) => {
          const normalize = {
            integer: 'number',
            boolean: 'boolean',
            string: 'string'
          }

          // set model fields
          modelFields[key] = {
            default: arg.default,
            type: normalize[arg.type] ? normalize[arg.type] : 'attr'
          }
        })
      }
    }
  })

  // add items that are default to all models
  _.extend(modelFields, {
    id: {
      default: 0,
      type: 'number'
    },
    _embedded: {
      default: {},
      type: 'attr'
    },
    _links: {
      default: {},
      type: 'attr'
    }
  })

  return modelFields
}
