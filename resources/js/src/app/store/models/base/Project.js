import Model from "./Model";

export default class Project extends Model {
  get isApproved() {
    return (
      this?.items_status?.total &&
      this?.items_status?.approved >= this?.items_status?.total
    );
  }
}
