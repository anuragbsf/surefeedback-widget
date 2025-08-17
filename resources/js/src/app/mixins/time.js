import time from '@app/utility/time.js'
import TimeSince from '@app/utility/timesince.js'

export default {
  methods: {
    localTime: function (gmt) {
      return gmt ? time(gmt + '+00:00') : time(new Date().getTime())
    },

    humanTime: function (gmt, long = false, token) {
      return gmt ? TimeSince(gmt, long, token) : TimeSince(false, long, token)
    }
  }
}
