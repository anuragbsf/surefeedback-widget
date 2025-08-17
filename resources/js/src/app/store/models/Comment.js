import Model from "./base/Model";
import mapFields from "@app/utility/map-fields";
import _get from "lodash.get";
import methods from "@app/store/ajax/generic-methods";
import Media from "./Media";
window.ph = window.ph || {};

export default class Comment extends Model {
  // This is the name used as module name of the Vuex Store.
  static entity = "comments";

  // same as mockup image
  static modelFields = mapFields("comments");

  // requests
  static methodConf = {
    http: {
      url: "/comments"
    },
    methods: methods
  };

  // map fields from schema
  static fields() {
    let schema = {};
    _.each(this.modelFields, (value, key) => {
      schema[key] = this[value.type](value.default);
    });

    _.extend(schema, {
      id: this.uid(),
      post: this.uid(),
      author_avatar_urls: this.attr({}),
      approval: this.boolean(false),
      type: this.attr(""),
      link: this.attr(""),
      attachment_ids: this.attr([]),
      attachments: this.hasManyBy(Media, "attachment_ids"),
      is_private: this.boolean(false),
      is_status: this.string('active'),
    });

    if (ph?.hooks) {
      schema = ph.hooks.applyFilters("schema.Comment", schema, this);
    }

    return schema;
  }

  get post_type() {
    return this?._links?.up?.[0]?.post_type;
  }
}
