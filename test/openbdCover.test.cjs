const test = require("node:test")
const assert = require("node:assert/strict")

const { isValidIsbn13, lookupOpenBdCover } = require("../src/lib/openbdCover.cjs")

test("validates ISBN-13 digits and checksum", () => {
  assert.equal(isValidIsbn13("9784478109687"), true)
  assert.equal(isValidIsbn13("9784478109688"), false)
  assert.equal(isValidIsbn13("978447810968"), false)
  assert.equal(isValidIsbn13("978-4-478-10968-7"), false)
})

test("looks up and returns an HTTPS openBD cover URL", async () => {
  let requestedUrl
  const fetcher = async (url) => {
    requestedUrl = url
    return {
      ok: true,
      json: async () => [
        { summary: { cover: "https://cover.openbd.jp/9784478109687.jpg" } },
      ],
    }
  }

  const cover = await lookupOpenBdCover("9784478109687", fetcher)

  assert.equal(
    requestedUrl,
    "https://api.openbd.jp/v1/get?isbn=9784478109687",
  )
  assert.equal(cover, "https://cover.openbd.jp/9784478109687.jpg")
})

test("does not call openBD for an invalid ISBN", async () => {
  let requested = false
  const fetcher = async () => {
    requested = true
    return { ok: true, json: async () => [] }
  }

  await assert.rejects(
    lookupOpenBdCover("9784478109688", fetcher),
    /有効なISBN-13ではありません/,
  )
  assert.equal(requested, false)
})

test("returns null when openBD has no record or cover", async () => {
  const noRecord = await lookupOpenBdCover("9784478109687", async () => ({
    ok: true,
    json: async () => [null],
  }))
  const noCover = await lookupOpenBdCover("9784478109687", async () => ({
    ok: true,
    json: async () => [{ summary: { cover: "" } }],
  }))

  assert.equal(noRecord, null)
  assert.equal(noCover, null)
})

test("rejects API failures and cover URLs outside openBD", async () => {
  await assert.rejects(
    lookupOpenBdCover("9784478109687", async () => ({ ok: false, status: 503 })),
    /openBD APIがHTTP 503を返しました/,
  )
  await assert.rejects(
    lookupOpenBdCover("9784478109687", async () => ({
      ok: true,
      json: async () => [{ summary: { cover: "https://example.com/book.jpg" } }],
    })),
    /openBDの書影URLではありません/,
  )
})
