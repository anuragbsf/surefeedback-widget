// add vue-router
import Vue from 'vue'
import VueRouter from 'vue-router'
Vue.use(VueRouter)

import { __ } from '@app/utility/translation-functions'

// components
import Tasks from '@app/views/tasks.vue'
import Images from '@app/views/mockup-admin-images.vue'

const routes = [
  {
    path: '/',
    redirect: { name: 'images' }
  },
  {
    name: 'tasks',
    path: '/tasks(/)?(page/)?:page(\\d+)?',
    component: Tasks,
    props: (route) => ({
      drawer: !!route.params.taskId,
      restrictToProjectID: ph.data ? ph.data.id : 0,
      projectType: 'mockup'
    }),
    title: __('Tasks', 'project-huddle'),
    children: [
      {
        // when /tasks/:id is matched
        name: 'task',
        path: 'task/:taskId'
        // a meta field
      }
    ]
  },
  {
    name: 'images',
    path: '/images(/)?(page/)?:page(\\d+)?',
    component: Images,
    props: (route) => ({
      drawer: !!route.params.itemId,
      taskDrawer: !!route.params.taskId
    }),
    title: __('Images', 'project-huddle'),
    children: [
      {
        // when /tasks/:id is matched
        name: 'mockups:item',
        path: 'item/:itemId',
        meta: {
          type: 'mockups'
        },
        children: [
          {
            // when /tasks/:id is matched
            name: 'mockups:item:task',
            path: 'task/:taskId',
            meta: {
              type: 'mockups'
            }
          }
        ]
      }
    ]
  }
]

const router = new VueRouter({ routes })

const LS_ROUTE_KEY = 'ph-mockup-admin-route-' + ph.data.id

// save route in browser
router.afterEach((to) => {
  localStorage.setItem(LS_ROUTE_KEY, to.name)
})

let isFirstTransition = true
router.beforeEach((to, from, next) => {
  const lastRouteName = localStorage.getItem(LS_ROUTE_KEY)
  const shouldRedirect = Boolean(
    to.name === 'images' && lastRouteName && isFirstTransition
  )
  isFirstTransition = false

  if (shouldRedirect) next({ name: lastRouteName })
  else next()
})

export default router
