import Vue from 'vue'
import VueRouter from 'vue-router'
import { __ } from '@app/utility/translation-functions'
Vue.use(VueRouter)

import Welcome from '../pages/Welcome'
import Status from '../pages/Status'
import Branding from '../pages/Branding'
import Email from '../pages/Email'
import Ready from '../pages/Ready'

const routes = [
  { path: '/', redirect: '/welcome' },
  {
    title: __('Welcome', 'project-huddle'),
    name: 'welcome',
    path: '/welcome',
    component: Welcome
  },
  {
    title: __('Status', 'project-huddle'),
    name: 'status',
    path: '/status',
    component: Status
  },
  {
    title: __('Branding', 'project-huddle'),
    name: 'branding',
    path: '/branding',
    component: Branding
  },
  {
    title: __('Email', 'project-huddle'),
    name: 'email',
    path: '/email',
    component: Email
  },
  {
    title: __('Ready', 'project-huddle'),
    name: 'ready',
    path: '/ready',
    component: Ready
  }
]

const router = new VueRouter({
  routes
})

export default router
