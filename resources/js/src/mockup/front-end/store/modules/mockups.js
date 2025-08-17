import { make } from "vuex-pathify";
import _get from "lodash.get";
import Image from "@models/Image";
import http from "@app/store/ajax/ph-fetch-cookie";
import { makeActions } from "@app/store/base";

const state = {
  item: {},
  loading: false,
};
const getters = {
  ...make.getters(state),
  author: (state) => {
    return _get(state.item, ["_embedded", "author", 0]);
  },
};
const mutations = {
  ...make.mutations(state),
};
const actions = {
  // automatically create only `setItems()` action
  ...make.actions("item"),
  ...makeActions("mockup"),
  async toggleApproval({ dispatch, commit, getters }, approved) {
    // build requests
    var requests = [];
    Image.all().forEach((image) => {
      requests.push({
        method: "PATCH",
        route: image?.linked("self")?.href,
        params: {
          approved: !approved,
        },
      });
    });

    let [response] = await http.post("/batch", {
      data: {
        requests,
      },
    });

    let mockup = getters.query().first();
    let [mockupData] = await http.get(mockup.linked("self").href, {
      params: {
        _embed: "approval_history",
      },
    });
    mockup.$update(mockupData);

    let data = Object.values(response);
    await Image.update({
      data,
    });
    return !approved;
  },
};

export default {
  namespaced: true,
  actions,
  state,
  getters,
  mutations,
};
