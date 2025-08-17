// Post Model
import Project from "./base/Project";
import Image from "./Image";
import Comment from "./Comment";
import mapFields from "@app/utility/map-fields";
import { get } from "@app/utility/functions";
import methods from "@app/store/ajax/generic-methods";
export default class Mockup extends Project {
  static entity = "mockups";

  static state = {
    approval: "",
    search: "",
    projectMember: true,
    fetching: false,
    currentPage: 1,
    perPage: 10,
    total: 0,
    totalPages: 0,
  };

  static modelFields = mapFields("mockup");

  static fields() {
    let schema = {};
    _.each(this.modelFields, (value, key) => {
      schema[key] = this[value.type](value.default);
    });
    _.extend(schema, {
      items_status: this.attr({}),
      resolve_status: this.attr({}),
      link: this.attr(""),
      content: this.attr({}),
      post_type: this.string("mockup"),
      zoom: this.boolean(false),
      images: this.hasMany(Image, "parent_id"),
      comments: this.hasMany(Comment, "project_id"),
      model_type: this.attr(""),
    });
    return schema;
  }

  static methodConf = {
    http: {
      url: "/mockup",
    },
    methods: methods,
  };

  // embedded members
  get members() {
    return get(["_embedded", "members", 0], this);
  }

  // embedded members
  get embeddedImages() {
    return get(["_embedded", "images", 0], this);
  }
}
