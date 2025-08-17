import Model from "./base/Model";
import mapFields from "@app/utility/map-fields";
import methods from "@app/store/ajax/generic-methods";

export default class User extends Model {
  // This is the name used as module name of the Vuex Store.
  static entity = "users";

  // same as mockup image
  static modelFields = mapFields("users");

  // map fields from schema
  static fields() {
    let schema = {};
    _.each(this.modelFields, (value, key) => {
      schema[key] = this[value.type](value.default);
    });

    _.extend(schema, {
      avatar_urls: this.attr({}),
      hasAvatar: this.boolean(false),
    });

    return schema;
  }

  static methodConf = {
    http: {
      url: "/users",      
    },
    methods: methods,
  };
}
