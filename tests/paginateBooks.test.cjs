const assert = require("node:assert/strict")
const test = require("node:test")

const paginateBooks = require("../src/lib/paginateBooks.cjs")

test("returns the first page without changing registration order", () => {
  const books = Array.from({ length: 32 }, (_, index) => `book-${index + 1}`)

  const result = paginateBooks(books, 1, 12)

  assert.equal(result.page, 1)
  assert.equal(result.pageCount, 3)
  assert.deepEqual(result.items, books.slice(0, 12))
})

test("returns the requested middle page", () => {
  const books = Array.from({ length: 32 }, (_, index) => `book-${index + 1}`)

  const result = paginateBooks(books, 2, 12)

  assert.equal(result.page, 2)
  assert.deepEqual(result.items, books.slice(12, 24))
})

test("returns the remaining books on the final page", () => {
  const books = Array.from({ length: 32 }, (_, index) => `book-${index + 1}`)

  const result = paginateBooks(books, 3, 12)

  assert.equal(result.page, 3)
  assert.deepEqual(result.items, books.slice(24, 36))
})

test("clamps requested pages to the available page range", () => {
  const books = Array.from({ length: 13 }, (_, index) => `book-${index + 1}`)

  assert.equal(paginateBooks(books, 0, 12).page, 1)
  assert.equal(paginateBooks(books, 8, 12).page, 2)
})

test("keeps empty and short lists on one page", () => {
  assert.deepEqual(paginateBooks([], 1, 12), {
    page: 1,
    pageCount: 1,
    items: [],
  })
  assert.equal(paginateBooks(["one", "two"], 1, 12).pageCount, 1)
})

test("rejects a non-positive or fractional page size", () => {
  assert.throws(() => paginateBooks(["one"], 1, 0), RangeError)
  assert.throws(() => paginateBooks(["one"], 1, 1.5), RangeError)
})
