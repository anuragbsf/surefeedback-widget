import Vuex from 'vuex'
import VuexORM from '@vuex-orm/core'
import database from './database'

// models
import Page from './models/Page'
import Website from './models/Website'
import WebsiteThread from './models/WebsiteThread'
import Comment from './models/Comment'
import Activity from './models/Activity'

// modules
import pages from './modules/pages'
import websites from './modules/websites'
import websiteThreads from './modules/website-threads'
import comments from './modules/comments'
import activity from './modules/activity'

Vue.use(Vuex)

Vue.config.devtools = true

database.register(Page, pages)
database.register(Website, websites)
database.register(WebsiteThread, websiteThreads)
database.register(Comment, comments)
database.register(Activity, activity)

const store = new Vuex.Store({
  plugins: [VuexORM.install(database)]
})

export default store
