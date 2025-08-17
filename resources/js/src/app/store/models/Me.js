import mapFields from "@app/utility/map-fields";
import User from "./User";
import methods from "@app/store/ajax/generic-methods";

export default class Me extends User {
  // This is the name used as module name of the Vuex Store.
  static entity = "me";

  // same as mockup image
  static modelFields = mapFields("users/me");

  // map fields from schema
  static fields() {
    let schema = {};
    _.each(this.modelFields, (value, key) => {
      schema[key] = this[value.type](value.default);
    });

    return schema;
  }

  static methodConf = {
    http: {
      url: "/users/me"
    },
    methods: methods
  };
}
