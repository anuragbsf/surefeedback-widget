import { make } from "vuex-pathify";

const state = {
  step: 1,
  license: "",
  color: "",
  dark: {
    media: {},
    retina: false
  },
  light: {
    media: {},
    retina: false
  },
  sender: {
    name: "",
    email: ""
  },
  delivery: {
    throttle: "",
    daily: true,
    weekly: true
  },
  jetpack: {
    enabled: false,
    monitoring: false
  }
};

const mutations = {
  ...make.mutations(state)
};

export default {
  mutations,
  state
};
