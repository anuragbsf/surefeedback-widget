import Vue from 'vue'

// translations
import '@app/utility/translate'

window.disable_register = false

// loading directive
import Loading from '@app/utility/loading/directive'
Vue.use(Loading)

// global api
import phApi from '@app/store/ajax/ph-fetch-vue'
Vue.use(phApi)
import App from './App'
import Diagnose from './pages/Diagnosis.vue'

if (jQuery('#app').length) {
  const app = new Vue(App)
  app.$mount('#app')
}

if (jQuery('#diagnose').length) {
  const diagnose = new Vue(Diagnose)
  diagnose.$mount('#diagnose')
}
