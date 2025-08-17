// import image model
import Image from '@app/store/models/Image.js'
import Version from '@app/store/models/Version.js'
import buildAjax from '@app/store/ajax/build-ajax'

export default {
  actions: _.extend(buildAjax(Image), {
    restoreVersion (context, args) {
      const image = Image.find(args.where ? args.where : args.id)

      // add current version to list and set as current
      const imageJson = image.$toJson()
      imageJson.parent = image.id
      imageJson.currentVersion = true
      data.push(imageJson)

      // add versions
      Version.insert({
        data: data
      })
    }
  })
}
