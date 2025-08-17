import { make } from "vuex-pathify";
import Api from "@app/services/api/user";

const state = {
  items: [],
  loaded: false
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

  // manually add load items action
  loadItems({ dispatch }, project_id) {
    return new Promise((resolve, reject) => {
      if (!project_id) {
        console.error("No project ID specified");
        return;
      }
      Api.$fetch({
        query: {
          project: project_id,
          per_page: 100
        }
      }).then(([data, success, xhr]) => {
        dispatch("setItems", data);
        resolve(data);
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
