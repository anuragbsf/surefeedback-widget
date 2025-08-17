import phAjax from "@app/store/ajax/ph-ajax";
import { get } from "@app/utility/functions";

// build methods based on model
export default function(Model) {
  let actions = {};

  // if we have actions
  if (Model.methodConf && Model.methodConf.methods) {
    // add each action
    _.each(Model.methodConf.methods, function(method, index, methods) {
      actions["$" + method.name] = async (context, params) => {
        return new Promise((resolve, reject) => {
          let commit = get(["options", "commit"], params);

          if (_.isNull(commit) || commit) {
            Model.commit(state => {
              state.fetching = true;
            });
          }

          // replace or insert
          let replace = get(["options", "replace"], params)
            ? "create"
            : "insert";

          jQuery.ajax(
            _.defaults(
              {
                url:
                  wpApiSettings.root +
                  "projecthuddle/v2" +
                  transformParams(method.name, Model, params),
                method: method.http.method,
                cache: false, // don't cache due to back button issues
                data: get(["query"], params),
                success: function(data, textStatus, request) {
                  if (_.isNull(commit) || commit) {
                    Model[replace]({
                      data
                    });

                    Model.commit(state => {
                      state.fetching = false;

                      // maybe set pagination
                      let pages = request.getResponseHeader("X-WP-TotalPages");
                      let total = request.getResponseHeader("X-WP-Total");

                      if (pages && total) {
                        state.totalPages = parseInt(pages);
                        state.total = parseInt(total);
                      }
                    });
                  }

                  resolve([data, textStatus, request]);
                },
                error: function(xhr, textStatus, errorThrown) {
                  console.error([xhr, textStatus, errorThrown]);
                  reject([xhr, textStatus, errorThrown]);
                }
              },
              phAjax
            )
          );
        });
      };
    });
  }

  return actions;
}

/**
 * Transform Params and Return Endpoint
 * @param {string} type
 * @param {object} model
 * @param {object} config
 */
function transformParams(type, model, config = {}) {
  let endpoint = `${model.methodConf.http.url}${
    model.methodConf.methods["$" + type].http.url
  }`;
  let params = _.map(endpoint.match(/(\/?)(\:)([A-z]*)/gm), param => {
    return param.replace("/", "");
  });

  _.forEach(params, param => {
    const paramValue = _.has(config.params, param.replace(":", ""))
      ? config.params[param.replace(":", "")]
      : "";
    endpoint = endpoint.replace(param, paramValue).replace("//", "/");
  });
  return endpoint;
}
