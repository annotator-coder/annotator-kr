import type { Metadata } from 'next'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import { getEnAlternates } from '@/lib/hreflang'

export const metadata: Metadata = {
  title: 'About',
  description: 'PR Lead with 11 years as a journalist. Former JoongAng Ilbo reporter, Ohouse PR, now at GS Caltex. Builds the tools the job needs, in code.',
  alternates: getEnAlternates('/en/about'),
  openGraph: {
    title: 'About | Annotator (Wonyeob Jung)',
    description: 'PR Lead with 11 years as a journalist. Builds the tools the job needs, in code.',
    url: 'https://annotator.kr/en/about',
    type: 'profile',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About | Annotator (Wonyeob Jung)',
    description: 'PR Lead with 11 years as a journalist. Builds the tools the job needs, in code.',
  },
}

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Wonyeob Jung',
  alternateName: ['정원엽', 'Annotator'],
  url: 'https://annotator.kr/en',
  description: 'PR Lead with 11 years as a journalist. Former JoongAng Ilbo reporter, Ohouse PR, now PR team lead at a major energy company. Builds the tools the job needs, in code.',
  jobTitle: 'PR Lead',
  email: 'no1.annotator@gmail.com',
  sameAs: [
    'https://www.linkedin.com/in/wonyeobjung',
    'https://github.com/annotator-coder',
  ],
  knowsAbout: [
    'AI in Communications', 'Crisis Communication', 'CEO Messaging',
    'Data Journalism', 'Strategic PR', 'Prompt Engineering',
    'JavaScript', 'TypeScript', 'Next.js',
  ],
  award: [
    'Korean Online Journalism Award 2017',
    'Korean Online Journalism Award 2018',
    'Google News Lab Fellowship Judge 2018',
  ],
}

const values = [
  {
    title: 'Density over volume',
    desc: 'One accurate sentence beats a long one. Article, press release or code: if it can be shorter, I make it shorter.',
  },
  {
    title: 'Timing is content',
    desc: 'A good message that misses its moment gets ignored. I spend as long on when to say something as on what to say.',
  },
  {
    title: 'Build the tools yourself',
    desc: "If I need something that doesn't exist, I make it. A crisis-response AI prototype, a news archive, a business site, short videos. Building a thing teaches you the job better.",
  },
  {
    title: "Keep the journalist's eye",
    desc: `Every time I write a press release, I first ask, "Would I have written this up?" It's the most useful habit 11 years of reporting left me.`,
  },
]

const skills = [
  'AI in Communications', 'Crisis Communication', 'CEO Messaging',
  'Data Journalism', 'Strategic PR Planning', 'Prompt Engineering',
  'Data Analysis & Simulation', 'Workflow Automation', 'Motion Graphics & Short-form',
  'JavaScript / TypeScript', 'Next.js', 'HTML / CSS', 'Python',
]

export default function EnAbout() {
  return (
    <>
      <JsonLd data={personSchema} />

      {/* HEADER */}
      <div className="page-header">
        <div className="page-header-inner">
          <p className="page-header-label">About</p>
          <h1 className="page-header-title">Annotator</h1>
          <p style={{ fontSize: '1.0625rem', fontWeight: 600, color: 'var(--color-label-muted)', marginTop: '-8px', marginBottom: '16px' }}>
            Wonyeob Jung · 정원엽
          </p>
          <p className="page-header-desc">
            I spent 11 years as a reporter at JoongAng Ilbo, then handled PR and crisis response at Ohouse. Now I lead the PR team at GS Caltex.
            When the tool I need doesn't exist, I write the code for it. That's how this site got built, too.
          </p>
        </div>
      </div>

      {/* STORY */}
      <section style={{ background: 'var(--color-bg)', borderBottom: '1px solid var(--color-separator)' }}>
        <div className="section-wrap">
          <div className="about-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <p className="section-label">My Story</p>
              <p style={{ fontSize: '1.125rem', lineHeight: 1.8, color: 'var(--color-label-muted)' }}>
                I spent 11 years as a reporter at JoongAng Ilbo, covering politics, society, and technology. I ran a series that pushed Google's in-app billing policy into public debate, an interactive that rebuilt Panmunjeom in 3D, and a deep report on the US-China tech rivalry. I also served as a judge for the Google News Lab Fellowship.
              </p>
              <p style={{ fontSize: '1.125rem', lineHeight: 1.8, color: 'var(--color-label-muted)' }}>
                At Ohouse I built a newsroom and designed a crisis-response AI prototype. During the TMON/WeMakePrice crisis I read the situation through data first and had the scenarios mapped out in advance; we wrapped it up in four weeks. The order I work in hasn't changed much since reporting. I ask what the real story is and who will read it, and only then reach for data and tools.
              </p>
              <p style={{ fontSize: '1.125rem', lineHeight: 1.8, color: 'var(--color-label-muted)' }}>
                Now I lead the PR team at GS Caltex. We meet briefly each morning, decide by looking at the numbers, and look back when things are done. In 2026 we changed a lot about how the team works. We started judging press releases by where and how they ran instead of how many articles they produced, and turned six months of news clippings, over 3,000 articles, into an archive we can ask questions of. The company's business story became a scrolling site in four languages, and internal jargon got short videos made without a camera. We built most of it ourselves, so fixing things was quick too.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <div>
                <p className="section-label">Selected Work, 2026</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {[
                    { slug: 'business-story-scrollytelling', title: 'Business Divisions Scrollytelling', sub: '4 languages · 40+ pages' },
                    { slug: 'pr-intelligence-pipeline', title: 'PR Team Intelligence Pipeline', sub: 'Archive of 3,016 clippings' },
                    { slug: 'meeting-room-glossary', title: 'Meeting Room Glossary', sub: 'Short-form jargon series' },
                  ].map((item) => (
                    <Link key={item.slug} href={`/en/portfolio/${item.slug}`} style={{ fontSize: '0.9375rem' }}>
                      <span style={{ fontWeight: 600 }}>{item.title} →</span>
                      <span style={{ color: 'var(--color-label-muted)', marginLeft: '8px' }}>{item.sub}</span>
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <p className="section-label">Awards & Recognition</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {[
                    { title: 'Korean Online Journalism Award — 2 consecutive years', sub: '2017–2018 · First in Korea' },
                    { title: 'Google News Lab Fellowship Judge', sub: '2018 · Selected by Google' },
                  ].map((item) => (
                    <div key={item.title} style={{ fontSize: '0.9375rem' }}>
                      <span style={{ fontWeight: 600 }}>{item.title}</span>
                      <span style={{ color: 'var(--color-label-muted)', marginLeft: '8px' }}>{item.sub}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="section-label">Skills</p>
                <div className="skill-chips">
                  {skills.map((s) => (
                    <span key={s} className="pill">{s}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="section-label">Contact</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <a href="mailto:no1.annotator@gmail.com" className="btn-ghost">
                    no1.annotator@gmail.com ↗
                  </a>
                  <a href="https://www.linkedin.com/in/wonyeobjung" target="_blank" rel="noopener" className="btn-ghost">
                    LinkedIn ↗
                  </a>
                  <a href="https://github.com/annotator-coder" target="_blank" rel="noopener" className="btn-ghost">
                    GitHub ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section style={{ background: 'var(--color-bg-secondary)', borderBottom: '1px solid var(--color-separator)' }}>
        <div className="section-wrap">
          <p className="section-label">Values</p>
          <div className="cards-grid">
            {values.map((v) => (
              <div key={v.title} style={{
                background: 'var(--color-bg)',
                borderRadius: 'var(--radius-lg)',
                padding: '24px',
                border: '1px solid var(--color-separator)',
              }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '-0.01em', marginBottom: '10px' }}>
                  {v.title}
                </h3>
                <p style={{ fontSize: '0.9375rem', color: 'var(--color-label-muted)', lineHeight: 1.65 }}>
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--color-bg-secondary)', borderTop: '1px solid var(--color-separator)' }}>
        <div className="section-wrap" style={{ paddingTop: '48px', paddingBottom: '48px' }}>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Link href="/en/portfolio" className="btn-primary">View Portfolio</Link>
            <Link href="/en/blog" className="btn-secondary">Read Blog</Link>
          </div>
        </div>
      </section>
    </>
  )
}
