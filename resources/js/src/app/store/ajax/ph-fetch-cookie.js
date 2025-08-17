import phAjax from "./ph-ajax";
import { isValidURL } from "@app/utility/url";

let tries = 0;

export function refreshNonce() {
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

export function request(endpoint, options, method = "GET") {
  return new Promise((resolve, reject) => {
    // trigger register
    if (method !== "GET" && window.disable_register !== false) {
      // only for not login stuff
      if (
        endpoint !== "/users" &&
        endpoint !== "/users/login" &&
        endpoint !== "/users/reset"
      ) {
        let me = ph?.store?.state?.entities?.users?.me;
        if (!me || !me.id) {
          reject("register");
          return;
        }
      }
    }

    // set param options
    options = options || {};
    options.params = _.extend(options.params || {}, {
      _method: method, // set method query var for older servers
    });

    // set base
    let base = isValidURL(endpoint)
      ? endpoint
      : wpApiSettings.root + "projecthuddle/v2" + endpoint;
    let url = base + "?" + jQuery.param(options.params);
    let data = options.data;

    // if not a get or post request, force post with method override
    method = method !== "GET" && method !== "POST" ? "POST" : method;

    let args = _.defaults(
      {
        url,
        method,
        data,
        ...(options.options || null),
        success: (...args) => {
          tries = 0;
          return resolve(args);
        },
        error: (xhr, ...args) => {
          let code = xhr?.responseJSON?.code;

          if (tries > 0) {
            return reject(xhr, ...args);
          }

          if (
            code &&
            _.contains(
              ["rest_authentication_no_header", "rest_cookie_invalid_nonce"],
              code
            )
          ) {
            tries++;
            refreshNonce()
              .then(() => {
                console.log("redo request");
                resolve(request(endpoint, options, method));
              })
              .catch((...args) => {
                reject(args);
              });
          } else {
            return reject(xhr, ...args);
          }
        },
      },
      phAjax
    );
    jQuery.ajax(args);
  });
}

export default {
  get: (endpoint, options) => {
    return request(endpoint, options, "GET");
  },
  post: (endpoint, options) => {
    return request(endpoint, options, "POST");
  },
  put: (endpoint, options) => {
    return request(endpoint, options, "PUT");
  },
  patch: (endpoint, options) => {
    return request(endpoint, options, "PATCH");
  },
  delete: (endpoint, options) => {
    return request(endpoint, options, "DELETE");
  },
};
