import Thread from "@models/WebsiteThread";
import { make } from "vuex-pathify";

const state = {
  me: {}
};

const mutations = {
  ...make.mutations(state)
};

const getters = {
  assignedUsers: state => {
    let userIds = _.uniq(Thread.all().map(obj => obj.assigned));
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
