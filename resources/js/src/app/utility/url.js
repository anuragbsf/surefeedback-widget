import _get from 'lodash.get'

export function trailingSlashIt (url) {
  if (url.substr(-1) != '/') url += '/'
  return url
}

export function isValidURL (string) {
  try {
    new URL(string)
    return true
  } catch (_) {
    return false
  }
}

export function normalizeURL (url = '') {
  if (!url) {
    return url
  }

  url = url.replace(/&#038;/g, '&')
  var parsed = new URL(url)

  if (!parsed.search) {
    return parsed.pathname
  }

  // remove access token
  parsed.search = parsed.search.replace(/&?ph_access_token=([^&]$|[^&]*)/i, "");
  parsed.search = parsed.search.replace(/&?ph_comment=([^&]$|[^&]*)/i, "");

  if (_get(parent, ['window', 'PH_Website', 'query_vars'])) {
    return parsed.pathname + parsed.search
  }

  if (PH_Settings.options.project.query_strings) {
    return parsed.pathname
  } else {
    return parsed.pathname + parsed.search
  }
}
