import { createHooks } from '@wordpress/hooks'

window.ph = window.ph || {}
_.extend(ph, {
  parent: {
    document: jQuery(parent.document),
    window: jQuery(window.parent),
    scroller: jQuery(parent.document).find('html,body'),
    html: jQuery(parent.document).find('html'),
    body: jQuery(parent.document).find('body')
  },
  hooks: createHooks()
})

// always don't cache
jQuery.ajaxSetup({ cache: false })
