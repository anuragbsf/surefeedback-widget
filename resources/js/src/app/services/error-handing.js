import _get from 'lodash.get'
import { EventBus } from '@app/utility/event-bus'
import { __, _x, _nx, sprintf } from '@app/utility/translation-functions'

export function error(error) {
  if (!_.isObject(error) && !_.isArray(error)) {
    return
  }

  if (_.isArray(error)) {
    error = error[0]
  }

  if (_get(error, 'responseJSON.message')) {
    if (
      _.contains(
        [
          "rest_cookie_invalid_nonce",
          "rest_authentication_no_header",
          "rest_authentication_token_error",
          "rest_authentication_expired_bearer_token",
          "rest_authentication_invalid_refresh_token_reuse",
        ],
        error?.responseJSON?.code
      )
    ) {
      ph.hooks.doAction("onAuthStateChanged", null);
      ph.hooks.doAction("reAuth");
      return;
    }

    EventBus.$emit("notify", {
      type: "error",
      text: error?.responseJSON?.message,
      duration: 5000,
    });
  }
}

const MyPlugin = {
  install (Vue, options) {
    Vue.prototype.$error = error
  }
}
export default MyPlugin
