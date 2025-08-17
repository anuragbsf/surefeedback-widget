// libraries
import Vue from 'vue'
import Vuex from 'vuex'
import VuexORM from '@vuex-orm/core'

import Website from '@app/store/models/Website'
import Page from '@app/store/models/Page'
import WebsiteThread from '@app/store/models/WebsiteThread'
import Comment from '@app/store/models/Comment'
import User from '@app/store/models/User'
import Media from '@app/store/models/Media'
import Activity from '@app/store/models/Activity'

// optional configuration
import pathify from './pathify'

import ui from './modules/ui'
import pages from './modules/pages'
import websites from './modules/websites'
import threads from './modules/threads'
import comments from './modules/comments'
import users from './modules/users'
import activity from './modules/activity'

Vue.use(Vuex)

// Create a new instance of Database.
const database = new VuexORM.Database()

// Register Models to Database.
database.register(Website, websites)
database.register(Page, pages)
database.register(WebsiteThread, threads)
database.register(Comment, comments)
database.register(User, users)
database.register(Activity, activity)
database.register(Media)

// todo: remove on prod
// import createLogger from "vuex/dist/logger";

// store
const store = new Vuex.Store({
  modules: {
    ui
  },
  plugins: [
    pathify.plugin,
    VuexORM.install(database)
    // createLogger()
  ]
})

window.ph = window.ph || {}
_.extend(ph, {
  store: store
})

export default store
