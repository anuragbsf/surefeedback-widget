// add vue-router
import Vue from 'vue'
import VueRouter from 'vue-router'
Vue.use(VueRouter)

import { __ } from '@app/utility/translation-functions'

// components
import Tasks from '@app/views/tasks.vue'
import LargeTimeline from '@app/components/activity/large-timeline.vue'
import MockupsList from '@app/components/mockups/mockups-list.vue'
import WebsitesList from '@app/components/websites/websites-list.vue'
import ProjectOverview from '@app/components/projects/project-overview-no-vuex.vue'

const routes = [
  { path: '/', redirect: '/tasks' },
  {
    title: __('Tasks', 'project-huddle'),
    name: 'tasks',
    meta: {
      pageTitle: __('Tasks', 'project-huddle'),
      pageIcon: 'el-icon-finished'
    },
    path: '/tasks(/)?(page/)?:page(\\d+)?',
    component: Tasks,
    props: (route) => ({
      filter: true,
      drawer: !!route.params.taskId
    }),
    children: [
      {
        name: 'task',
        path: 'task/:taskId',
        meta: {
          pageTitle: __('Tasks', 'project-huddle'),
          pageIcon: 'el-icon-finished'
        }
      }
    ]
  },
  {
    name: 'activity',
    path: '/activity(/)?(page/)?:page(\\d+)?',
    component: LargeTimeline,
    props: { filter: true },
    title: __('Activity', 'project-huddle'),
    meta: {
      pageTitle: __('Activity', 'project-huddle'),
      pageIcon: 'el-icon-bell'
    }
  },
  {
    name: 'mockups',
    path: '/mockups(/)?(page/)?:page(\\d+)?',
    component: MockupsList,
    props: { filter: true, columns: 4, perPage: 8 },
    title: __('Mockups', 'project-huddle'),
    meta: {
      pageTitle: __('Mockups', 'project-huddle'),
      pageIcon: 'el-icon-picture-outline-round'
    }
  },
  {
    name: 'mockup',
    path: '/mockup/:id(\\d+)(/)?(page/)?:page(\\d+)?',
    component: ProjectOverview,
    meta: {
      pageTitle: __('Mockups', 'project-huddle'),
      pageIcon: 'el-icon-picture-outline-round'
    },
    props: (route) => ({
      projectId: parseInt(route.params.id),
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
          pageTitle: __('Mockups', 'project-huddle'),
          pageIcon: 'el-icon-picture-outline-round',
          type: 'mockups'
        },
        children: [
          {
            name: 'mockups:item:task',
            path: 'task/:taskId',
            meta: {
              pageTitle: __('Mockups', 'project-huddle'),
              pageIcon: 'el-icon-picture-outline-round',
              type: 'mockups'
            }
          }
        ]
      }
    ]
  },
  {
    title: __('Websites', 'project-huddle'),
    path: '/websites(/)?(page/)?:page(\\d+)?',
    name: 'websites',
    component: WebsitesList,
    meta: {
      pageTitle: __('Websites', 'project-huddle'),
      pageIcon: 'el-icon-mouse'
    },
    props: {
      filter: true,
      columns: 4,
      perPage: 8,
      type: 'websites',
      layout: 'list'
    }
  },
  {
    name: 'website',
    path: '/website/:id(\\d+)(/)?(page/)?:page(\\d+)?',
    component: ProjectOverview,
    meta: {
      pageTitle: __('Websites', 'project-huddle'),
      pageIcon: 'el-icon-mouse'
    },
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
          pageTitle: __('Websites', 'project-huddle'),
          pageIcon: 'el-icon-mouse',
          type: 'websites'
        },
        children: [
          {
            name: 'websites:item:task',
            path: 'task/:taskId',
            meta: {
              pageTitle: __('Websites', 'project-huddle'),
              pageIcon: 'el-icon-mouse',
              type: 'websites'
            }
          }
        ]
      }
    ]
  }
]

const router = new VueRouter({
  routes // short for `routes: routes,
})

// default subscribed
router.beforeEach((to, from, next) => {
  if (_.isUndefined(to.query.project_member)) {
    to.query.project_member = true
  }
  next()
})

export default router
