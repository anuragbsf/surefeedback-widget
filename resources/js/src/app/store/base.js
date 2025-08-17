import http from "@app/store/ajax/ph-fetch-cookie";
import { error } from "@app/services/error-handing";

export function makeActions(endpoint) {
  return {
    async post(
      { commit, dispatch, getters, rootGetters },
      { data, params = {} }
    ) {
      let response;

      try {
        response = await http.post(`/${endpoint}`, {
          data: _.omit(data, ["date_gmt", "id"]),
          params,
        });
      } catch (e) {
        // handle error
        error(e);
        // bubble up
        throw e;
      }

      await dispatch("insertOrUpdate", {
        data: response[0],
      });
      return response;
    },

    async patch({ dispatch }, { post, data, params = {} }) {
      // bail if not saved yet
      if (!post.api_url) {
        return false;
      }

      let response;

      try {
        response = await http.patch(post.api_url, {
          data,
          params,
        });
      } catch (e) {
        // handle error
        error(e);
        // bubble up
        throw e;
      }

      await dispatch("insertOrUpdate", {
        data: response[0],
      });

      return response;
    },

    /**
     * Fetch Posts
     */
    async fetch({ dispatch, state }, { params }) {
      let response;

      try {
        response = await http.get(`/${endpoint}/`, {
          params: _.extend(params, {
            project: ph.data.id,
          }),
        });
      } catch (e) {
        // handle error
        error(e);
        // bubble up
        throw e;
      }

      let [data] = response;
      dispatch("insertOrUpdate", { data });
      return response;
    },

    /**
     * Untrash the post
     */
    async untrash({ dispatch }, post) {
      return dispatch("patch", {
        post,
        data: {
          status: "publish",
        },
      });
    },

    /**
     * Trash the post
     */
    async trash({ dispatch }, { post }) {
      if (!post) {
        return false;
      }
      let cached = post;
      if (post.api_url) {
        await http.delete(post.api_url);
      }
      await post.$delete();
      return cached;
    },
  };
}
