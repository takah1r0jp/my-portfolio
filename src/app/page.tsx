import Image from "next/image"
import { ArrowUpRight, Github } from "lucide-react"

import ThemeToggle from "@/components/ThemeToggle"
import BookShelf from "@/components/BookShelf"
import { bookShelfContent } from "@/data/content"
import { portfolio } from "@/data/portfolio"

const sectionLinks = [
  { label: bookShelfContent.ja.navigation, href: "#books" },
]

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a href="#top" className="wordmark" aria-label="ページの先頭へ">TT<span>_</span></a>
        <nav className="site-nav" aria-label="ページ内ナビゲーション">
          {sectionLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <ThemeToggle />
      </header>

      <section id="top" className="hero section-grid">
        <div className="hero-copy">
          <p className="eyebrow">{portfolio.role}</p>
          <h1>
            <span className="hero-name-line">{portfolio.name.family}</span>
            <span className="hero-name-line hero-name-line--given">{portfolio.name.given}</span>
            <span className="hero-name-en">{portfolio.nameEn}</span>
          </h1>
          <p className="hero-statement">{portfolio.statement}</p>
          <p className="hero-introduction">{portfolio.introduction}</p>
          <div className="hero-links">
            {portfolio.links.map((link) => (
              <a
                key={link.label}
                className="button button--solid"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label === "GitHub" && <Github aria-hidden="true" size={17} />}
                {link.label === "Qiita" && (
                  <Image src="/qiita-icon.png" alt="" aria-hidden="true" width={17} height={17} />
                )}
                {link.label === "X" && (
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                )}
                {link.label}
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            ))}
          </div>
        </div>
        <div className="hero-art">
          <Image src="/hero-sunrise.png" alt="富士山から見た朝日" fill priority sizes="(max-width: 800px) 100vw, 45vw" />
          <p>Mt. Fuji / Sunrise</p>
        </div>
      </section>

      <BookShelf />
    </main>
  )
}
