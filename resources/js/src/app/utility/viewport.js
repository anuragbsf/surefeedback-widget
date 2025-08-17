/*!
 * Check if an element is out of the viewport
 * (c) 2018 Chris Ferdinandi, MIT License, https://gomakethings.com
 * @param  {Node}  elem The element to check
 * @return {Object}     A set of booleans for each side of the element
 */
export default function (elem) {
  // Get element's bounding
  var bounding = elem.getBoundingClientRect()

  // Check if it's out of the viewport on each side
  var out = {}
  out.top = Math.max(0, -bounding.top)
  out.left = Math.max(0, -bounding.left)
  out.bottom = Math.max(
    0,
    bounding.bottom -
      (parent.window.innerHeight ||
        parent.document.documentElement.clientHeight)
  )
  out.right = Math.max(
    0,
    bounding.right -
      (parent.window.innerWidth || parent.document.documentElement.clientWidth)
  )
  out.any = !!+(out.top || out.left || out.bottom || out.right)
  out.all = !!+(out.top && out.left && out.bottom && out.right)

  return out
}
