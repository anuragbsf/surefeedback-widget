import http from "@app/store/ajax/ph-fetch-jwt";
import Vue from "vue";
import Page from "@models/Page";
import { make } from "vuex-pathify";
import { __ } from "@app/utility/translation-functions";
import _get from "lodash.get";

const state = {
  active: null, // currently active thread
  hover: null, // currently hovered thread
  scroll: null, // currently scrolled to thread
  loaded: false,
  resolvedLoaded: false,
  loading: false,
  status: 'All',
  fetching: false,
  filters: {
    assigned: null,
    pages: {
      current: "current",
      options: {
        all: __("All Pages", "project-huddle"),
        current: __("This Page", "project-huddle"),
      },
    },
  },
  filtered: {
    params: {
      per_page: 100,
      page: 1,
    },
    total: 0,
    totalPages: 0,
  },
  newContent: {},
};

const mutations = {
  ...make.mutations(state),
  SET_SCROLL(state, id) {
    state.scroll = id;
    state.active = id;
  },
  SET_NEW_CONTENT(state, { id, content }) {
    Vue.set(state.newContent, id, content);
  },
};

const getters = {
  newContentById: (state) => (id) => {
    return state.newContent[id];
  },
  filtered: (state, getters, rootState) => {
    return getters
      .query()
      .where((_record, query) => {
        if (_.isNumber(state.filters.assigned) && state.filters.assigned) {
          query.where("assigned", state.filters.assigned);
        } else if (state.filters.assigned == "unassigned") {
          query.where("assigned", 0);
        }
        return query;
      })
      .where((thread) => {
        if (rootState.ui.showResolved) {
          return true;
        }
        if (_.contains([state.active, state.hover, state.scroll], thread.id)) {
          return true;
        }
        return !thread.resolved;
      })
      .orderBy((thread) => {
        return thread.date_gmt ? thread.date_gmt : -1;
      });
  },
  currentPageUnfiltered: (state, getters, rootState) => {
    return getters
      .query()
      .where("parent_id", rootState.entities.pages.current)
      .orderBy((thread) => {
        return thread.date_gmt ? thread.date_gmt : -1;
      })
      .get();
  },

  currentPage: (state, getters, rootState) => {
    return getters
      .query()
      .where("parent_id", rootState.entities.pages.current)
      .where((_record, query) => {
        if (_.isNumber(state.filters.assigned) && state.filters.assigned) {
          query.where("assigned", state.filters.assigned);
        } else if (state.filters.assigned == "unassigned") {
          query.where("assigned", 0);
        }
        return query;
      })
      .where((thread) => {
        if (rootState.ui.showResolved) {
          return true;
        }
        if (_.contains([state.active, state.hover, state.scroll], thread.id)) {
          return true;
        }
        return !thread.resolved;
      })
      .orderBy((thread) => {
        return thread.date_gmt ? thread.date_gmt : -1;
      });
  },
  otherPages: (state, getters, rootState) => {
    return getters
      .query()
      .where("parent_id", (value) => value !== rootState.entities.pages.current)
      .get();
  },
};

const actions = {
  async post({ commit, state, dispatch, getters, rootGetters }, thread) {
    thread.$update({ syncing: true });
    let data = thread.$toJson(),
      response;

    // normalize content
    data.comments[0].content = data.comments[0].content.rendered;
    delete data.comments[0].id;

    try {
      response = await http.post("/website-thread", {
        data: _.omit(data, ["date_gmt", "id", "$id", "syncing"]),
        params: {
          _embed: true,
        },
      });
    } catch (e) {
      // handle error
      // error(e);
      // bubble up
      throw e;
    }

    let [saved] = response;

    // prevent jank
    saved.x = thread.x;
    saved.y = thread.y;

    let { pages, "website-threads": threads } = await Page.insertOrUpdate({
      where: saved.parent_id,
      data: {
        id: saved.parent_id,
        page_url: saved.page_url,
        threads: [saved],
      },
    });

    // transfer any new content to new thread.
    commit("SET_NEW_CONTENT", {
      id: threads[0].id,
      content: getters.newContentById(thread.id),
    });

    // make sure current page is set as current
    commit("entities/pages/SET_CURRENT", pages[0], { root: true });

    let active = state.active === thread.id ? threads[0].id : null;

    // delete old thread
    thread.$delete();

    if (active) {
      // maybe set new one as active
      commit("SET_ACTIVE", active);
      Vue.nextTick(() => {
        commit("SET_ACTIVE", active);
      });
    }

    return threads[0];
  },

  async patch({ dispatch }, { thread, data }) {
    if (!thread.api_url) {
      // not saved yet
      return false;
    }

    let response;

    try {
      response = await http.patch(thread.api_url, {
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
      // error(e);
      // bubble up
      throw e;
    }

    await dispatch("insertOrUpdate", {
      data: response[0],
    });
    return response;
  },

  async fetch({ dispatch, state }, { params }) {
    let response;

    try {
      response = await http.get("/website-thread/", {
        params: _.extend(params, {
          project: ph.data.id,
          _embed: true,
          _signature: _get(parent, ["window", "PH_Website", "signature"]) || "",
        }),
      });
    } catch (e) {
      // handle error
      // error(e);
      // bubble up
      throw e;
    }

    let [data] = response;
    dispatch("insertOrUpdate", { data });
    return response;
  },

  async fetchFiltered({ dispatch, state }) {
    return await dispatch("fetch", {
      params: state.filtered.params,
    });
  },

  async untrash({ dispatch }, thread) {
    return dispatch("patch", {
      thread,
      data: {
        status: "publish",
      },
    });
  },

  async trash({ dispatch }, { thread }) {
    let cached = thread;
    await thread.$delete();
    if (thread.api_url) {
      await http.delete(thread.api_url);
    }
    return cached;
  },

  async fetchPageThreads(
    { dispatch, rootState },
    { page_id, resolved = false }
  ) {
    let [data] = await http.get("/website-thread/", {
      params: {
        parent_id: page_id,
        _expand: {
          all: "all",
        },
        per_page: 500,
        _embed: true,
        include_resolved: resolved,
        _signature: parent?.window?.PH_Website?.signature || "",
      },
    });

    dispatch("insertOrUpdate", { data });
    return data;
  },
};

export default {
  namespaced: true,
  getters,
  mutations,
  actions,
  state,
};
