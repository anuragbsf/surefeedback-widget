/**
 * Build a helper function to retrieve related model.
 *
 * @param  {string} parentModel      The parent model.
 * @param  {int}    modelId          The model ID if the object to request
 * @param  {string} modelName        The model name to use when constructing the model.
 * @param  {string} embedSourcePoint Where to check the embedds object for _embed data.
 * @param  {string} embedCheckField  Which model field to check to see if the model has data.
 *
 * @return {Deferred.promise}        A promise which resolves to the constructed model.
 */
export default function (
  parentModel,
  modelId,
  modelName,
  embedSourcePoint,
  embedCheckField
) {
  var getModel, embeddeds, attributes, deferred

  deferred = jQuery.Deferred()
  embeddeds = parentModel.get('_embedded') || {}

  // Verify that we have a valid object id.
  if (!_.isNumber(modelId) || modelId === 0) {
    deferred.reject()
    return deferred
  }

  // If we have embedded object data, use that when constructing the getModel.
  if (embeddeds[embedSourcePoint]) {
    attributes = _.findWhere(embeddeds[embedSourcePoint], { id: modelId })
  }

  // Otherwise use the modelId.
  if (!attributes) {
    attributes = { id: modelId }
  }

  // Create the new getModel model.
  getModel = new wp.api.models[modelName](attributes)

  if (!getModel.get(embedCheckField)) {
    getModel.fetch({
      success: function (getModel) {
        deferred.resolve(getModel)
      },
      error: function (getModel, response) {
        deferred.reject(response)
      }
    })
  } else {
    // Resolve with the embedded model.
    deferred.resolve(getModel)
  }

  // Return a promise.
  return deferred.promise()
}

export function getFeaturedMedia () {
  return buildModelGetter(
    this,
    this.get('featured_media'),
    'Media',
    'wp:featuredmedia',
    'source_url'
  )
}
