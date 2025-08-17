import Vue from 'vue'
import Vuex from 'vuex'
Vue.use(Vuex)

import pathify from '@app/store/pathify.js'

// orm
import VuexORM from '@vuex-orm/core'
import database from '@app/store/database'

// images
import User from '@app/store/models/User'
import users from '@app/store/modules/users'
database.register(User, users)

// me
import me from '@app/store/modules/me'

// global unsaved content
import newContent from '@app/store/modules/new-content'

// images
import Image from '@app/store/models/Image'
import images from '@app/store/modules/images'
database.register(Image, images)

// mockups
import Mockup from '@app/store/models/Mockup'
import mockups from '@app/store/modules/mockups'
database.register(Mockup, mockups)

// threads
import MockupThread from '@app/store/models/MockupThread'
import mockupThreads from '@app/store/modules/mockup-threads'
database.register(MockupThread, mockupThreads)

// websites
import Page from '@app/store/models/Page'
import pages from '@app/store/modules/pages'
database.register(Page, pages)

// website
import Website from '@app/store/models/Website'
import websites from '@app/store/modules/websites'
database.register(Website, websites)

// threads
import WebsiteThread from '@app/store/models/WebsiteThread'
import websiteThreads from '@app/store/modules/website-threads'
database.register(WebsiteThread, websiteThreads)

// comment
import Comment from '@app/store/models/Comment'
import comments from '@app/store/modules/comments'
database.register(Comment, comments)

// activity
import Activity from '@app/store/models/Activity'
import activity from '@app/store/modules/activity-orm'
database.register(Activity, activity)

const store = new Vuex.Store({
  modules: {
    me,
    newContent
  },
  plugins: [VuexORM.install(database), pathify.plugin]
})

export default store
