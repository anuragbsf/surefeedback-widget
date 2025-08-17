import { make } from "vuex-pathify";
import { makeActions } from "@app/store/base";
import _get from "lodash.get";
import router from "@mockup/router";

const state = {};

const getters = {
  ...make.getters(state),
  allApproved(state, getters) {
    return (
      getters
        .query()
        .where("approved", false)
        .count() === 0
    );
  },
  bySlug: (state, getters) => (slug) => {
    return getters
      .query()
      .where("slug", slug)
      .first();
  },
  current: (state, getters, rootState) => {
    return getters.bySlug(_get(rootState, "route.params.slug"));
  },
};

const mutations = {
  ...make.mutations(state),
};
const actions = {
  // automatically create only `setItems()` action
  ...make.actions("items"),
  ...makeActions("image"),
  next({ state, getters, rootState }) {
    let items = getters
      .query()
      .orderBy("menu_order")
      .get();

    var keys = _.keys(items);

    // get index of current
    let index = items
      .map(function(x) {
        return x.id;
      })
      .indexOf(getters.current.id);

    let image = false;
    if (index + 1 < keys.length) {
      image = items[keys[index + 1]];
    } else {
      image = getters
        .query()
        .orderBy("menu_order")
        .first();
    }
    router.push({ name: "image", params: { slug: image.slug } });
  },
  previous({ state, getters }) {
    let items = getters
      .query()
      .orderBy("menu_order")
      .get();

    var keys = _.keys(items);

    // get index of current
    let index = items
      .map(function(x) {
        return x.id;
      })
      .indexOf(getters.current.id);

    let image = false;
    if (index - 1 >= 0) {
      image = items[keys[index - 1]];
    } else {
      image = getters
        .query()
        .orderBy("menu_order")
        .last();
    }
    router.push({ name: "image", params: { slug: image.slug } });
  },
  async toggleApproval({ dispatch, commit }, image) {
    await image.$update({
      approved: !image.approved,
    });
    return await dispatch("patch", {
      post: image,
      data: {
        approved: !image.approved,
      },
    });
  },
};

export default {
  namespaced: true,
  actions,
  state,
  getters,
  mutations,
};
