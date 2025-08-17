import Website from '@app/store/models/Website'
import buildAjax from '@app/store/ajax/build-ajax'

export default {
  actions: buildAjax(Website)
}
