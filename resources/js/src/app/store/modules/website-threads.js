import WebsiteThread from '@app/store/models/WebsiteThread'
import buildAjax from '@app/store/ajax/build-ajax'

export default {
  actions: buildAjax(WebsiteThread)
}
