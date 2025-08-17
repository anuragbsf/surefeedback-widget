import MockupThread from '@app/store/models/MockupThread'
import buildAjax from '@app/store/ajax/build-ajax'

export default {
  actions: buildAjax(MockupThread)
}
