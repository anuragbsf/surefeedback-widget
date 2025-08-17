import { get } from "@app/utility/functions";
import Image from "@app/store/models/Image.js";
import Version from "@app/store/models/Version.js";

import phAjax from "@app/store/ajax/ph-ajax";

export default {
  state: {},
  mutations: {
    // set media with image id as key
    setVersionMedia: ({ media }, [item, data]) => {
      Vue.set(media, item.id, data);
    }
  },
  actions: {
    $fetch: async (context, args) => {
      let image = Image.find(args.where ? args.where : args.id);

      return new Promise((resolve, reject) => {
        jQuery.ajax(
          _.defaults(
            {
              url: get(["_links", "versions", 0, "href"], image),
              method: "GET",
              data: {
                _embed: 1,
                per_page: 50,
                orderby: "date",
                order: "desc",
                page: 1
              },
              success: function(data, textStatus, request) {
                // add current version to list and set as current
                let imageJson = image.$toJson();
                imageJson.parent = image.id;
                imageJson.currentVersion = true;
                data.push(imageJson);

                // add versions
                Version.insert({
                  data: data
                });

                // resolve
                resolve(data);
              }
            },
            phAjax
          )
        );
      });
    },

    // Fetch the latest versions
    fetchVersions: async (context, [item, args]) => {
      return new Promise((resolve, reject) => {
        let link = get(["_links", "versions", 0, "href"], item);
        if (!link) {
          reject("This does not have any versions");
        }
        jQuery.ajax({
          url: link,
          data: _.defaults(args, {
            _embed: 1,
            project: item.parent_id,
            per_page: 50,
            orderby: "date",
            order: "desc",
            page: 1
          }),
          method: "GET",
          dataType: "json",
          beforeSend: function(xhr) {
            xhr.setRequestHeader("X-WP-Nonce", wpApiSettings.nonce);
          },
          success: function(data, textStatus, request) {
            context.commit("setVersions", [item, data]);
            resolve(true);
          },
          error: function(error) {
            reject(error);
            console.error(arguments);
          }
        });
      });
    },

    fetchVersionMedia: async (context, [item]) => {
      let embedded = get(
        ["_embedded", "wp:featuredmedia", 0],
        state.versions[item.id]
      );

      if (embedded) {
        commit("setMedia", [image, embedded]);
        return;
      }
    }
  }
};
