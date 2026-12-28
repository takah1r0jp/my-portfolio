import Image from "next/image"
import { ArrowUpRight, Github, Mail } from "lucide-react"

import ThemeToggle from "@/components/ThemeToggle"
import { portfolio } from "@/data/portfolio"

const sectionLinks = [
  { label: "制作物", href: "#work" },
  { label: "現在", href: "#now" },
  { label: "背景", href: "#background" },
  { label: "技術", href: "#skills" },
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
            <a className="button button--solid" href="https://github.com/takah1r0jp" target="_blank" rel="noopener noreferrer"><Github aria-hidden="true" size={17} />GitHub<ArrowUpRight aria-hidden="true" size={16} /></a>
            <a className="button button--quiet" href="mailto:takahiro.cvdev@gmail.com"><Mail aria-hidden="true" size={17} />連絡する</a>
          </div>
        </div>
        <div className="hero-art">
          <Image src="/hero-sunrise.png" alt="富士山から見た朝日" fill priority sizes="(max-width: 800px) 100vw, 45vw" />
          <p>Mt. Fuji / Sunrise</p>
        </div>
      </section>

      <section id="work" className="section section-grid">
        <div className="section-heading"><p className="eyebrow">Selected work</p><h2>取り組んできたこと</h2><p>研究とプロダクト開発、それぞれの軸となる2つのプロジェクトです。</p></div>
        <div className="project-list">
          {portfolio.projects.map((project) => (
            <article key={project.number} className={`project-card ${project.className}`}>
              <div className="project-card__topline"><span>{project.number}</span><span>{project.eyebrow}</span></div>
              <div className={`project-media ${project.imageClassName}`}>
                <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 800px) 100vw, 55vw" />
              </div>
              <div className="project-card__content">
                <h3>{project.title}</h3>
                <p className="project-card__summary">{project.summary}</p>
                <dl>{project.details.map(([term, description]) => <div key={term}><dt>{term}</dt><dd>{description}</dd></div>)}</dl>
                {project.links.length > 0 && <div className="project-card__links">{project.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label} <ArrowUpRight aria-hidden="true" size={15} /></a>)}</div>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="now" className="section now-section">
        <div className="now-grid">
          <p className="eyebrow">Now</p>
          <h2>研究と開発のあいだを、行き来する。</h2>
          <div className="now-copy"><p>MLLM（Multimodal Large Language Model）を活用し、製品画像の異常検知に取り組んでいます。画像と自然言語を組み合わせ、現場で扱いやすい仕組みを目指しています。</p><p>開発では、バックエンドからフロントエンドまで一貫して実装し、検証したアイデアを公開可能な形まで育てることを大切にしています。</p></div>
        </div>
      </section>

      <section id="background" className="section section-grid background-section">
        <div className="section-heading"><p className="eyebrow">Background</p><h2>これまでのこと</h2></div>
        <ol className="timeline">{portfolio.timeline.map((item) => <li key={`${item.period}-${item.title}`}><p>{item.period}</p><div><h3>{item.title}</h3><p>{item.description}</p></div></li>)}</ol>
      </section>

      <section id="skills" className="section skills-section">
        <div className="section-heading"><p className="eyebrow">Tools & tech</p><h2>使っている技術</h2><p>数値での自己評価ではなく、研究・開発で扱っている領域を記載しています。</p></div>
        <div className="skill-groups">{Object.entries(portfolio.skills).map(([category, skills]) => <div key={category} className="skill-group"><h3>{category}</h3><ul>{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></div>)}</div>
      </section>

      <footer className="site-footer">
        <div><p className="eyebrow">Get in touch</p><h2>気軽に声をかけてください。</h2></div>
        <div className="footer-links">{portfolio.links.map((link) => <a key={link.label} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}>{link.label} <ArrowUpRight aria-hidden="true" size={15} /></a>)}</div>
        <p className="copyright">© {new Date().getFullYear()} {portfolio.nameEn}</p>
      </footer>
    </main>
  )
}
