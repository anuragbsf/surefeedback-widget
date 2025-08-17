// libraries
import Vue from 'vue'
import Vuex from 'vuex'
import VuexORM from '@vuex-orm/core'

import Mockup from '@app/store/models/Mockup'
import Image from '@app/store/models/Image'
import MockupThread from '@app/store/models/MockupThread'
import Comment from '@app/store/models/Comment'
import User from '@app/store/models/User'
import Media from '@app/store/models/Media'
import Activity from '@app/store/models/Activity'
import Version from '@models/Version'

// optional configuration
import pathify from './pathify'

import ui from './modules/ui'
import images from './modules/images'
import mockups from './modules/mockups'
import threads from './modules/threads'
import comments from './modules/comments'
import users from './modules/users'
import activity from './modules/activity'

Vue.use(Vuex)

// Create a new instance of Database.
const database = new VuexORM.Database()

// Register Models to Database.
database.register(Mockup, mockups)
database.register(Image, images)
database.register(MockupThread, threads)
database.register(Comment, comments)
database.register(User, users)
database.register(Activity, activity)
database.register(Media)
database.register(Version)

// store
const store = new Vuex.Store({
  modules: {
    ui
  },
  plugins: [pathify.plugin, VuexORM.install(database)]
})

window.ph = window.ph || {}
_.extend(ph, {
  store: store
})

export default store
