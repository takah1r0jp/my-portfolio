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
          <h1>{portfolio.name}<span>{portfolio.nameEn}</span></h1>
          <p className="hero-statement">{portfolio.statement}</p>
          <p className="hero-introduction">{portfolio.introduction}</p>
          <div className="hero-links">
            {portfolio.links.map((link) => (
              <a
                key={link.label}
                className={`button ${link.label === "GitHub" ? "button--solid" : "button--quiet"}`}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label === "GitHub" && <Github aria-hidden="true" size={17} />}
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
