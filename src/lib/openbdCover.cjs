const OPENBD_API_URL = "https://api.openbd.jp/v1/get"

function isValidIsbn13(isbn13) {
  if (typeof isbn13 !== "string" || !/^\d{13}$/.test(isbn13)) {
    return false
  }

  const sum = [...isbn13.slice(0, 12)].reduce((total, digit, index) => {
    return total + Number(digit) * (index % 2 === 0 ? 1 : 3)
  }, 0)

  return (10 - (sum % 10)) % 10 === Number(isbn13[12])
}

async function lookupOpenBdCover(isbn13, fetcher = globalThis.fetch) {
  if (!isValidIsbn13(isbn13)) {
    throw new TypeError("有効なISBN-13ではありません")
  }

  const response = await fetcher(`${OPENBD_API_URL}?isbn=${isbn13}`)
  if (!response.ok) {
    throw new Error(`openBD APIがHTTP ${response.status}を返しました`)
  }

  const records = await response.json()
  const cover = Array.isArray(records) ? records[0]?.summary?.cover : null
  if (typeof cover !== "string" || cover.trim() === "") {
    return null
  }

  let coverUrl
  try {
    coverUrl = new URL(cover)
  } catch {
    throw new Error("openBDの書影URLではありません")
  }

  if (
    coverUrl.protocol !== "https:" ||
    (coverUrl.hostname !== "openbd.jp" && !coverUrl.hostname.endsWith(".openbd.jp"))
  ) {
    throw new Error("openBDの書影URLではありません")
  }

  return coverUrl.href
}

module.exports = { isValidIsbn13, lookupOpenBdCover }
