export default {
  url: "",
  method: "GET",
  dataType: "json",
  beforeSend: (xhr) => xhr.setRequestHeader("X-WP-Nonce", wpApiSettings.nonce),
  complete: (xhr) => {
    // update nonce
    var returnedNonce = xhr.getResponseHeader('X-WP-Nonce')
    if (returnedNonce && wpApiSettings.nonce !== returnedNonce) {
      wpApiSettings.nonce = returnedNonce
    }
  },
};
