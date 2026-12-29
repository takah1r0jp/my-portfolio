const { lookupOpenBdCover } = require("../src/lib/openbdCover.cjs")

const isbn13 = process.argv[2]
if (!isbn13) {
  console.error("Usage: npm run book:lookup-cover -- <ISBN-13>")
  process.exitCode = 1
} else {
  lookupOpenBdCover(isbn13)
    .then((coverUrl) => {
      if (coverUrl) {
        console.log(coverUrl)
      } else {
        console.log("書影が見つかりませんでした。coverはnullのままにしてください。")
      }
    })
    .catch((error) => {
      console.error(error.message)
      process.exitCode = 1
    })
}
