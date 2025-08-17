import Vue from 'vue'
import displayOptions from '@app/components/mockup-images/display-options.vue'
Vue.component('ph-display-options', displayOptions)

window.ph = window.ph || {}
_.extend(ph, {
  data: phSettings.data,
  vue: Vue
})
