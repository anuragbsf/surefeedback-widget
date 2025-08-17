// map arguments to field
export default function (route, fields) {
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
          // set model field defaults
          modelFields[key] = arg.default
        })
      }
    }
  })

  // add items that are default to all models
  _.extend(modelFields, {
    id: 0,
    _embedded: {},
    _links: {}
  })

  // add additional fields
  _.extend(modelFields, fields)

  return modelFields
}
