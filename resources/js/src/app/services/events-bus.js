import { EventBus } from '@app/utility/event-bus'

const MyPlugin = {
  install (Vue, options) {
    Vue.prototype.$event = EventBus
  }
}
export default MyPlugin
