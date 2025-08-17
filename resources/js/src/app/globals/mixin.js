const MyPlugin = {
  install (Vue, options) {
    console.log(this.$options)
    Vue.mixin(ph.hooks.applyFilters('test', {}, this.name))
  }
}

export default MyPlugin
