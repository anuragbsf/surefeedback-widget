// expired nonce
export default function (model) {
  return new Promise((resolve, reject) => {
    // get rest nonce
    jQuery.ajax({
      method: 'POST',
      url: wpApiSettings.ajaxurl,
      data: {
        action: 'ph_rest_nonce'
      },
      success: nonce => {
        model.endpointModel.set('nonce', nonce)
        wpApiSettings.nonce = nonce
        resolve(nonce)
      },
      error: reject
    })
  })
}
