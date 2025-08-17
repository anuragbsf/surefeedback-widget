// User Model
import Model from "./base/Model";
import mapFields from "@app/utility/map-fields";
import { get, mimeTypes } from "@app/utility/functions";
export default class Version extends Model {
  // This is the name used as module name of the Vuex Store.
  static entity = "versions";

  // same as mockup image
  static modelFields = mapFields("mockup-image");

  // map fields from schema
  static fields() {
    let schema = {};
    _.each(this.modelFields, (value, key) => {
      schema[key] = this[value.type](value.default);
    });
    schema._mediaURL = this.attr("");
    schema.parent = this.number(0);
    schema.currentVersion = this.boolean(false);
    schema.version = this.boolean(true);
    return schema;
  }

  static methodConf = {
    http: {
      url: "/mockup-image"
    },
    methods: {
      $fetch: {
        name: "fetch",
        http: {
          url: "/:parent/versions",
          method: "get"
        }
      },
      $get: {
        name: "get",
        http: {
          url: "/:parent/versions/:id",
          method: "get"
        }
      },
      $delete: {
        name: "delete",
        http: {
          url: "/:parent/versions/:id",
          method: "delete"
        }
      }
    }
  };

  static beforeCreate(model) {
    model.version = true;
  }

  // attached media
  get attached_media() {
    return this._embedded["wp:featuredmedia"][0];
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
    if (_.includes(mimeTypes(), get(["mime_type"], this.attached_media))) {
      url =
        get(["media_details", "sizes", "medium", "url"], this.attached_media) ||
        get(["url"], this.attached_media) ||
        get(["source_url"], this.attached_media);
    }

    // filter url response
    return ph.hooks.applyFilters("ph.image.getFeaturedMedia", url, this);
  }
}
