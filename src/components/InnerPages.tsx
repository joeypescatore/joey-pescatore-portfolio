import { useLocation } from 'react-router-dom'
import { profile } from '../data/portfolio'
import { WorkCanvas } from './WorkCanvas'
import { WorkMasonry } from './WorkMasonry'
import { Writings } from './Writings'
import { PageShell, SiteNav } from './SiteNav'
import { staggerDelay } from '../utils/stagger'
import './sections.css'
import './InfoPage.css'

// Work = case studies + projects + clips on an infinite pan-able canvas
export function WorkPage() {
  // /work is the vertical masonry; /work?canvas is the infinite pan-able one
  const canvas = new URLSearchParams(useLocation().search).has('canvas')
  return (
    <div className="ps">
      <SiteNav />
      {canvas ? <WorkCanvas /> : <WorkMasonry />}
    </div>
  )
}

export function WritingPage() {
  return (
    <PageShell>
      <Writings />
    </PageShell>
  )
}

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const experienceRows = [
  { name: 'Merge', role: 'Product Designer', years: '2026' },
  { name: 'Eventual', role: 'Founding Product Designer', years: '2025–26' },
  { name: 'Wavform', role: 'Founder', years: '2024–Now' },
  {
    name: 'Happy Health & Wellness',
    role: 'Product Designer, Growth',
    years: '2024–25',
  },
  { name: 'Cartoons.io', role: 'Lead Designer', years: '2022' },
]

// OpenAI first, then labels, then artists by Spotify monthly listeners
const clients = [
  'OpenAI',
  'Cactus Jack',
  'Republic Records',
  'Columbia Records',
  'Galactic Records',
  'Lil Tecca',
  'Dom Corleo',
  'SoFaygo',
  'Midwxst',
  'Lancey Foux',
  'Yung Fazo',
]

const press = [
  { label: 'Portfolio of the Week, UX Design Weekly (2026)', href: 'https://uxdesignweekly.com/issue-591/' },
  { label: 'Featured Portfolio, Bestfolios (2026)', href: 'https://www.bestfolios.com/portfolio/joeypescatore' },
  { label: 'Featured Portfolio, Wall of Portfolios (2026)', href: 'https://www.wallofportfolios.in/portfolios/joey-pescatore/' },
  { label: 'Featured, Adobe Gen Create (2023)', href: 'https://www.instagram.com/adobegencreate/' },
  { label: 'Design Contest Winner, Design Buddies (2020)', href: 'https://designbuddies.community' },
]

function Block({ title, delay, children }: { title: string; delay: number; children: React.ReactNode }) {
  return (
    <section className="ib stagger-in" style={staggerDelay(delay)}>
      <h2 className="ib-title">{title}</h2>
      {children}
    </section>
  )
}

export function InformationPage() {
  return (
    <div className="ps">
      <SiteNav />
      <div className="info-photo">
        <img src="/home/info.jpg" alt="Joey with a film camera" />
      </div>
      <main className="info stagger-in" style={staggerDelay(0)}>
        <div className="info-side">
          <div className="info-col">
            <Block title="About" delay={0}>
              <p className="ib-text">
                I&apos;m a product designer based in New York. I taught myself design on a Chromebook in 2013 using web-based Photoshop
                knockoffs, and I&apos;ve worked professionally since 2020.
              </p>
              <p className="ib-text">
                Most recently I designed and shipped frontend code at{' '}
                <a href={profile.bioLink.href} {...ext}>
                  Merge
                </a>
                . Before that I was the founding product designer at{' '}
                <a href={profile.eventualLink.href} {...ext}>
                  Eventual
                </a>
                , and I founded{' '}
                <a href={profile.wavformLink.href} {...ext}>
                  Wavform
                </a>
                , a music rating app that broke into the top 150 on the iOS App Store charts.
              </p>
            </Block>
          </div>

          <div className="info-col">
            <Block title="Selected Clients" delay={1}>
              <ul className="ib-list">
                {clients.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </Block>
          </div>
        </div>
        <div className="info-side">
          <div className="info-col">
            <Block title="Experience" delay={2}>
              <ul className="ib-list">
                {experienceRows.map((e) => (
                  <li key={e.name}>
                    {e.name}
                    <br />
                    <span className="ib-dim">
                      {e.role}, {e.years}
                    </span>
                  </li>
                ))}
              </ul>
            </Block>
          </div>

          <div className="info-col">
            <Block title="Recognition" delay={3}>
              <ul className="ib-list">
                {press.map((r) => (
                  <li key={r.label}>
                    <a href={r.href} target="_blank" rel="noopener noreferrer">
                      {r.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Block>
            <Block title="Contact" delay={4}>
              <ul className="ib-list">
                <li>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </li>
                <li>
                  <a href={profile.twitterLink.href} {...ext}>
                    Twitter/X
                  </a>
                </li>
                <li>
                  <a href={profile.linkedinLink.href} {...ext}>
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/joeypescatore_" {...ext}>
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="https://letterboxd.com/joeypescatore/" {...ext}>
                    Letterboxd
                  </a>
                </li>
                <li>
                  <a href="https://www.goodreads.com/user/show/145250093-joey-pescatore" {...ext}>
                    Goodreads
                  </a>
                </li>
              </ul>
            </Block>
          </div>
        </div>
      </main>
    </div>
  )
}
