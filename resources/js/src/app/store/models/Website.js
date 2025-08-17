// Post Model
import Project from "./base/Project";
import Comment from "./Comment";
import Page from "./Page";
import mapFields from "@app/utility/map-fields";
import _get from "lodash.get";
import methods from "@app/store/ajax/generic-methods";

export default class Website extends Project {
  static entity = "websites";

  static state = {
    search: "",
    projectMember: true,
    fetching: false,
    currentPage: 1,
    perPage: 10,
    total: 0,
    totalPages: 0,
  };

  static modelFields = mapFields("website");

  static fields() {
    let schema = {};
    _.each(this.modelFields, (value, key) => {
      schema[key] = this[value.type](value.default);
    });
    _.extend(schema, {
      items_status: this.attr({}),
      resolve_status: this.attr({}),
      link: this.attr(""),
      post_type: this.string("website"),
      pages: this.hasMany(Page, "parent_id"),
      comments: this.hasMany(Comment, "project_id"),
    });
    return schema;
  }

  static methodConf = {
    http: {
      url: "/website",
    },
    methods: methods,
  };

  // embedded members
  get members() {
    return _get(this, "_embedded.members.0");
  }

  get api_url() {
    return _get(this, "_links.self[0].href");
  }
}
