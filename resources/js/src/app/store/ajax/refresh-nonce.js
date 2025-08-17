export default function() {
  return new Promise((resolve, reject) => {
    console.log("Refreshing stale nonce...");
    // get rest nonce
    jQuery.ajax({
      method: "POST",
      url: wpApiSettings.ajaxurl,
      data: {
        action: "ph_rest_nonce",
      },
      success: (nonce) => {
        console.log("Refreshed!");
        wpApiSettings.nonce = nonce;
        resolve(nonce);
      },
      error: (...args) => {
        reject(args);
      },
    });
  });
}
