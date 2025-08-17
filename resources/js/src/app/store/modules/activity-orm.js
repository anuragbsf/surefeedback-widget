import Activity from '@app/store/models/Activity'
import buildAjax from '@app/store/ajax/build-ajax'

export default {
  actions: buildAjax(Activity)
}
