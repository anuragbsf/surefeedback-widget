export default function (iframe) {
  if( iframe && iframe.contentWindow ) {
    iframe.contentWindow.addEventListener('mousemove', function (event) {
      var boundingClientRect = iframe.getBoundingClientRect()

      var evt = new CustomEvent('mousemove', {
        bubbles: true,
        cancelable: false
      })
      evt.clientX = event.clientX + boundingClientRect.left
      evt.clientY = event.clientY + boundingClientRect.top
      evt.pageX = event.pageX + boundingClientRect.left
      evt.pageY = event.pageY + boundingClientRect.top
      evt.screenX = event.screenX + boundingClientRect.left
      evt.screenY = event.screenY + boundingClientRect.top

      iframe.dispatchEvent(evt)
    })
  }
}
