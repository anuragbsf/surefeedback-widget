// Require the intersection polyfill
require('intersection-observer')
// promise polyfill
import 'promise-polyfill/src/polyfill'

import activityList from '@app/components/activity/activity-list.vue'
import mockupAdmin from '@app/views/mockup-admin.vue'
import manualEmail from '@app/views/manual-email.vue'

import store from '@app/store'
import database from '@app/store/database'

import Mockup from '@models/Mockup'
import User from '@models/User'

// threads
import MockupThread from '@app/store/models/MockupThread'
import mockupThreads from '@app/store/modules/mockup-threads'
database.register(MockupThread, mockupThreads)

import { createHooks } from '@wordpress/hooks'
import router from './router'
import _get from 'lodash.get'

_.defaults(ph, {
  hooks: createHooks(),
  start: function (data) {
    ph.api.data = data
    ph.data = data
    store.set('me/item', data.me)
    User.create({
      data: [
        ...(Array.isArray(_get(data, ['_embedded', 'members', 0])) ? _get(data, ['_embedded', 'members', 0]) : []),
        ...(Array.isArray(_get(data, ['_embedded', 'author'])) ? _get(data, ['_embedded', 'author']) : []),
        ...(data.me ? [data.me] : []) // add me (if it exists)
      ]
    });

    store.set(
      'members/items',
      _.uniq(
        [
          ...(Array.isArray(_get(data, ['_embedded', 'members', 0])) ? _get(data, ['_embedded', 'members', 0]) : []),
          ...(Array.isArray(_get(data, ['_embedded', 'author'])) ? _get(data, ['_embedded', 'author']) : []),
          ...(data.me ? [data.me] : []) // add me (if it exists)
        ],
        function (user) {
          return user.id
        }
      )
    )

    // create mockup data
    Mockup.create({ data: data })

    const mockup = Mockup.query().first()
    if (!mockup.id) {
      return
    }

    // latest activity list
    this.activity = new activityList({
      el: '#project_activity_container',
      data: {
        project_id: mockup.id
      },
      store
    })

    this.sendEmail = new manualEmail({
      el: '#ph-manual-email-send',
      data: {
        project_id: ph.id
      },
      store
    })

    // image cards
    this.mockupAdmin = new mockupAdmin({
      el: '.ph-projects-wrapper',
      store,
      router,
      methods: {
        scrollTop () {
          jQuery('html, body').animate(
            {
              scrollTop:
                $('#ph-project-gallery').offset().top -
                $('#wpadminbar').outerHeight()
            },
            350
          )
        }
      }
    })

    this.loginRequirementToggle()
  },
  loginRequirementToggle: function () {
    this.loginRequirement = jQuery('.ph_access_link_login').hide()
    if (
      jQuery('#project_access_link').is(':checked') ||
      jQuery('#project_access_public').is(':checked') ||
      jQuery('#project_access_password').is(':checked')
    ) {
      this.loginRequirement.show()
    }

    if (jQuery('#force_login')[0].checked) {
      jQuery('.ph_allow_guests').hide()
    }
    if (jQuery('#allow_guests')[0].checked) {
      jQuery('.ph_force_login').hide()
    }
    jQuery('#force_login').on('change', (e) => {
      jQuery('.ph_allow_guests').toggle(!e.target.checked)
    })
    jQuery('#allow_guests').on('change', (e) => {
      jQuery('.ph_force_login').toggle(!e.target.checked)
    })

    jQuery('.ph_project_access input').on(
      'change',
      _.bind(function (e) {
        var val = jQuery(e.target).val()
        this.loginRequirement.toggle(
          val === 'link' || val === 'public' || val === 'password'
        )
      }, this)
    )
  }
})
