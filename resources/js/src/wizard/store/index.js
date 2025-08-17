import Vue from 'vue'
import Vuex from 'vuex'
Vue.use(Vuex)

import defaultStore from './modules/default'
const store = new Vuex.Store(defaultStore)
export default store
