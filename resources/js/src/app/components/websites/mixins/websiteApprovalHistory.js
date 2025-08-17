import Website from "@models/Website";
import time from "@app/mixins/time";

export default {
  mixins: [time],
  computed: {
    website() {
      return Website.query().first();
    },
    websiteApprovalHistory() {
      return this.website.embedded("approval_history");
    },
    websiteApprovalText() {
      let latest = _.first(this.websiteApprovalHistory);
      if (!latest?.author_name || !latest?.date) {
        return;
      }
      return this.sprintf(
        this.__("By %1s on %2s", "project-huddle"),
        latest.author_name,
        this.localTime(latest.date)
      );
    },
  },
};
