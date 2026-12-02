import type { ReactNode } from 'react'
import { Footer, Navbar } from '@/components/MarketingSite'

type LegalSection = {
  title: string
  content: ReactNode
}

export default function LegalPage({
  eyebrow,
  title,
  intro,
  sections,
}: {
  eyebrow: string
  title: string
  intro: string
  sections: LegalSection[]
}) {
  return (
    <>
      <Navbar />
      <main className="legal-main">
        <header className="legal-hero">
          <div className="legal-orbit" />
          <div className="container">
            <div className="eyebrow light">{eyebrow}</div>
            <h1>{title}</h1>
            <p>{intro}</p>
            <span>Last updated: 24 June 2026</span>
          </div>
        </header>
        <div className="container legal-layout">
          <aside>
            <b>On this page</b>
            {sections.map((section, index) => (
              <a href={`#section-${index + 1}`} key={section.title}>{section.title}</a>
            ))}
          </aside>
          <article className="legal-content">
            {sections.map((section, index) => (
              <section id={`section-${index + 1}`} key={section.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div><h2>{section.title}</h2>{section.content}</div>
              </section>
            ))}
          </article>
        </div>
      </main>
      <Footer />
    </>
  )
}
