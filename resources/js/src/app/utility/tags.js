// replaces a specific tagname with a string
export default function (text, tags = {}) {
  return text.replace(/\{\{(.*?)\}\}/g, (match, token) => {
    return tags[token] ? tags[token] : match
  })
}
