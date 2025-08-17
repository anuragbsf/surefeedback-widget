import Mockup from "@app/store/models/Mockup";
import phAjax from "@app/store/ajax/ph-ajax";

export default {
  actions: {
    get: async (context, args) => {
      return new Promise((resolve, reject) => {
        let project_id = args.where ? args.where : args.id;
        let dataArgs = args.data ? args.data : {};

        Mockup.commit(state => {
          state.fetching = true;
        });

        jQuery.ajax(
          _.defaults(
            {
              url: wpApiSettings.root + "projecthuddle/v2/mockup/" + project_id,
              data: dataArgs,
              success: function(data, textStatus, request) {
                // add versions
                Mockup.insert({
                  data: data
                });

                Mockup.commit(state => {
                  state.fetching = false;
                  state.totalPages = parseInt(
                    request.getResponseHeader("X-WP-TotalPages")
                  );
                  state.total = parseInt(
                    request.getResponseHeader("X-WP-Total")
                  );
                });

                resolve([data, textStatus, request]);
              }
            },
            phAjax
          )
        );
      });
    },

    fetch: async (context, args) => {
      return new Promise((resolve, reject) => {
        let dataArgs = args.data ? args.data : {};
        let replace =
          args.options && args.options.replace ? "create" : "insert";

        Mockup.commit(state => {
          state.fetching = true;
        });

        jQuery.ajax(
          _.defaults(
            {
              url: wpApiSettings.root + "projecthuddle/v2/mockup/",
              data: _.defaults(dataArgs, {
                per_page: context.state.perPage,
                page: context.state.currentPage
              }),
              success: function(data, textStatus, request) {
                Mockup[replace]({
                  data: data
                });

                Mockup.commit(state => {
                  state.fetching = false;
                  state.totalPages = parseInt(
                    request.getResponseHeader("X-WP-TotalPages")
                  );
                  state.total = parseInt(
                    request.getResponseHeader("X-WP-Total")
                  );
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
