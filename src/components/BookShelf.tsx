"use client"

import Image from "next/image"
import { useState } from "react"

import { bookShelfContent } from "@/data/content"
import { books } from "@/data/books"
import paginateBooks from "@/lib/paginateBooks.cjs"

const pageSize = 12
const copy = bookShelfContent.ja

type BookCoverProps = {
  cover: string | null
  title: string
  noCoverLabel: string
}

function BookCover({ cover, title, noCoverLabel }: BookCoverProps) {
  const [failed, setFailed] = useState(false)

  if (!cover || failed) {
    return <span>{noCoverLabel}</span>
  }

  return (
    <Image
      src={cover}
      alt={`${title}の表紙`}
      fill
      unoptimized
      loading="lazy"
      sizes="(max-width: 600px) 45vw, (max-width: 1000px) 30vw, 22vw"
      onError={() => setFailed(true)}
    />
  )
}

export default function BookShelf() {
  const [requestedPage, setRequestedPage] = useState(1)
  const { page, pageCount, items: visibleBooks } = paginateBooks(
    books,
    requestedPage,
    pageSize,
  )

  function goToPage(nextPage: number) {
    setRequestedPage(Math.min(Math.max(nextPage, 1), pageCount))
  }

  return (
    <section id="books" className="books-section" aria-labelledby="books-title">
      <div className="books-section__intro">
        <p className="eyebrow">Reading list</p>
        <h2 id="books-title">{copy.title}</h2>
        <p className="books-section__description">{copy.introduction}</p>
      </div>

      {pageCount > 1 && (
        <nav className="book-pagination" aria-label={copy.pagination}>
          <button
            type="button"
            className="book-pagination__step"
            onClick={() => goToPage(page - 1)}
            disabled={page === 1}
          >
            {copy.previous}
          </button>
          <div className="book-pagination__pages">
            {Array.from({ length: pageCount }, (_, index) => {
              const pageNumber = index + 1

              return (
                <button
                  key={pageNumber}
                  type="button"
                  className="book-pagination__number"
                  aria-label={`${copy.page} ${pageNumber}`}
                  aria-current={page === pageNumber ? "page" : undefined}
                  onClick={() => goToPage(pageNumber)}
                >
                  {pageNumber}
                </button>
              )
            })}
          </div>
          <button
            type="button"
            className="book-pagination__step"
            onClick={() => goToPage(page + 1)}
            disabled={page === pageCount}
          >
            {copy.next}
          </button>
          <span className="book-pagination__status" aria-live="polite">
            {page} / {pageCount}
          </span>
        </nav>
      )}

      <ul className="book-grid" aria-label={copy.title} aria-live="polite">
        {visibleBooks.map((book) => (
          <li key={book.id}>
            <article className="book-card" aria-labelledby={`book-${book.id}`}>
              <div className="book-card__cover">
                <BookCover
                  cover={book.cover}
                  title={book.title}
                  noCoverLabel={copy.noCover}
                />
              </div>
              <div className="book-card__content">
                <div className="book-card__labels">
                  <span className="book-card__category">{book.category}</span>
                  <span
                    className={`book-card__status book-card__status--${book.status}`}
                  >
                    {book.status === "read" ? copy.read : copy.reading}
                  </span>
                </div>
                <h3 id={`book-${book.id}`}>{book.title}</h3>
                {book.author && (
                  <p className="book-card__metadata">
                    <span>{copy.author}</span> {book.author}
                  </p>
                )}
                {book.publisher && (
                  <p className="book-card__metadata">
                    <span>{copy.publisher}</span> {book.publisher}
                  </p>
                )}
                {book.summary && (
                  <p className="book-card__summary">
                    <span>{copy.summary}</span> {book.summary}
                  </p>
                )}
                {book.reflection && (
                  <details className="book-card__reflection">
                    <summary>{copy.reflection}</summary>
                    <p>{book.reflection}</p>
                  </details>
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}
