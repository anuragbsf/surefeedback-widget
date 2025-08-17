import phAjax from "@app/store/ajax/ph-ajax";
import { get } from "@app/utility/functions";
import transformParams from "@app/store/ajax/transform-params.js";
import "promise-polyfill/src/polyfill";

// build methods based on model
export default function(methodConf) {
  let actions = {};

  _.each(methodConf.methods, function(method, index, methods) {
    actions["$" + method.name] = async params => {
      // return a promise
      return new Promise((resolve, reject) => {
        jQuery.ajax(
          _.defaults(
            {
              url:
                wpApiSettings.root +
                "projecthuddle/v2" +
                transformParams(method.name, methodConf, params),
              method: method.http.method,
              cache: false, // don't cache due to back button issues
              data: get(["query"], params),
              success: function(data, textStatus, request) {
                // resolve
                resolve([data, textStatus, request]);
              },
              error: function(xhr, textStatus, errorThrown) {
                console.error(xhr, textStatus, errorThrown);
                reject([xhr, textStatus, errorThrown]);
              }
            },
            phAjax
          )
        );
      });
    };
  });

  return actions;
}
