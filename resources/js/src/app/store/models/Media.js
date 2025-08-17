import Model from "./base/Model";
import mapFields from "@app/utility/map-fields";
let { hooks } = window.ph || {};

export default class Media extends Model {
  // This is the name used as module name of the Vuex Store.
  static entity = "media";

  static modelFields = mapFields("media");

  // for the generic field type. The argument is the default value.
  static fields() {

    let schema = {};
    _.each(this.modelFields, (value, key) => {
      schema[key] = this[value.type](value.default);
    });
    _.extend(schema, {
      id: this.increment(),
      file: this.attr(null),
      media_details: this.attr({}),
      source_url: this.attr(""),
      link: this.attr("")
    });

    return schema;
    // return hooks.applyFilters("schema.Media", schema, this);
  }
}
