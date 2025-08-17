import { make } from "vuex-pathify";
import Vue from "vue";
import { makeActions } from "@app/store/base";
import http from "@app/store/ajax/ph-fetch-cookie";
import { error } from "@app/services/error-handing";
import Image from "@models/Image";
import router from "@mockup/router";

import { __ } from "@wordpress/i18n";

const state = {
  active: null, // currently active thread
  hover: null, // currently hovered thread
  scroll: null, // currently scrolled to thread
  loaded: false,
  resolvedLoaded: false,
  loading: false,
  status: 'All',
  fetching: false,
  filters: {
    assigned: null,
    images: {
      current: "current",
      options: {
        all: __("All Images", "project-huddle"),
        current: __("This Image", "project-huddle"),
      },
    },
  },
  filtered: {
    params: {
      per_page: 100,
      page: 1,
    },
    total: 0,
    totalPages: 0,
  },
  newContent: {},
};
const getters = {
  ...make.getters(state),
  newContentById: (state) => (id) => {
    return state.newContent[id];
  },
  all(state, getters) {
    return getters.query().get();
  },
  current: (state, getters, rootState, rootGetters) => {
    let image = rootGetters["entities/images/current"];
    return getters
      .query()
      .where("parent_id", image?.id)
      .orderBy((thread) => {
        return thread.date_gmt ? thread.date_gmt : -1;
      })
      .where((thread) => {
        if (rootState.ui.showResolved) {
          return true;
        }
        if (_.contains([state.active, state.hover, state.scroll], thread.id)) {
          return true;
        }
        return !thread.resolved;
      })
      .withAll()
      .get();
  },
  filteredList: (state, getters, rootState, rootGetters) => {
    let image = rootGetters["entities/images/current"];
    let status = rootGetters["entities/mockup-threads/status"]; 
    return rootState.ui.hideComments
      ? []
      : getters
          .query()
          .where((_record, query) => {
            if (_.isNumber(state.filters.assigned) && state.filters.assigned) {
              query.where("assigned", state.filters.assigned);
            } else if (state.filters.assigned == "unassigned") {
              query.where("assigned", 0);
            }
            if (state.filters.images.current === "current") {
              query.where("parent_id", image?.id);
            }
            return query;
          })
          .where((thread) => {
            if (rootState.ui.showResolved) {
              return true, thread.resolved == true;
            }
            if (
              _.contains([state.active, state.hover, state.scroll], thread.id)
            ) {
              return true;
            }
            if (status == "active") {
              return thread.is_status == "active";
            }
            if (status == "in_review") {
              return thread.is_status == "in_review";
            }
            if (status == "in_progress") {
              return thread.is_status == "in_progress";
            }
            if (status == "resolved") {
              return thread.resolved == true;
            }
            return !thread.resolved; 
          })
          .orderBy((thread) => {
            return thread.date_gmt ? thread.date_gmt : -1;
          })
          .withAll() 
          .get();
         
  },
  filtered: (state, getters, rootState, rootGetters) => {
    let image = rootGetters["entities/images/current"];
    return rootState.ui.hideComments
      ? []
      : getters
          .query()
          .where((_record, query) => {
            if (_.isNumber(state.filters.assigned) && state.filters.assigned) {
              query.where("assigned", state.filters.assigned);
            } else if (state.filters.assigned == "unassigned") {
              query.where("assigned", 0);
            }
            query.where("parent_id", image?.id);
            return query;
          })
          .where((thread) => {
            if (rootState.ui.showResolved) {
              return true;
            }
            if (
              _.contains([state.active, state.hover, state.scroll], thread.id)
            ) {
              return true;
            }
            return !thread.resolved;
          })
          .orderBy((thread) => {
            return thread.date_gmt ? thread.date_gmt : -1;
          })
          .withAll()
          .get();
  },
};
const mutations = {
  ...make.mutations(state),
  SET_SCROLL(state, id) {
    state.scroll = id;
    state.active = id;
  },
  SET_NEW_CONTENT(state, { id, content }) {
    Vue.set(state.newContent, id, content);
  },
};
const actions = {
  ...makeActions("mockup-thread"),
  async post({ commit, dispatch, getters, rootGetters }, thread) {
    let data = thread.$toJson(),
      response;

    // normalize content
    data.comments[0].content = data.comments[0].content.rendered;
    delete data.comments[0].id;

    try {
      response = await http.post("/mockup-thread", {
        data: _.omit(data, ["date_gmt", "id"]),
        params: {
          _embed: true,
        },
      });
    } catch (e) {
      // handle error
      error(e);
      // bubble up
      throw e;
    }

    let [saved] = response;

    await dispatch("insertOrUpdate", {
      data: saved,
    });

    // transfer any new content to new thread.
    commit("SET_NEW_CONTENT", {
      id: saved.id,
      content: getters.newContentById(thread.id),
    });

    // delete old thread
    thread.$delete();

    // set new one as active
    commit("SET_ACTIVE", saved.id);
    Vue.nextTick(() => {
      commit("SET_ACTIVE", saved.id);
    });

    return response;
  },
  navigate({ commit, dispatch, getters, rootGetters }, thread) {
    let image = rootGetters["entities/images/current"];
    let threadImage = Image.find(thread.parent_id);

    if (!threadImage) {
      return;
    }

    if (image?.id === threadImage?.id) {
      commit("SET_SCROLL", thread.id);
      return;
    }

    router.push(
      {
        name: "image",
        params: { slug: threadImage.slug },
      },
      () => {
        _.delay(() => {
          commit("SET_SCROLL", thread.id);
        }, 200);
      }
    );
  },
};

export default {
  namespaced: true,
  actions,
  state,
  getters,
  mutations,
};
