/**
 * Transform Params and Return Endpoint
 * @param {string} type
 * @param {object} model
 * @param {object} config
 */
export default function (type, methodConf, config = {}) {
  let endpoint = `${methodConf.http.url}${
    methodConf.methods['$' + type].http.url
  }`
  const params = _.map(endpoint.match(/(\/?)(\:)([A-z]*)/gm), param => {
    return param.replace('/', '')
  })

  _.forEach(params, param => {
    const paramValue = _.has(config.params, param.replace(':', ''))
      ? config.params[param.replace(':', '')]
      : ''
    endpoint = endpoint.replace(param, paramValue).replace('//', '/')
  })
  return endpoint
}
