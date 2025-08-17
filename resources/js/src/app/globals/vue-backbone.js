import pick from 'lodash/pick'

const backboneMixin = {
  created () {
    const backbone = this.$options.backbone

    // need backbone options
    if (!backbone) {
      return
    }

    if (typeof backbone !== 'function') {
      throw `Vue Backbone Migration: 'backbone' initialization option must be a function`
    }
    this._backbone = backbone() // remember, it's a function

    if (!this._backbone.model && !this._backbone.collection) {
      throw `Vue Backbone Migration: you need to specify a model or collection`
    }

    if (!this._backbone.data && !this._backbone.props) {
      throw `Vue Backbone Migration: you must specify model properties`
    }

    // sync events
    if (this._backbone.events) {
      this._backbone.events.forEach(event => {
        // trigger event on vue instance
        this._backbone.model.on(event, args => {
          this.$emit(event, args)
        })

        // trigger event on backbone model
        this.$on(event, event => {
          this._backbone.model.trigger(event)
        })
      })
    }

    dataSync('data', this._backbone, this)
    dataSync('props', this._backbone, this)

    // sync data

    // if (this._backbone.data) {
    //   // get data and values
    //   if (this._backbone.model) {
    //     data = pick(
    //       this._backbone.model.toJSON(),
    //       Object.keys(this._backbone.data)
    //     );
    //   } else {
    //     data = pick(
    //       this._backbone.collection.toJSON(),
    //       Object.keys(this._backbone.data)
    //     );
    //   }

    //   // add listeners
    //   Object.keys(data).forEach(key => {
    //     let vmKey = this._backbone.data[key];

    //     // add each to data
    //     this.$data[vmKey] = this._backbone.model.get(key);

    //     // watch for vm changes and update model
    //     this.$watch(vmKey, val => {
    //       // vue turns arrays into objects, so we need to turn them back!
    //       let parsedVal = JSON.parse(JSON.stringify(val));
    //       this._backbone.model.set(key, parsedVal);
    //     });

    //     // watch for model changes and update vm
    //     this._backbone.model.on("change:" + key, (model, value) => {
    //       this[vmKey] = value;
    //     });
    //   });
    // }
  }
}

function dataSync (syncable = data, backbone, vm) {
  let data = {}

  if (backbone[syncable]) {
    // get data and values
    if (backbone.model) {
      data = pick(
        sanitize(backbone.model.toJSON()),
        Object.keys(backbone[syncable])
      )
    } else {
      data = pick(
        sanitize(backbone.collection.toJSON()),
        Object.keys(backbone[syncable])
      )
    }
    // add listeners
    Object.keys(data).forEach(key => {
      const vmKey = backbone[syncable][key]

      // add each to data or props
      if (syncable === 'data') {
        vm.$data[vmKey] = sanitize(backbone.model.get(key))
      } else if (syncable === 'props') {
        vm.$props[vmKey] = sanitize(backbone.model.get(key))
      }

      // watch for vm changes and update model
      vm.$watch(vmKey, val => {
        backbone.model.set(key, sanitize(val))
      })

      // watch for model changes and update vm
      backbone.model.on('change:' + key, (model, value) => {
        vm[vmKey] = sanitize(value)
      })
    })
  }
}

// vue turns arrays into objects, so we need to turn them back!
function sanitize (val) {
  return JSON.parse(JSON.stringify(val))
}

const backboneVue = {
  install (Vue, options) {
    Vue.mixin(backboneMixin)
  }
}

export default backboneVue
