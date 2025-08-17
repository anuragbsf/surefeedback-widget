'use strict'

// global window instance
window.ph = window.ph || {}

// import vue
import Vue from 'vue'

// devtools
Vue.config.devtools = true

// global exports
const util = require("@app/utility/functions.js");
import { createHooks } from "@wordpress/hooks";
_.extend(ph, {
  vue: Vue,
  util: util,
  hooks: createHooks(),
  data: phSettings.data,
});

import "@app/utility/translate";
import "@app/utility/errors";

// dashboard router
import store from './store'

import SubscribedProjectsShortcode from '@app/views/subscribed-projects-shortcode.vue'
import ProjectShortcode from '@app/views/project-shortcode.vue'

// element language
import lang from 'element-ui/lib/locale/lang/en'
import locale from 'element-ui/lib/locale'
locale.use(lang)

// global api
import phApi from '@app/store/ajax/ph-fetch-vue'
Vue.use(phApi)

// element global loading directive
import { Loading, MessageBox, Message, Notification } from 'element-ui'
Vue.use(Loading.directive)

// message and message box
Vue.prototype.$msgbox = MessageBox
Vue.prototype.$alert = MessageBox.alert
Vue.prototype.$confirm = MessageBox.confirm
Vue.prototype.$prompt = MessageBox.prompt
Vue.prototype.$notify = Notification
Vue.prototype.$message = Message

// themed element stuff
import '@app/ui/admin.scss'

import { __ } from "@app/utility/translation-functions";

// components
import LargeTimeline from '@app/components/activity/large-timeline.vue'
import MockupsList from '@app/components/mockups/mockups-list.vue'
import WebsitesList from '@app/components/websites/websites-list.vue'
import ProjectOverview from '@app/components/projects/project-overview-no-vuex.vue'

import VueRouter from 'vue-router'
Vue.use(VueRouter)

// latest activity list
jQuery(document).ready(() => {
  store.set('me/item', ph.data.me)
  jQuery('.ph-dashboard-shortcode').each((index, item) => {
    const $item = jQuery(item)
    let routes = []
    let defaultRoute = ''

    // add activity route if not specified
    if (_.isUndefined($item.data('activity')) || $item.data('activity')) {
      defaultRoute = '/activity'
      routes.push({
        name: 'activity',
        path: '/activity(/)?(page/)?:page(\\d+)?',
        component: LargeTimeline,
        props: {
          filter: !!+$item.data('filter'),
          subscribeControls: !!+$item.data('subscribe-controls')
        },
        title: __('Activity', 'project-huddle')
      })
    }

    // add mockup route unless specified
    if (_.isUndefined($item.data('mockups')) || $item.data('mockups')) {
      defaultRoute = !defaultRoute ? '/mockups' : defaultRoute
      routes.push({
        name: 'mockups',
        path: '/mockups(/)?(page/)?:page(\\d+)?',
        name: 'mockups',
        component: MockupsList,
        props: {
          filter: !!+$item.data('filter'),
          subscribeControls: !!+$item.data('subscribe-controls'),
          columns: $item.data('columns') || 3,
          perPage: $item.data('per-page') || 8
        },
        title: __('Mockups', 'project-huddle')
      })

      routes.push({
        name: 'mockup',
        path: '/mockup/:id(\\d+)(/)?(page/)?:page(\\d+)?',
        component: ProjectOverview,
        props: (route) => ({
          projectId: route.params.id,
          type: 'mockups',
          backButton: true,
          drawer: !!route.params.itemId,
          taskDrawer: !!route.params.taskId
        }),
        children: [
          {
            name: 'mockups:item',
            path: 'item/:itemId',
            meta: {
              type: 'mockups'
            },
            children: [
              {
                name: 'mockups:item:task',
                path: 'task/:taskId',
                meta: {
                  type: 'mockups'
                }
              }
            ]
          }
        ]
      })
    }

    // add mockup route unless specified
    if (_.isUndefined($item.data('websites')) || $item.data('websites')) {
      defaultRoute = !defaultRoute ? '/websites' : defaultRoute
      routes.push({
        name: 'websites',
        path: '/websites(/)?(page/)?:page(\\d+)?',
        name: 'websites',
        component: WebsitesList,
        props: {
          filter: !!+$item.data('filter'),
          subscribeControls: !!+$item.data('subscribe-controls'),
          columns: 4,
          perPage: $item.data('per-page') || 8,
          type: 'websites',
          layout: 'list'
        },
        title: __('Websites', 'project-huddle')
      })
      routes.push({
        name: 'website',
        path: '/website/:id(\\d+)(/)?(page/)?:page(\\d+)?',
        component: ProjectOverview,
        props: (route) => ({
          projectId: parseInt(route.params.id),
          type: 'websites',
          backButton: true,
          drawer: !!route.params.itemId,
          taskDrawer: !!route.params.taskId
        }),
        children: [
          {
            name: 'websites:item',
            path: 'item/:itemId',
            meta: {
              type: 'websites'
            },
            children: [
              {
                name: 'websites:item:task',
                path: 'task/:taskId',
                meta: {
                  type: 'websites'
                }
              }
            ]
          }
        ]
      })
    }
    // default route
    routes.push({ path: '/', redirect: defaultRoute })
    routes.push({ path: '*', redirect: defaultRoute })

    routes = ph.hooks.applyFilters('ph.dashboardShortcode.routes', routes)

    const router = new VueRouter({ routes })

    // default subscribed
    router.beforeEach((to, from, next) => {
      if (_.isUndefined(to.query.project_member)) {
        to.query.project_member = true
      }
      next()
    })

    new SubscribedProjectsShortcode({
      el: item,
      store: store,
      router: router,
      methods: {
        scrollTop () {
          jQuery('html, body').animate(
            {
              scrollTop: jQuery('.ph-dashboard').offset().top - 100
            },
            350
          )
        }
      },
      data: jQuery(item).data()
    })
  })

  jQuery('.ph-project-shortcode').each(function (index, item) {
    new ProjectShortcode({
      el: item,
      methods: {
        scrollTop () {
          jQuery('html, body').animate(
            {
              scrollTop: jQuery('.ph-project-shortcode').offset().top - 100
            },
            350
          )
        }
      },
      store,
      data: jQuery(item).data()
    })
  })
})
