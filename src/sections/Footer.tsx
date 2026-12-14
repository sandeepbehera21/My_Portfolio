import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio'
import { smoothScrollTo } from '../lib/interactions'

const FOOTER_LINKS = [
  { num: '01', label: 'Home', href: '#landing-hero' },
  { num: '02', label: 'About', href: '#about' },
  { num: '03', label: 'Skills', href: '#skills' },
  { num: '04', label: 'Projects', href: '#projects' },
  { num: '05', label: 'Experience', href: '#experience' },
  { num: '06', label: 'Contact', href: '#contact' },
]

const TICKER_ITEMS = [
  'Java',
  'Spring Boot',
  'Node.js',
  'React',
  'Microservices',
  'REST APIs',
  'MongoDB',
  'MySQL',
  'Docker',
  'Google Cloud',
]

const IST_CLOCK = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
  timeZone: 'Asia/Kolkata',
})

function getIstTime() {
  return IST_CLOCK.format(new Date())
}

export default function Footer() {
  const [copied, setCopied] = useState(false)
  const [istTime, setIstTime] = useState(getIstTime)

  useEffect(() => {
    const timer = window.setInterval(() => setIstTime(getIstTime()), 30_000)
    return () => window.clearInterval(timer)
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <footer className="footer-modern relative overflow-hidden mt-16 sm:mt-24">
      <div className="footer-glow-line" aria-hidden="true" />
      <div className="footer-ambient-glow" aria-hidden="true" />
      <div className="footer-dot-texture" aria-hidden="true" />
      <div className="footer-wordmark" aria-hidden="true">SANDEEP</div>

      <div className="container-pro footer-inner">
        {/* Signal row */}
        <div className="footer-meta">
          <span className="footer-meta-eyebrow">
            <span className="footer-meta-slash">//</span> 07 — Signal
          </span>
          <span className="footer-meta-clock">
            <span className="footer-meta-live-dot" aria-hidden="true" />
            Bhubaneswar, IN
            <span className="footer-meta-sep" aria-hidden="true">·</span>
            <time dateTime={istTime}>{istTime} IST</time>
          </span>
        </div>

        {/* Closing statement */}
        <div className="footer-cta">
          <h2 className="footer-cta-title">
            <span className="footer-cta-line">Let&rsquo;s build</span>
            <span className="footer-cta-line footer-cta-outline">Systems</span>
            <span className="footer-cta-line">
              That scale<span className="footer-cta-dot">.</span>
            </span>
          </h2>

          <div className="footer-cta-side">
            <p className="footer-cta-copy">
              Have a backend role, a product to ship, or a system that needs to scale?
              My inbox is open.
            </p>

            <a className="footer-cta-btn" href={`mailto:${profile.email}`}>
              <span>Start a conversation</span>
              <span className="footer-cta-btn-arrow" aria-hidden="true">↗</span>
            </a>

            <div className="footer-email-row">
              <a className="footer-email-link" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="footer-copy-btn"
                aria-label={copied ? 'Email address copied' : 'Copy email address'}
              >
                {copied ? 'COPIED ✓' : 'COPY'}
              </button>
            </div>
            <span className="sr-only" role="status">
              {copied ? 'Email address copied to clipboard.' : ''}
            </span>
          </div>
        </div>

        {/* Link grid */}
        <div className="footer-link-grid">
          <div className="footer-brand-col">
            <a href="#landing-hero" className="footer-brand-link">
              <span className="footer-logo-badge" aria-hidden="true">
                <span>S</span>
                <span className="footer-brand-accent">B</span>
              </span>
              <span className="footer-brand-name">
                Sandeep<span className="footer-brand-accent">.dev</span>
              </span>
            </a>

            <p className="footer-brand-copy">{profile.summary}</p>

            <div className="footer-brand-meta">
              <span className="status-pill footer-status-pill">
                <span className="status-dot" aria-hidden="true" />
                Available for Roles
              </span>
              <span className="footer-brand-loc">
                Bhubaneswar, India · Remote &amp; On-Site Ready
              </span>
            </div>
          </div>

          <nav className="footer-nav-col" aria-label="Footer navigation">
            <h3 className="footer-col-title">Sitemap</h3>
            <ul className="footer-nav-list">
              {FOOTER_LINKS.map(link => (
                <li key={link.label}>
                  <a href={link.href} className="footer-nav-item">
                    <span className="footer-nav-num">{link.num}</span>
                    <span className="footer-nav-label">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-channels">
            <h3 className="footer-col-title">Channels</h3>
            <ul className="footer-channel-list">
              <li>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-channel"
                >
                  <span className="footer-channel-icon">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                  </span>
                  <span className="footer-channel-label">GitHub</span>
                  <span className="footer-channel-handle">@sandeepbehera21</span>
                  <span className="footer-channel-arrow" aria-hidden="true">↗</span>
                </a>
              </li>

              <li>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-channel"
                >
                  <span className="footer-channel-icon">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                  </span>
                  <span className="footer-channel-label">LinkedIn</span>
                  <span className="footer-channel-handle">/in/sandeep2333</span>
                  <span className="footer-channel-arrow" aria-hidden="true">↗</span>
                </a>
              </li>

              <li>
                <a
                  href={profile.socials.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-channel"
                >
                  <span className="footer-channel-icon">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </span>
                  <span className="footer-channel-label">X / Twitter</span>
                  <span className="footer-channel-handle">@Sandeepkumar99B</span>
                  <span className="footer-channel-arrow" aria-hidden="true">↗</span>
                </a>
              </li>

              <li>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-channel"
                >
                  <span className="footer-channel-icon footer-channel-icon-text">PDF</span>
                  <span className="footer-channel-label">Résumé</span>
                  <span className="footer-channel-handle">Download</span>
                  <span className="footer-channel-arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Full-bleed stack ticker */}
      <div className="footer-ticker" aria-hidden="true">
        <div className="footer-ticker-track">
          {[0, 1].map(copy => (
            <div className="footer-ticker-group" key={copy}>
              {TICKER_ITEMS.map(item => (
                <span className="footer-ticker-item" key={`${copy}-${item}`}>
                  {item}
                  <span className="footer-ticker-dot">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="container-pro footer-inner-bottom">
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {profile.name}.</p>
          <p className="footer-bottom-built">
            Designed &amp; built with React, TypeScript &amp; Tailwind.
          </p>
          <button
            type="button"
            onClick={() => smoothScrollTo(0)}
            className="footer-top-btn group"
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <span className="footer-top-icon group-hover:-translate-y-0.5 transition-transform" aria-hidden="true">
              ↑
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}
