import Vue from 'vue'
import { setProjectHuddleL10n } from '@app/utility/i18n'
import { __, _x, _nx, sprintf } from '@app/utility/translation-functions'

setProjectHuddleL10n('project-huddle')

Vue.mixin({
  methods: {
    __,
    _x,
    _nx,
    sprintf
  }
})
