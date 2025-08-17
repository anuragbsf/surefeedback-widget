import Comment from "@app/store/models/Comment";
import phAjax from "@app/store/ajax/ph-ajax";

export default {
  actions: {
    fetch: async (context, payload, rootState) => {
      return new Promise((resolve, reject) => {
        jQuery.ajax(
          _.defaults(
            {
              url: wpApiSettings.root + "projecthuddle/v2/comments",
              data: _.defaults(payload, {
                per_page: 5,
                page: 1
              }),
              success: function(data, textStatus, request) {
                // add versions
                Comment.insert({
                  data: data
                });

                resolve([data, textStatus, request]);
              }
            },
            phAjax
          )
        );
      });
    }
  }
};
