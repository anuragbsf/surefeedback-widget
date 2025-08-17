import Thread from "@models/MockupThread";
import { make } from "vuex-pathify";

const state = {
  me: {}
};

const mutations = {
  ...make.mutations(state)
};

const getters = {
  assignedUsers: (state, getters, rootState, rootGetters) => {
    let userIds = _.uniq(
      rootGetters["entities/mockup-threads/all"].map(thread => thread.assigned)
    );
    return _.filter(state.data, function(user) {
      return _.contains(userIds, user.id);
    });
  }
};

export default {
  namespaced: true,
  getters,
  mutations,
  state
};
