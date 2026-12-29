import type { Metadata } from 'next'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import { getKoAlternates } from '@/lib/hreflang'

export const metadata: Metadata = {
  title: 'About',
  description: '11년 기자 출신 PR 리드. 중앙일보 기자, 오늘의집 PR, GS칼텍스 PR팀장. 필요한 도구는 직접 코드를 짜서 만들어 씁니다.',
  alternates: { ...getKoAlternates('/about') },
  openGraph: {
    title: 'About | Annotator(정원엽)',
    description: '11년 기자 출신 PR 리드. 필요한 도구는 직접 코드를 짜서 만들어 씁니다.',
    url: 'https://annotator.kr/about',
    type: 'profile',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About | Annotator(정원엽)',
    description: '11년 기자 출신 PR 리드. 필요한 도구는 직접 코드를 짜서 만들어 씁니다.',
  },
}

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: '정원엽',
  alternateName: ['Wonyeob Jung', 'Annotator'],
  url: 'https://annotator.kr',
  description: '11년 기자 출신 PR 리드. 중앙일보 기자, 오늘의집 PR, GS칼텍스 PR팀장. 필요한 도구는 직접 코드를 짜서 만들어 쓴다.',
  jobTitle: 'PR Lead',
  email: 'no1.annotator@gmail.com',
  sameAs: [
    'https://www.linkedin.com/in/wonyeobjung',
    'https://github.com/annotator-coder',
  ],
  knowsAbout: [
    'AI in Communications', '위기 커뮤니케이션', 'CEO 메시지 관리',
    '데이터 저널리즘', '전략 PR 기획', 'Prompt Engineering',
    '데이터 분석', '업무 자동화', '모션그래픽',
    'JavaScript', 'TypeScript', 'Next.js',
  ],
  award: [
    '한국온라인저널리즘어워드 2017 수상',
    '한국온라인저널리즘어워드 2018 수상',
    'Google News Lab Fellowship 심사위원 2018',
  ],
}


const values = [
  {
    title: '밀도 > 분량',
    desc: '긴 글보다 정확한 한 문장이 낫다. 기사든 보도자료든 코드든, 줄일 수 있으면 줄인다.',
  },
  {
    title: '타이밍이 콘텐츠다',
    desc: '좋은 메시지도 때를 놓치면 아무도 듣지 않는다. 무엇을 말할지만큼 언제 말할지를 오래 고민한다.',
  },
  {
    title: '도구는 직접 만든다',
    desc: '필요한 게 없으면 만든다. 위기대응 AI 프로토타입, 뉴스 아카이브, 사업 소개 사이트, 짧은 영상도 그렇게 만들었다. 직접 만들어 보면 그 일을 더 잘 알게 된다.',
  },
  {
    title: '기자의 관점을 잃지 않는다',
    desc: '보도자료를 쓸 때마다 "이게 기사가 될까"부터 묻는다. 기자로 일한 11년이 남긴 가장 쓸모 있는 습관이다.',
  },
]

const skills = [
  'AI in Communications', '위기 커뮤니케이션', 'CEO 메시지 관리',
  '데이터 저널리즘', '전략 PR 기획', 'Prompt Engineering',
  '데이터 분석·시뮬레이션', '업무 자동화', '모션그래픽·숏폼',
  'JavaScript / TypeScript', 'Next.js', 'HTML / CSS', 'Python',
]

export default function About() {
  return (
    <>
      <JsonLd data={personSchema} />
      {/* HEADER */}
      <div className="page-header">
        <div className="page-header-inner">
          <p className="page-header-label">About</p>
          <h1 className="page-header-title">Annotator</h1>
          <p style={{ fontSize: '1.0625rem', fontWeight: 600, color: 'var(--color-label-muted)', marginTop: '-8px', marginBottom: '16px' }}>
            정원엽 · Wonyeob Jung
          </p>
          <p className="page-header-desc">
            중앙일보에서 11년간 기자로 일했고, 오늘의집에서 PR과 위기 대응을 맡았습니다. 지금은 GS칼텍스 PR팀장입니다.
            필요한 도구가 없으면 직접 코드를 짜서 만듭니다. 이 사이트도 그렇게 만들었습니다.
          </p>
        </div>
      </div>

      {/* STORY */}
      <section style={{ background: 'var(--color-bg)', borderBottom: '1px solid var(--color-separator)' }}>
        <div className="section-wrap">
          <div className="about-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <p className="section-label">나의 이야기</p>
              <p style={{ fontSize: '1.125rem', lineHeight: 1.8, color: 'var(--color-label-muted)' }}>
                중앙일보에서 11년간 기자로 일했다. 정치·사회·기술을 취재했다. 구글 인앱결제 정책 공론화 연재, 판문점 3D 재현 인터랙티브, 미중 기술패권 심층 기획을 맡았다. Google News Lab Fellowship 심사위원으로도 참여했다.
              </p>
              <p style={{ fontSize: '1.125rem', lineHeight: 1.8, color: 'var(--color-label-muted)' }}>
                오늘의집에서는 뉴스룸을 만들고 위기대응 AI 프로토타입을 설계했다. 티메프 사태 때는 데이터로 상황을 먼저 읽고 시나리오를 미리 짜 뒀고, 4주 만에 대응을 마무리했다. 일하는 순서는 기자 때와 크게 다르지 않다. 무엇이 진짜 이야기인지, 누가 읽을지를 먼저 묻고 그다음에 데이터와 도구를 꺼낸다.
              </p>
              <p style={{ fontSize: '1.125rem', lineHeight: 1.8, color: 'var(--color-label-muted)' }}>
                지금은 GS칼텍스에서 PR팀을 이끈다. 아침마다 짧게 모여 그날 일을 맞추고, 숫자를 보고 정하고, 끝나면 돌아본다. 2026년에는 팀이 일하는 방식을 꽤 많이 바꿨다. 보도자료 성과를 건수 대신 어디에 어떻게 실렸는지로 따지기 시작했고, 반년치 뉴스 스크랩 3천여 건은 다시 꺼내 물어볼 수 있는 아카이브로 만들었다. 회사 사업 소개는 4개 언어 스크롤 사이트로, 사내 용어 설명은 촬영 없는 짧은 영상으로 만들었다. 대부분 외주 없이 직접 만들었고, 그래서 고치는 것도 빨랐다.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <div>
                <p className="section-label">2026 주요 작업</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {[
                    { slug: 'business-story-scrollytelling', title: '사업부문 스크롤텔링 시리즈', sub: '4개 언어 · 40여 페이지' },
                    { slug: 'pr-intelligence-pipeline', title: 'PR팀 인텔리전스 파이프라인', sub: '스크랩 3,016건 아카이브' },
                    { slug: 'meeting-room-glossary', title: '회의실 단어장', sub: '사내 용어 숏폼 시리즈' },
                  ].map((item) => (
                    <Link key={item.slug} href={`/portfolio/${item.slug}`} style={{ fontSize: '0.9375rem' }}>
                      <span style={{ fontWeight: 600 }}>{item.title} →</span>
                      <span style={{ color: 'var(--color-label-muted)', marginLeft: '8px' }}>{item.sub}</span>
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <p className="section-label">수상·학력</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {[
                    { title: '한국온라인저널리즘어워드 2연속 수상', sub: '2017–2018 · 한국 최초' },
                    { title: 'Google News Lab Fellowship 심사위원', sub: '2018 · Google 선정' },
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
          <p className="section-label">가치관</p>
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
            <Link href="/portfolio" className="btn-primary">포트폴리오 보기</Link>
            <Link href="/blog" className="btn-secondary">글 읽기</Link>
          </div>
        </div>
      </section>
    </>
  )
}
