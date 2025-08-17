import { make } from "vuex-pathify";

const state = {
  controls: true
};
const getters = {
  ...make.getters(state)
};
const mutations = {
  ...make.mutations(state)
};

export default {
  namespaced: true,
  state,
  getters,
  mutations
};
