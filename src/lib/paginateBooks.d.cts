declare function paginateBooks<T>(
  items: readonly T[],
  requestedPage: number,
  pageSize: number,
): {
  page: number
  pageCount: number
  items: T[]
}

export = paginateBooks
