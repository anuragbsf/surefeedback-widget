import Vuex from 'vuex'
import VuexORM from '@vuex-orm/core'
import database from './database'

// optional configuration
import pathify from './pathify'

// models
import Image from './models/Image'
import Mockup from './models/Mockup'
import Comment from './models/Comment'
import Version from './models/Version'
import User from './models/User'

// modules
import images from './modules/images'
import mockups from './modules/mockups'
import comments from './modules/comments'
import activity from './modules/activity'
import versions from './modules/versions'
import members from './modules/members'
import users from './modules/users'
import newContent from '@app/store/modules/new-content'

Vue.use(Vuex)

Vue.config.devtools = true

import me from '@app/store/modules/me'

database.register(Image, images)
database.register(Mockup, mockups)
database.register(Comment, comments)
database.register(Version, versions)
database.register(User, users)

const store = new Vuex.Store({
  modules: {
    activity,
    me,
    newContent,
    members
  },
  plugins: [VuexORM.install(database), pathify.plugin]
})

export default store
