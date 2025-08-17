'use strict'

// global exports
import { createHooks } from '@wordpress/hooks'
window.ph = _.extend(window.ph || {}, {
  hooks: createHooks()
})

// import vue
import Vue from 'vue'

Vue.filter('striphtml', function (value) {
  var div = document.createElement('div')
  div.innerHTML = value
  var text = div.textContent || div.innerText || ''
  return text
})

Vue.filter('truncate', function (text, length, clamp) {
  clamp = clamp || '...'
  var node = document.createElement('div')
  node.innerHTML = text
  var content = node.textContent
  return content.length > length ? content.slice(0, length) + clamp : content
})

// global api
import phApi from '@app/store/ajax/ph-fetch-vue'
Vue.use(phApi)

import VueFeather from 'vue-feather'
Vue.use(VueFeather)

// devtools
Vue.config.devtools = true

import '@app/utility/translate'
import '@app/utility/errors'

// dashboard router
import router from './router'
import store from './store'

import Dashboard from '@app/views/dashboard.vue'

// element language
import lang from 'element-ui/lib/locale/lang/en'
import locale from 'element-ui/lib/locale'
locale.use(lang)

// import Loading from "@app/utility/loading/directive";
// Vue.use(Loading);

// element global loading directive
import { MessageBox, Message, Notification, Loading } from 'element-ui'
Vue.use(Loading.directive)

// message and message box
Vue.prototype.$msgbox = MessageBox
Vue.prototype.$alert = MessageBox.alert
Vue.prototype.$confirm = MessageBox.confirm
Vue.prototype.$prompt = MessageBox.prompt
Vue.prototype.$notify = Notification
Vue.prototype.$message = Message
Vue.prototype.$message = Message

// themed element stuff
import '@app/ui/admin.scss'

// global exports
const util = require('@app/utility/functions.js')

console.log("dashboard");
_.extend(ph, {
  vue: Vue,
  util: util,
  data: phSettings.data,
  hooks: createHooks(),
});

import { loadRegisteredComponents } from '@app/globals/components'
loadRegisteredComponents()

// latest activity list
jQuery(document).ready(() => {
  store.set('me/item', ph.data.me)

  jQuery('.ph-dashboard').each((index, item) => {
    ph.app = new Dashboard({
      el: item,
      store,
      router,
      methods: {
        scrollTop () {
          jQuery('html, body').animate(
            {
              scrollTop: 0
            },
            350
          )
        }
      },
      data: jQuery(item).data()
    })
  })
})
