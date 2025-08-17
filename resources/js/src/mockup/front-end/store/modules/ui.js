import { make } from "vuex-pathify";

const state = {
  panel: "",
  iframe: false,
  scale: 1,
  toolbarHeight: 0,
  scroll: {
    left: 0,
    top: 0,
  },
  settingsDialog: false,
  toolbar: {
    minimize: false,
  },
  versions: {},
  grid: {
    open: false,
    filter: "all",
  },
  commentMode: true,
  showResolved: false,
  hideComments: false,
  fetching: {
    comments: false,
  },
  dialog: {
    name: "",
    message: "",
    title: "",
    type: "",
    data: {},
    model: {},
    success: null,
    error: null,
  },
  tooltip: {
    text: "",
    top: null,
    left: null,
    show: false,
  },
};
const getters = {
  ...make.getters(state),
};
const mutations = {
  ...make.mutations(state),
  SET_SCALE(state, payload) {
    state.scale = payload < 15 ? Math.max(0.15, payload) : 15;
  },
  // set active dialog
  SET_DIALOG(state, payload) {
    state.dialog = _.defaults(payload, state.dialog);
  },
  SET_TOOLTIP(state, payload) {
    state.tooltip = _.defaults(payload, state.tooltip);
  },
  TOGGLE_TOOLBAR_MINIMIZE(state) {
    state.toolbar.minimize = !state.toolbar.minimize;
  },
  HIDE_TOOLTIP(state) {
    state.tooltip = {
      text: "",
      top: null,
      left: null,
      show: false,
    };
  },
  RESET_DIALOG(state) {
    state.dialog = {
      name: "",
      message: "",
      title: "",
      model: {},
      success: null,
      error: null,
    };
  },
};

export default {
  namespaced: true,
  state,
  getters,
  mutations,
};
