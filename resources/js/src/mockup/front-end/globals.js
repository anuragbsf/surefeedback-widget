import { createHooks } from '@wordpress/hooks'

window.ph = window.ph || {}
_.extend(ph, {
  parent: {
    document: jQuery(document),
    window: jQuery(window),
    scroller: jQuery(document).find('html,body'),
    html: jQuery(document).find('html'),
    body: jQuery(document).find('body')
  },
  hooks: createHooks()
})

// always don't cache
jQuery.ajaxSetup({ cache: false })
