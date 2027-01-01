import Image from "next/image"
import Link from "next/link"
import { ExternalLink } from "lucide-react"

import { portfolio } from "@/data/portfolio"
import { profileData } from "@/data/profile"

export default function AboutPage() {
  return (
    <main>
      <header className="site-header">
        <Link href="/" className="wordmark">Takahiro Tsurumaki</Link>
        <nav className="site-nav" aria-label="サイトナビゲーション">
          <Link href="/about">About</Link>
          <Link href="/#books">Books</Link>
        </nav>
      </header>

      <div className="about-page">
        <section className="about-profile" aria-labelledby="about-name">
          <Image className="about-profile__image" src="/profile.jpeg" alt="鶴巻敬大のプロフィール写真" width={192} height={192} priority />
          <div>
            <h1 id="about-name" className="about-profile__name">{portfolio.nameEn}</h1>
            <p className="about-profile__name-ja">{profileData.name}</p>
            <p className="about-profile__role">{portfolio.role}</p>
          </div>
        </section>

        <section className="about-section" aria-labelledby="about-work-title">
          <h2 id="about-work-title">Work</h2>
          <ul className="about-list">
            <li><span>2026 - Present</span><strong>RIKEN</strong><span>Researcher</span></li>
            <li><span>2024 - Present</span><strong>zero to one</strong><span>Intern</span></li>
          </ul>
        </section>

        <section className="about-section" aria-labelledby="about-education-title">
          <h2 id="about-education-title">Education</h2>
          <ul className="about-list about-list--education">
            <li><span>2024 - 2026</span><strong>Tohoku University GSIS</strong><span>Master of Computer Science</span></li>
            <li><span>2021 - 2024</span><strong>Tohoku University</strong><span>Bachelor of Engineering</span></li>
          </ul>
        </section>

        <section className="about-section" aria-labelledby="about-publications-title">
          <h2 id="about-publications-title">Publications</h2>
          <ul className="about-list about-list--stacked">
            {profileData.publications.map((item) => (
              <li key={item.title}><span>{item.year} · {item.venue}</span><strong>{item.title}</strong><span>{item.authors.join("・")}</span></li>
            ))}
            {profileData.articles.map((item) => (
              <li key={item.url}><span>{item.year}</span><a className="about-external-link about-external-link--unbulleted" href={item.url} target="_blank" rel="noopener noreferrer">{item.title}<ExternalLink aria-hidden="true" /></a></li>
            ))}
          </ul>
        </section>

        <section className="about-section" aria-labelledby="about-links-title">
          <h2 id="about-links-title">Links</h2>
          <ul className="about-links">
            {portfolio.links.map((link) => <li key={link.label}><a className="about-external-link" href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<ExternalLink aria-hidden="true" /></a></li>)}
          </ul>
        </section>
      </div>

      <footer className="site-footer">
        <p className="site-footer__copyright">© {new Date().getFullYear()} Takahiro Tsurumaki</p>
        <nav className="site-footer__links" aria-label="ソーシャルリンク">
          {portfolio.links.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>)}
        </nav>
      </footer>
    </main>
  )
}
