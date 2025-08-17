window.ph = window.ph || {}
window.ph.api = window.ph.api || {}

import Vue from 'vue'

// translations
import '@wordpress/i18n'

// element library
import lang from 'element-ui/lib/locale/lang/en'
import locale from 'element-ui/lib/locale'
locale.use(lang)

import { Loading } from 'element-ui'
Vue.use(Loading.directive)

import Image from '@app/store/models/Image'
import Mockup from '@app/store/models/Mockup'
import Version from '@app/store/models/Version'

const util = require('./functions.js')

// global exports
_.defaults(ph, {
  vue: Vue,
  util: util,
  models: {
    Image: Image,
    Mockup: Mockup,
    Version: Version
  }
})

window.Vue = Vue
