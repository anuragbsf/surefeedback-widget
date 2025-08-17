import { get } from '@app/utility/functions'
import { __ } from '@app/utility/translation-functions'
import Vue from 'vue'

function errorMessage (xhr) {
  const code = get(['responseJSON', 'code'], xhr)
  const message = get(['responseJSON', 'message'], xhr)

  let output = {
    title: __('Something went wrong...', 'project-huddle'),
    message: message || __('Please reload the page and try again', 'project-huddle')
  }

  switch (code) {
    case 'rest_cookie_invalid_nonce':
    case 'rest_authentication_no_header':
      output = {
        title: __('Session Expired', 'project-huddle'),
        message: __(
          'Your session has expired. Please refresh the page and try again.',
          'project-huddle'
        )
      }
      break
    case 'rest_forbidden':
      output = {
        title: __('Bummer!', 'project-huddle'),
        message: __(
          'You do not have permission to view this project.',
          'project-huddle'
        )
      }
      break
  }

  return output
}

Vue.mixin({
  methods: {
    errorMessage
  }
})
