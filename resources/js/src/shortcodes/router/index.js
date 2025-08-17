// add vue-router
import Vue from 'vue'
import VueRouter from 'vue-router'
Vue.use(VueRouter)

import { __ } from '@app/utility/translation-functions'

// components
import LargeTimeline from '@app/components/activity/large-timeline.vue'
import MockupsList from '@app/components/mockups/mockups-list.vue'
import WebsitesList from '@app/components/websites/websites-list.vue'
import ProjectOverview from '@app/components/projects/project-overview-no-vuex.vue'

const routes = [
  { path: '/', redirect: '/activity' },
  {
    name: 'activity',
    path: '/activity(/)?(page/)?:page(\\d+)?',
    component: LargeTimeline,
    props: { filter: false },
    title: __('Activity', 'project-huddle')
  },
  {
    path: '/mockups(/)?(page/)?:page(\\d+)?',
    name: 'mockups',
    component: MockupsList,
    props: { filter: false, columns: 3, perPage: 8 },
    title: __('Mockups', 'project-huddle')
  },
  {
    path: '/mockup/:id(\\d+)(/)?(page/)?:page(\\d+)?',
    name: 'mockup',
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
  },
  {
    path: '/websites(/)?(page/)?:page(\\d+)?',
    name: 'websites',
    component: WebsitesList,
    props: {
      filter: false,
      columns: 4,
      perPage: 8,
      type: 'websites',
      layout: 'list'
    },
    title: __('Websites', 'project-huddle')
  },
  {
    path: '/website/:id(\\d+)(/)?(page/)?:page(\\d+)?',
    name: 'website',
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
  }
]

const router = new VueRouter()

// default subscribed
router.beforeEach((to, from, next) => {
  if (_.isUndefined(to.query.project_member)) {
    to.query.project_member = true
  }
  next()
})

export default router
