import http from "@app/store/ajax/ph-fetch-cookie";
import { error } from "@app/services/error-handing";

const actions = {
  async post({ commit, dispatch }, comment) {
    let data = comment.$toJson(),
      response;

    data.content = data.content.rendered;

    try {
      response = await http.post("/comments", {
        data: _.omit(data, ["id", "type"]),
        params: {
          _embed: true,
        },
      });
    } catch (e) {
      // handle error
      error(e);
      // bubble up
      throw e;
    }

    let saved = response[0];

    // insert, then delete
    await dispatch("insert", {
      data: saved,
    });
    dispatch("delete", comment.$id);
  },

  async patch({ dispatch }, { comment, data }) {
    if (!comment.api_url) {
      // not saved yet
      return false;
    }

    let response;

    try {
      response = await http.patch(comment.api_url, {
        data,
        params: {
          _embed: true,
          _expand: {
            all: "all",
          },
        },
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

  async trash({ dispatch }, comment) {
    try {
      await http.delete(comment.api_url);
    } catch (e) {
      // handle error
      error(e);
      // bubble up
      throw e;
    }
  },
};

export default {
  namespaced: true,
  actions,
};
