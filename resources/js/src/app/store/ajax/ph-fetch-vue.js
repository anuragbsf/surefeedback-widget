const MyPlugin = {
  install(Vue, options) {
    if (options?.jwt) {
      Vue.prototype.$http = require("./ph-fetch-jwt").default;
    } else {
      Vue.prototype.$http = require("./ph-fetch-cookie").default;
    }
  },
};
export default MyPlugin;
