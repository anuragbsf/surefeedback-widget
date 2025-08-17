import Vuex from 'vuex'
import VuexORM from '@vuex-orm/core'
import database from './database'

// models
import Image from './models/Image'
import Mockup from './models/Mockup'
import Comment from './models/Comment'
import Activity from './models/Activity'
import Version from './models/Version'

// modules
import images from './modules/images'
import mockups from './modules/mockups'
import comments from './modules/comments'
import activity from './modules/activity'
import versions from './modules/versions'

Vue.use(Vuex)

Vue.config.devtools = true

database.register(Image, images)
database.register(Mockup, mockups)
database.register(Comment, comments)
database.register(Activity, activity)
database.register(Version, versions)

const store = new Vuex.Store({
  plugins: [VuexORM.install(database)]
})

export default store
