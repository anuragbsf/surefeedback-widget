// User Model
import Model from "./base/Model";
import Version from "./Version";
import Thread from "./MockupThread";
import mapFields from "@app/utility/map-fields";
import { mimeTypes } from "@app/utility/functions";
import methods from "@app/store/ajax/generic-methods";

export default class Image extends Model {
  // This is the name used as module name of the Vuex Store.
  static entity = "images";

  static modelFields = mapFields("mockup-image");

  // List of all fields (schema) of the post model. `this.attr` is used
  // for the generic field type. The argument is the default value.
  static fields() {
    let schema = {};
    _.each(this.modelFields, (value, key) => {
      schema[key] = this[value.type](value.default);
    });
    _.extend(schema, {
      id: this.uid(),
      versions: this.hasMany(Version, "parent_id"),
      threads: this.hasMany(Thread, "parent_id"),
      _mediaFull: this.attr(""),
      _mediaThumbnail: this.attr(""),
      canvas: this.attr(null),
      model_type: this.attr(""),
      link: this.attr(""),
    });
    return schema;
  }

  static methodConf = {
    http: {
      url: "/mockup-image",
    },
    methods: methods,
  };

  get currentVersion() {
    return true;
  }

  get width() {
    return ph.hooks.applyFilters(
      "ph.image.width",
      this?.attached_media?.media_details?.width,
      this
    );
  }

  get height() {
    return ph.hooks.applyFilters(
      "ph.image.featuredMediaHeight",
      this?.attached_media?.media_details?.height
    );
  }

  // attached media
  get attached_media() {
    return this?._embedded?.["wp:featuredmedia"]?.[0];
  }

  get attached_media_link() {
    return this?._links?.["wp:featuredmedia"]?.[0].href;
  }

  get thumb() {
    // allows for a custom url to override attached media
    if (this._mediaThumbnail) {
      return this._mediaThumbnail;
    }

    // we make sure we have embedded media or fetch
    if (!this.attached_media) {
      return "";
    }

    let url = "";

    ph.hooks.doAction("ph.image.getFeaturedMedia", this, "thumbnail");

    // get it if it's an image
    if (
      _.includes(mimeTypes(), this?.attached_media?.mime_type) ||
      _.includes(mimeTypes(), this?.attached_media?.mime)
    ) {
      url =
        this?.attached_media?.media_details?.sizes?.medium_large?.source_url ||
        this?.attached_media?.media_details?.sizes?.large?.source_url ||
        this?.attached_media?.url ||
        this?.attached_media?.source_url;
    }

    // filter url response
    return ph.hooks.applyFilters("ph.image.getFeaturedMedia", url, this);
  }

  // get url from attached media
  get url() {
    // allows for a custom url to override attached media
    if (this._mediaFull) {
      return this._mediaFull;
    }

    // we make sure we have embedded media or fetch
    if (!this.attached_media) {
      return "";
    }

    let url = "";

    ph.hooks.doAction("ph.image.getFeaturedMedia", this, "full");

    // get it if it's an image
    if (
      _.includes(mimeTypes(), this?.attached_media?.mime_type) ||
      _.includes(mimeTypes(), this?.attached_media?.mime)
    ) {
      url = this?.attached_media?.url || this?.attached_media?.source_url;
    }

    // filter url response
    return ph.hooks.applyFilters("ph.image.getFeaturedMedia", url, this);
  }
}
