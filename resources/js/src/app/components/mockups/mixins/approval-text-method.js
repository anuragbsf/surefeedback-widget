import Image from "@models/Image";
import Mockup from "@models/Mockup";

export default {
  methods: {
    approvalText(image) {
      let lastApproval = image?.embedded("approval_history")?.[0];

      if (!lastApproval && Image.getters("allApproved")) {
        lastApproval = Mockup.query()
          .first()
          ?.embedded("approval_history")?.[0];
      }

      if (
        !image?.approved ||
        !lastApproval?.author_name ||
        !lastApproval?.date
      ) {
        return "";
      }

      return this.sprintf(
        this.__("By %1s on %2s", "project-huddle"),
        lastApproval?.author_name,
        this.localTime(lastApproval?.date)
      );
    },
  },
};
