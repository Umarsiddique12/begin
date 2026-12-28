export function hashHref(path) {
  const section = path === '/' ? 'home' : path.replace(/^\/+/, '')
  return `#${section}`
}

export function getServiceSlug(hash = window.location.hash) {
  const prefix = '#service/'

  if (!hash.startsWith(prefix)) {
    return null
  }

  return hash.slice(prefix.length)
}
