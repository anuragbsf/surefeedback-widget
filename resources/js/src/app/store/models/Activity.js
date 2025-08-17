import Comment from "@app/store/models/Comment";

export default class Activity extends Comment {
  // This is the name used as module name of the Vuex Store.
  static entity = "activity";
}
