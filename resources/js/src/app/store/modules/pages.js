// import image model
import Page from '@app/store/models/Page.js'
import buildAjax from '@app/store/ajax/build-ajax'

export default {
  actions: buildAjax(Page)
}
