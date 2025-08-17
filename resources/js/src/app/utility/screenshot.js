import _get from 'lodash.get'
import { toNode } from 'simple-xpath-position'

export default function (thread) {
  return new Promise((resolve, reject) => {
    if (typeof ph.parent.window[0].html2canvas !== 'function') {
      reject(
        'html2canvas not being loaded on parent frame. Screenshots disabled.'
      )
      return
    }

    // let filter disable screenshots
    if (!PH_Settings.screenshots) {
      reject('Screenshots are set to disabled.')
      return
    }

    const timeout = setTimeout(function () {
      this.disabled = false
      reject('timeout')
      console.warn('Screenshot timed out')
    }, 5000) // 5 seconds submit timeout

    const quality = PH_Settings.screenshot_quality
      ? PH_Settings.screenshot_quality
      : 0.1

    console.log('Quality: ' + quality)

    // canvas
    ph.parent.window[0]
      .html2canvas(parent.document.body, {
        x: ph.parent.window[0].scrollX,
        y: ph.parent.window[0].scrollY,
        backgroundColor: '#ffffff',
        removeContainer: true,
        useCORS: false,
        width: ph.parent.window[0].innerWidth,
        height: ph.parent.window[0].innerHeight,
        logging: true,
        ignoreElements: element => {
          return element.tagName === 'iframe'
        },
        // highlight clicked element in screenshot
        onclone: document => {
          if (!_get(PH_Settings, ['highlight_element'])) {
            return
          }
          jQuery(toNode(thread.xPath, document.body)).css({
            border: '4px solid var(--ph-accent-color, #4353ff)'
          })
        }
      })
      .then(canvas => {
        const url = canvas.toDataURL('image/jpeg', quality)
        resolve(url)
      })
      .catch(err => {
        reject(err)
      })
      .finally(() => {
        clearTimeout(timeout)
      })
  })
}
