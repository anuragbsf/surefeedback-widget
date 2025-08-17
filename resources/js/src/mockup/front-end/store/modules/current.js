import { make } from "vuex-pathify";

const state = {
  image: {},
  user: {}
};
const getters = {
  ...make.getters(state)
};
const mutations = {
  ...make.mutations(state)
};
const actions = {
  // automatically create only `setItems()` action
  ...make.actions("image")
};

export default {
  namespaced: true,
  actions,
  state,
  getters,
  mutations
};
