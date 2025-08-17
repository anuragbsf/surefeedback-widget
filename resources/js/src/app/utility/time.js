var format = require('date-fns/format')

export default function (time = 'string') {
  return format(time, 'MMMM Do [at] h:mma')
}

export function date (time = 'string') {
  return format(time, 'MMMM Do')
}

export function time (time = 'string') {
  return format(time, 'h:mma')
}
