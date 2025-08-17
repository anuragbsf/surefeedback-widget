/**
 * Setup page events and collections
 *
 * @package     Projectph
 * @subpackage  js
 * @copyright   Copyright (c) 2015, Andre Gagnon
 * @since       1.0
 */

(function ($) {
  // use strict mode
  'use strict'

  /**
   * Setup Page
   *
   * @since 1.0
   */
  $(document).ready(function () {
    // page exit confirmation
    ph.confirmOnPageExit = function (e) {
      // If we haven't been passed the event get the window.event
      e = e || window.event

      var message =
        PH.translations && PH.translations.unsaved_changes
          ? PH.translations.unsaved_changes
          : 'It looks like there are unsaved changes on this project.'

      // For IE6-8 and Firefox prior to version 4
      if (e) {
        e.returnValue = message
      }

      // For Chrome, Safari, IE8+ and Opera 12+
      return e.returnValue
    }

    $('#publish, #delete-action a').on('click', function () {
      window.onbeforeunload = null
    })

    // hide private functionality
    $("#visibility-radio-private, label[for='visibility-radio-private']")
      .hide()
      .next('br')
      .hide()

    // set default
    var dontClick = true

    // if submit box post visibility changes
    $('#post-visibility-select input[type="radio"]').change(function () {
      if ($(this).is(':checked') && $(this).val() == 'password') {
        $('#project_access_password').click()
      } else {
        if (dontClick) {
          $('#project_access_public').click()
        }
      }
    })

    // if our custom meta box visibility radio changes
    $('.ph_project_access input[type="radio"]').change(function () {
      if ($(this).is(':checked') && $(this).val() == 'password') {
        // edit visibility
        $('.edit-visibility').click()

        // password radio
        $('input#visibility-radio-password').click()

        // scroll to div
        $('html,body').animate(
          {
            scrollTop: $('#submitdiv').offset().top
          },
          500
        )

        // focus
        setTimeout(function () {
          $('input#post_password')
            .click()
            .focus()
        }, 500)
      } else {
        var $postVisibilitySelect = $('#post-visibility-select')

        // change to public
        dontClick = false
        $('#visibility-radio-public').click()
        dontClick = true

        // slideup
        $postVisibilitySelect.slideUp('fast')

        // change text
        $('#post-visibility-display').html(
          postL10n[$postVisibilitySelect.find('input:radio:checked').val()]
        )

        $('#visibility .edit-visibility').show()
      }
    })
  })
})(jQuery)
