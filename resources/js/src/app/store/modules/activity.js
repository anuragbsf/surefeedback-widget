import { make } from "vuex-pathify";
import Api from "@app/services/api/comment.js";

const state = {
  items: [],
  loaded: false,
  fetching: false,
  totalPages: 0,
  total: 0,
  currentPage: 1
};
const getters = {
  ...make.getters(state)
};
const mutations = {
  ...make.mutations(state)
};
const actions = {
  // automatically create only `setItems()` action
  ...make.actions("items"),
  ...make.actions("fetching"),
  ...make.actions("totalPages"),
  ...make.actions("total"),
  ...make.actions("currentPage"),

  loadItems: async ({ dispatch }, payload) => {
    dispatch("setFetching", true);

    return new Promise((resolve, reject) => {
      let page = payload.page ? payload.page : 1;
      Api.$fetch({
        query: _.defaults(payload, {
          per_page: 5,
          page: 1
        })
      })
        .then(([data, success, xhr]) => {
          dispatch("setItems", data);
          dispatch("setCurrentPage", page);
          dispatch(
            "setTotalPages",
            parseInt(xhr.getResponseHeader("X-WP-TotalPages"))
          );
          dispatch("setTotal", parseInt(xhr.getResponseHeader("X-WP-Total")));
          resolve(data);
        })
        .finally(() => {
          dispatch("setFetching", false);
        });
    });
  }
};

export default {
  namespaced: true,
  actions,
  state,
  getters,
  mutations
};
