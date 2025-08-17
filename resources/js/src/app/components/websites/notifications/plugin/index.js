import Events from './events'
import Flasher from './flasher'

export default {
  install (Vue, args = {}) {
    if (this.installed) {
      return
    }

    this.installed = true

    Vue.component(args.wrapper_name || Flasher.name, Flasher)

    Vue.prototype.$notification = data => Events.$emit('notification', data)
  }
}
