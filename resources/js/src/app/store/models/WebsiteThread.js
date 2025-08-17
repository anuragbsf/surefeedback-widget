import Model from "./base/Model";
import mapFields from "@app/utility/map-fields";
import _get from "lodash.get";
import Comment from "./Comment";
import Media from "./Media";
import methods from "@app/store/ajax/generic-methods";

export default class WebsiteThread extends Model {
  // This is the name used as module name of the Vuex Store.
  static entity = "website-threads";

  // same as mockup image
  static modelFields = mapFields("website-thread");

  // requests
  static methodConf = {
    http: {
      url: "/website-thread",
    },
    methods: methods,
  };

  // map fields from schema
  static fields() {
    let schema = {};
    _.each(this.modelFields, (value, key) => {
      schema[key] = this[value.type](value.default);
    });

    _.extend(schema, {
      id: this.uid(),
      comments_count: this.number(0),
      activity_count: this.number(0),
      date_gmt: this.attr(""),
      x: this.number(-100),
      y: this.number(-100),
      content: this.attr({}),
      type: this.attr(""),
      link: this.attr(""),
      screenshot: this.attr(null),
      item_id: this.number(0),
      project_id: this.number(0),
      comments: this.hasMany(Comment, "post"),
      attachment_ids: this.attr([]),
      attachments: this.hasManyBy(Media, "attachment_ids"),
      estimated: this.boolean(false),
      orphaned: this.boolean(false),
      strategy: this.attr({}),
      disabled: this.attr(false),
      syncing: this.attr(false),
      is_private: this.boolean(false),
      is_status: this.string('active'),
    });

    return schema;
  }

  get post_type() {
    return _get(this, "_links.up[0].post_type");
  }
}
