import Page from "@app/store/models/Page";
import Website from "@models/Website";
import http from "@app/store/ajax/ph-fetch-jwt";
import { make } from "vuex-pathify";
import { __ } from "@app/utility/translation-functions";
import _get from "lodash.get";

const state = {
  current: 0,
  filters: {
    approval: {
      current: "all",
      options: {
        all: __("All Pages", "project-huddle"),
        approved: __("Approved", "project-huddle"),
        unapproved: __("Unapproved", "project-huddle"),
      },
    },
  },
};

const getters = {
  current: (state) => {
    return Page.query()
      .whereId(state.current)
      .first();
  },
  approvalCount: (state, getters) => {
    return {
      approved: getters
        .query()
        .where("approved", true)
        .count(),
      total: getters.query().count(),
    };
  },
  filteredPages: (state, getters, rootState) => {
    let website = Website.query().first();

    if (website.approved) {
      if (
        state.filters.approval.current !== "approved" &&
        state.filters.approval.current !== "all"
      ) {
        return [];
      }
      return getters.all();
    }

    return getters
      .query()
      .where((_record, query) => {
        switch (state.filters.approval.current) {
          case "approved":
            query.where("approved", true);
            break;
          case "unapproved":
            query.where("approved", false);
            break;
        }
      })
      .get();
  },
};

const mutations = {
  ...make.mutations("filters"),
  // set current
  SET_CURRENT(state, page) {
    state.current = page ? page.id : 0;
  },
};

const actions = {
  async post({ commit, dispatch, rootGetters }, { page, data }) {
    data = data ? data : page.$toJson();
    let response;

    try {
      response = await http.post("/website-page", {
        data: _.omit(data, ["date_gmt", "id", "$id"]),
        params: {
          _embed: true,
        },
      });
    } catch (e) {
      // bubble up
      throw e;
    }

    let saved = response[0];

    // TODO: refactor when this issue is resolved: https://github.com/vuex-orm/vuex-orm/issues/416
    let { pages } = await dispatch("insert", {
      data: saved,
    });
    commit("SET_CURRENT", pages[0]);

    return response;
  },

  async patch({ dispatch }, { page, data }) {
    // not saved yet
    if (!page.api_url) {
      return false;
    }

    let response;

    try {
      response = await http.patch(page.api_url, {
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

    await dispatch("insertOrUpdate", {
      data: response[0],
    });
    return response;
  },

  async fetch({ dispatch }, { data, params }) {
    await http
      .get("/website-page/", {
        params: _.extend(params, {
          _signature: _get(parent, ["window", "PH_Website", "signature"]) || "",
        }),
      })
      .then(([data]) => {
        // add to collection
        console.log(data);
      })
      .catch((e) => {
        // bubble up
        throw e;
      });
  },

  async untrash({ dispatch }, page) {
    return dispatch("patch", {
      page,
      data: {
        status: "publish",
      },
    });
  },

  async trash({ dispatch }, { page }) {
    let cached = page;
    if (page.api_url) {
      await http.delete(page.api_url);
    }
    await page.$delete();
    return cached;
  },

  async createPage({ dispatch, commit }, data) {
    data = data || {
      website_id: ph.data.id,
      parent_id: ph.data.id,
      title: window.parent.document.title,
      page_url: window.parent.location.href
        .toString()
        .replace(window.parent.location.hash, ""),
    };

    return dispatch("post", { data });
  },

  async toggleApproval({ dispatch, commit }, page) {
    let approved = page ? !page.approved : true;

    if (page) {
      await page.$update({
        approved,
      });
    }

    if (page && page.api_url) {
      return await dispatch("patch", {
        page,
        data: {
          approved,
        },
      });
    } else {
      // post a new page
      return await dispatch("post", {
        data: {
          approved,
          parent_id: ph.data.id,
          website_id: ph.data.id,
          title: window.parent.document.title,
          page_url: window.parent.location.href
            .toString()
            .replace(window.parent.location.hash, ""),
        },
      });
    }
  },
};

export default {
  namespaced: true,
  actions,
  getters,
  mutations,
  state,
};
