import { make } from "vuex-pathify";
import _get from "lodash.get";
import { getAccessToken } from "@app/store/ajax/ph-fetch-jwt";

const state = {
  panel: "",
  iframe: true,
  token: {
    fetched: false,
    found: false,
  },
  tooltip: {
    text: "",
    top: null,
    left: null,
    show: false,
  },
  toolbar: {
    minimize: false,
  },
  commentMode: false,
  showResolved: false,
  hideComments: false,
  fetching: {
    comments: false,
  },
  approvalType: PH_Settings?.approval?.approval_type,
  dialog: {
    name: "",
    message: "",
    title: "",
    type: "",
    model: {},
    success: null,
    error: null,
  },
};
const getters = {
  ...make.getters(state),
  approvalType: (state) => (website) => {
    if (website.approved) {
      return "project";
    } else {
      return state.approvalType;
    }
  },
};
const mutations = {
  ...make.mutations(state),
  SET_APPROVAL_TYPE(state, payload) {
    state.approvalType = payload;
  },
  SET_COMMENT_MODE(state, payload) {
    state.commentMode = payload;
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

const actions = {
  async getAccessToken({ state }) {
    // bail if already fetched
    if (state.token.fetched) {
      return;
    }

    try {
      state.token.found = await getAccessToken();
    } finally {
      state.token.fetched = true;
    }

    return state.token.found;
  },
};

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions,
};
