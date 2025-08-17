// create hooks
import { createHooks } from '@wordpress/hooks'

/**
 * Initialise the PH_API.
 */
window.ph = window.ph || {}
ph.api = ph.api || {}
ph.api.hooks = ph.api.hooks || createHooks()
