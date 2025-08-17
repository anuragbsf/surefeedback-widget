var parse = require('date-fns/parse')
import { __, _x, _nx, sprintf } from '@wordpress/i18n'

export default function (time, long = false, showToken = false) {
  switch (typeof time) {
    case 'number':
      break
    case 'string':
      time = +parse(time)
      break
    case 'object':
      if (time.constructor === Date) time = time.getTime()
      break
    default:
      now = new Date()
      time = new Date(
        now.getUTCFullYear(),
        now.getUTCMonth(),
        now.getUTCDate(),
        now.getUTCHours(),
        now.getUTCMinutes(),
        now.getUTCSeconds()
      )
  }

  var time_formats;

  if (long) {
    time_formats = [
      [60, ' ' + __('second', 'project-huddle'), 1], // 60
      [
        120,
        1 + ' ' + __('minute', 'project-huddle'),
        1 + ' ' + __('minute', 'project-huddle')
      ], // 60*2
      [3600, ' ' + __('minutes', 'project-huddle'), 60], // 60*60, 60
      [
        7200,
        1 + ' ' + __('hour', 'project-huddle'),
        1 + ' ' + __('hour', 'project-huddle')
      ], // 60*60*2
      [86400, ' ' + __('hours', 'project-huddle'), 3600], // 60*60*24, 60*60
      [
        172800,
        1 + ' ' + __('day', 'project-huddle'),
        1 + ' ' + __('day', 'project-huddle')
      ], // 60*60*24*2
      [604800, ' ' + __('days', 'project-huddle'), 86400], // 60*60*24*7, 60*60*24
      [
        1209600,
        1 + ' ' + __('week', 'project-huddle'),
        1 + ' ' + __('week', 'project-huddle')
      ], // 60*60*24*7*4*2
      [2419200, ' ' + __('weeks', 'project-huddle'), 604800], // 60*60*24*7*4, 60*60*24*7
      [
        4838400,
        1 + ' ' + __('month', 'project-huddle'),
        1 + ' ' + __('month', 'project-huddle')
      ], // 60*60*24*7*4*2
      [29030400, ' ' + __('months', 'project-huddle'), 2419200], // 60*60*24*7*4*12, 60*60*24*7*4
      [
        58060800,
        1 + ' ' + __('year', 'project-huddle'),
        1 + ' ' + __('year', 'project-huddle')
      ], // 60*60*24*7*4*12*2
      [2903040000, ' ' + __('years', 'project-huddle'), 29030400] // 60*60*24*7*4*12*100, 60*60*24*7*4*12
    ]
  } else {
    time_formats = [
      [60, 's', 1], // 60
      [120, '1m', '1m'], // 60*2
      [3600, 'm', 60], // 60*60, 60
      [7200, '1h', '1h'], // 60*60*2
      [86400, 'h', 3600], // 60*60*24, 60*60
      [172800, '1d', '1d'], // 60*60*24*2
      [604800, 'd', 86400], // 60*60*24*7, 60*60*24
      [1209600, '1w', '1w'], // 60*60*24*7*4*2
      [2419200, 'w', 604800], // 60*60*24*7*4, 60*60*24*7
      [4838400, '1mth', '1mth'], // 60*60*24*7*4*2
      [29030400, 'mths', 2419200], // 60*60*24*7*4*12, 60*60*24*7*4
      [58060800, '1y', '1y'], // 60*60*24*7*4*12*2
      [2903040000, 'y', 29030400] // 60*60*24*7*4*12*100, 60*60*24*7*4*12
    ]
  }

  // use gmt
  var now = new Date()
  var now_utc = new Date(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate(),
    now.getUTCHours(),
    now.getUTCMinutes(),
    now.getUTCSeconds()
  )

  var seconds = (+now_utc.getTime() - time) / 1000
  var token = 'ago'
  var list_choice = 1

  if (seconds == 0) {
    return 'Now'
  }
  if (seconds < 0) {
    seconds = Math.abs(seconds)
    token = 'from now'
    list_choice = 2
  }
  var i = 0
  var format
  while ((format = time_formats[i++])) {
    if (seconds < format[0]) {
      if (typeof format[2] === 'string') return format[list_choice]
      else return Math.floor(seconds / format[2]) + format[1]
    }
  }
  if (showToken) {
    return `${time} ${token}`
  } else {
    return time
  }
}
