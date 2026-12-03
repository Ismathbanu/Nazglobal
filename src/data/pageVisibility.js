const hiddenPages = new Set(['/services', '/dates'])

export function isPageVisible(path) {
  return !hiddenPages.has(path)
}
