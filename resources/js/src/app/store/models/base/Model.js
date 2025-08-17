import { Model as coreModel } from "@vuex-orm/core";

export default class Model extends coreModel {
  get isNew() {
    return !(
      !isNaN(this.$id) &&
      parseInt(Number(this.$id)) == this.$id &&
      !isNaN(parseInt(this.$id, 10))
    );
  }

  get isDraft() {
    return this.id === "draft";
  }

  get api_url() {
    return this?._links?.self?.[0]?.href;
  }

  get parent_post_type() {
    return this?._links?.up?.[0]?.post_type;
  }

  embedded(resource) {
    return this?._embedded?.[resource]?.[0];
  }

  linked(resource) {
    return this?._links?.[resource]?.[0];
  }
}
