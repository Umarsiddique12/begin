export function hashHref(path) {
  const section = path === '/' ? 'home' : path.replace(/^\/+/, '')
  return `#${section}`
}
