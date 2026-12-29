/**
 * @template T
 * @param {readonly T[]} items
 * @param {number} requestedPage
 * @param {number} pageSize
 * @returns {{ page: number, pageCount: number, items: T[] }}
 */
function paginateBooks(items, requestedPage, pageSize) {
  if (!Number.isInteger(pageSize) || pageSize < 1) {
    throw new RangeError("pageSize must be a positive integer")
  }

  const pageCount = Math.max(1, Math.ceil(items.length / pageSize))
  const safeRequestedPage = Number.isFinite(requestedPage)
    ? Math.floor(requestedPage)
    : 1
  const page = Math.min(Math.max(safeRequestedPage, 1), pageCount)
  const start = (page - 1) * pageSize

  return {
    page,
    pageCount,
    items: items.slice(start, start + pageSize),
  }
}

module.exports = paginateBooks
