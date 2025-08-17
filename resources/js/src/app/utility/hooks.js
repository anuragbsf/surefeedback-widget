import './global-object.js'
import { createHooks } from '@wordpress/hooks'

// global namespace
_.defaults(ph.api, {
  hooks: createHooks()
})

export default ph.api.hooks
