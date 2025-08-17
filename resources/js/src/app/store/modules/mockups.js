import Mockup from '@app/store/models/Mockup'
import buildAjax from '@app/store/ajax/build-ajax'

export default {
  actions: buildAjax(Mockup)
}
