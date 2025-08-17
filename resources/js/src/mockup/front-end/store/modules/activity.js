import http from "@app/store/ajax/ph-fetch-cookie";
import { error } from "@app/services/error-handing";
import _get from "lodash.get";
import { make } from "vuex-pathify";

const state = {
  fetching: false,
  projectId: 0,
  loading: false,
  fetching: false,
  totalPages: 0,
  total: 0,
  page: 1,
  filter: "all",
  type: "all",
  author: 0,
};

const mutations = {
  ...make.mutations(state),
  SET_PROJECT(state, id) {
    state.projectId = id;
  },
  SET_PAGINATION(state, xhr) {
    state.totalPages = parseInt(xhr.getResponseHeader("X-WP-TotalPages"));
    state.total = parseInt(xhr.getResponseHeader("X-WP-Total"));
  },
  SET_AUTHOR(state, id) {
    state.author = id;
  },
};

const actions = {
  async fetch({ commit, dispatch, state, rootGetters }, payload = {}) {
    let response;
    commit("SET_LOADING", true);
    dispatch("deleteAll"); // delete all by default

    try {
      response = await http.get("/comments", {
        params: prepareRequestArgs({ state, rootGetters }),
      });
    } catch (e) {
      error(e);
      throw e;
    } finally {
      commit("SET_LOADING", false);
    }

    let [data, _, xhr] = response;
    commit("SET_PAGINATION", xhr);
    dispatch("create", { data }); // replace existing data
  },

  async more({ commit, dispatch, state, rootGetters }, payload) {
    // only if we have more
    if (state.totalPages && state.page >= state.totalPages) {
      return;
    }

    // paginate
    commit("SET_PAGE", state.page + 1);
    commit("SET_FETCHING", true);

    let response;

    try {
      response = await http.get("/comments", {
        params: prepareRequestArgs({ state, rootGetters }),
      });
    } catch (e) {
      error(e);
      throw e;
    } finally {
      commit("SET_FETCHING", false);
    }

    let [data, _, xhr] = response;
    commit("SET_PAGINATION", xhr);
    dispatch("insert", { data });
  },
};

const prepareRequestArgs = function({ state, rootGetters }) {
  let params = {
    page: state.page,
    project: state.projectId,
    type: state.type,
    _embed: true,
  };
  // if current, only get items from image comment ids and image id.
  if (state.filter === "current") {
    let threads = _.pluck(rootGetters["entities/mockup-threads/current"], "id");
    let item = rootGetters["entities/images/current"];
    params.post = [...threads, ...[item.id]];
  }
  if (state.author) {
    params.author = state.author;
  }

  return params;
};

export default {
  namespaced: true,
  state,
  mutations,
  actions,
};
