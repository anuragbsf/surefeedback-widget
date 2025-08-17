// User Model
import Model from "./base/Model";
import WebsiteThread from "./WebsiteThread";
import mapFields from "@app/utility/map-fields";
import { get, mimeTypes } from "@app/utility/functions";
import methods from "@app/store/ajax/generic-methods";
import _get from "lodash.get";

export default class Page extends Model {
  // This is the name used as module name of the Vuex Store.
  static entity = "pages";

  static modelFields = mapFields("website-page");

  // List of all fields (schema) of the post model. `this.attr` is used
  // for the generic field type. The argument is the default value.
  static fields() {
    let schema = {};
    _.each(this.modelFields, (value, key) => {
      schema[key] = this[value.type](value.default);
    });
    schema.threads = this.hasMany(WebsiteThread, "parent_id");
    schema.link = this.attr("");
    return schema;
  }

  static methodConf = {
    http: {
      url: "/website-page"
    },
    methods: methods
  };

  get currentVersion() {
    return true;
  }

  get api_url() {
    return _get(this, "_links.self[0].href");
  }

  // get url from attached media
  get url() {
    // allows for a custom url to override attached media
    if (this._mediaURL) {
      return this._mediaURL;
    }

    let url = "";

    ph.hooks.doAction("ph.image.getFeaturedMedia", this);

    // get it if it's an image
    if (
      _.includes(mimeTypes(), get(["mime_type"], this.attached_media)) ||
      _.includes(mimeTypes(), get(["mime"], this.attached_media))
    ) {
      url =
        get(["media_details", "sizes", "medium", "url"], this.attached_media) ||
        get(["url"], this.attached_media) ||
        get(["source_url"], this.attached_media);
    }

    // filter url response
    return ph.hooks.applyFilters("ph.image.getFeaturedMedia", url, this);
  }
}
