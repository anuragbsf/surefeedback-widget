import Page from "@models/Page";
import http from "@app/store/ajax/ph-fetch-jwt";

const actions = {
  async patch({ dispatch }, { site, data }) {
    // not saved yet
    if (!site.api_url) {
      return false;
    }

    let response;

    try {
      response = await http.patch(site.api_url, {
        data,
        params: {
          _embed: true,
          _expand: {
            all: "all",
          },
        },
      });
    } catch (e) {
      // bubble up
      throw e;
    }

    await dispatch("update", {
      data: response[0],
    });
    return response;
  },

  async toggleApproval({ dispatch, commit }, site) {
    let approved = site ? !site.approved : true;

    await site.$update({
      approved,
    });

    return await dispatch("patch", {
      site,
      data: {
        approved,
      },
    });
  },
};
export default {
  namespaced: true,
  actions,
};
