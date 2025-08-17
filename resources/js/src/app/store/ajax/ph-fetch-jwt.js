import phAjax from "./ph-ajax-jwt";
import { isValidURL } from "@app/utility/url";
import _get from "lodash.get";
import fetchAccessToken from "./token-functions";
import { error } from "@app/services/error-handing";
import "./jwt-actions";

let tries = 0;

// we're storing access token in memory so it can't be leaked
let access_token;
export async function getAccessToken() {
  let token = await fetchAccessToken();
  access_token = token;
  return !!token;
}

ph.hooks.addAction("refreshAccessToken", "project-huddle", getAccessToken);
ph.hooks.addAction("onAuthRefreshChanged", "project-huddle", (token) => {
  if (token) {
    getAccessToken();
  } else {
    access_token = null;
  }
});

// load
ph.hooks.doAction("load");

// request
export function request(endpoint, options, method = "GET") {
  return new Promise((resolve, reject) => {
    // trigger register
    if (method !== "GET" && window.disable_register !== false) {
      // only for not login stuff
      if (
        !["/users", "/users/login", "/users/logout", "/users/reset"].includes(
          endpoint
        )
      ) {
        let me = _get(ph, "store.state.entities.users.me");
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
    let data = options.data || {};

    // append access token
    if (access_token) {
      if (data instanceof FormData) {
        data.append("access_token", access_token);
      } else {
        data.access_token = access_token;
      }
    }

    // if not a get or post request, force post with method override
    method = method !== "GET" && method !== "POST" ? "POST" : method;

    let args = _.defaults(
      {
        url,
        method,
        data,
        ...(options.options || null),
        success: (...args) => {
          if (tries) {
            console.log("%SureFeedback: Success!", "color: #48bb78");
          }
          tries = 0;
          return resolve(args);
        },
        error: async (xhr, ...args) => {
          if (tries > 0) {
            error(xhr, ...args);
            if (
              [
                "rest_cookie_invalid_nonce",
                "rest_authentication_no_header",
                "rest_authentication_token_error",
                "rest_authentication_expired_bearer_token",
                "rest_authentication_invalid_refresh_token_reuse",
              ].includes(xhr?.responseJSON?.code)
            ) {
              this.$store.commit("ui/SET_DIALOG", {
                name: "register",
              });
              EventBus.$emit("notify", {
                type: "error",
                text: this.__(
                  "Your session has expired. Please login again.",
                  "project-huddle"
                ),
                duration: 5000,
              });
            }
            return reject(xhr, ...args);
          }
          tries++;
          try {
            console.log(
              "%SureFeedback: Refreshing access token...",
              "color: #ed8936"
            );
            await getAccessToken();
            console.log(
              "%SureFeedback: Retrying request...",
              "color: #ecc94b"
            );
            return resolve(request(endpoint, options, method));
          } catch (e) {
            error(xhr, ...args);
            return reject(e);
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
    console.log("pst");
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
