import { make } from "vuex-pathify";

const state = {
  me: {},
};

const mutations = {
  ...make.mutations(state),
};

export default {
  namespaced: true,
  mutations,
  state,
};
