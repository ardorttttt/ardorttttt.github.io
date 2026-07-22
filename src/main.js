import './style.css'
import { about, education, profile, projects, skillGroups, socialLinks } from './content.js'

const app = document.querySelector('#app')

const escapeHtml = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')

const renderLink = (url, label, className = '') => {
  if (!url) return ''

  const isExternal = url.startsWith('http')
  const externalAttributes = isExternal ? ' target="_blank" rel="noreferrer"' : ''
  return `<a class="${className}" href="${escapeHtml(url)}"${externalAttributes}>${escapeHtml(label)}</a>`
}

const renderProject = (project) => `
  <article class="project-card">
    <div class="project-card__meta">
      <span class="project-number">${escapeHtml(project.number)}</span>
      <ul class="tag-list" aria-label="Technologies">
        ${project.technologies.map((technology) => `<li>${escapeHtml(technology)}</li>`).join('')}
      </ul>
    </div>
    <h3>${escapeHtml(project.title)}</h3>
    <p>${escapeHtml(project.description)}</p>
    ${renderLink(project.link, `${project.linkLabel} ↗`, 'text-link')}
  </article>
`

app.innerHTML = `
  <a class="skip-link" href="#main-content">Skip to content</a>

  <header class="site-header">
    <div class="shell nav-wrap">
      <a class="wordmark" href="#top" aria-label="Go to the top of the page">
        <span>${escapeHtml(profile.initials)}</span>
        <span class="wordmark__name">${escapeHtml(profile.name)}</span>
      </a>

      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation">
        <span class="sr-only">Toggle navigation</span>
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
      </button>

      <nav id="primary-navigation" class="primary-nav" aria-label="Primary navigation">
        <a href="#about">About</a>
        <a href="#education">Education</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>

      <button class="theme-toggle" type="button" aria-label="Switch to dark theme" title="Switch theme">
        <span class="theme-toggle__sun" aria-hidden="true">☀</span>
        <span class="theme-toggle__moon" aria-hidden="true">☾</span>
      </button>
    </div>
  </header>

  <main id="main-content">
    <section class="hero" id="top" aria-labelledby="hero-title">
      <div class="shell hero__grid">
        <div class="hero__copy">
          <p class="eyebrow">${escapeHtml(profile.eyebrow)}</p>
          <h1 id="hero-title">${escapeHtml(profile.name)}<span>${escapeHtml(profile.title)}</span></h1>
          <p class="hero__summary">${escapeHtml(profile.summary)}</p>
          <div class="hero__actions">
            <a class="button button--primary" href="#projects">Explore my work <span aria-hidden="true">↓</span></a>
            <a class="button button--quiet" href="mailto:${escapeHtml(profile.email)}">Start a conversation</a>
          </div>
        </div>

        <aside class="hero-card" aria-label="Profile snapshot">
          <div class="hero-card__monogram" aria-hidden="true">${escapeHtml(profile.initials)}</div>
          <dl>
            <div><dt>Based in</dt><dd>${escapeHtml(profile.location)}</dd></div>
            <div><dt>Currently</dt><dd>${escapeHtml(profile.availability)}</dd></div>
          </dl>
        </aside>
      </div>
    </section>

    <section class="section section--cream" id="about" aria-labelledby="about-title">
      <div class="shell split-layout">
        <div class="section-heading">
          <p class="eyebrow">01 · About</p>
          <h2 id="about-title">${escapeHtml(about.heading)}</h2>
        </div>
        <div class="about-copy">
          ${about.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}
          <ol class="principle-list">
            ${about.principles.map((principle, index) => `<li><span>0${index + 1}</span>${escapeHtml(principle)}</li>`).join('')}
          </ol>
        </div>
      </div>
    </section>

    <section class="section" id="education" aria-labelledby="education-title">
      <div class="shell">
        <div class="section-heading section-heading--row">
          <div>
            <p class="eyebrow">02 · Education</p>
            <h2 id="education-title">Where I am learning.</h2>
          </div>
          <p>Formal study, communities, and the ideas shaping my work.</p>
        </div>
        <div class="education-list">
          ${education
            .map(
              (item) => `
                <article class="education-item">
                  <p class="education-item__period">${escapeHtml(item.period)}</p>
                  <div>
                    <h3>${escapeHtml(item.school)}</h3>
                    <p class="education-item__degree">${escapeHtml(item.degree)}</p>
                    <p>${escapeHtml(item.details)}</p>
                  </div>
                </article>
              `,
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section section--ink" id="skills" aria-labelledby="skills-title">
      <div class="shell">
        <div class="section-heading section-heading--row">
          <div>
            <p class="eyebrow">03 · Skills</p>
            <h2 id="skills-title">Tools I use to turn ideas into useful work.</h2>
          </div>
          <p>Keep this list focused on skills you can discuss and demonstrate.</p>
        </div>
        <div class="skill-grid">
          ${skillGroups
            .map(
              (group) => `
                <article class="skill-group">
                  <h3>${escapeHtml(group.title)}</h3>
                  <ul>${group.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
                </article>
              `,
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section" id="projects" aria-labelledby="projects-title">
      <div class="shell">
        <div class="section-heading section-heading--row">
          <div>
            <p class="eyebrow">04 · Selected work</p>
            <h2 id="projects-title">Projects with a story behind them.</h2>
          </div>
          <p>Show the question, your contribution, and what changed because of the work.</p>
        </div>
        <div class="project-grid">${projects.map(renderProject).join('')}</div>
      </div>
    </section>

    <section class="contact" id="contact" aria-labelledby="contact-title">
      <div class="shell contact__grid">
        <div>
          <p class="eyebrow">05 · Contact</p>
          <h2 id="contact-title">Have a thoughtful problem to solve?</h2>
        </div>
        <div class="contact__details">
          <p>Tell me what you are working on, what you need, and why it matters.</p>
          <a class="contact__email" href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)} <span aria-hidden="true">↗</span></a>
          <div class="social-links">
            ${socialLinks.map((link) => renderLink(link.url, link.label)).join('')}
            ${renderLink(profile.resumeUrl, 'Résumé')}
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="shell">
      <p>© <span data-current-year></span> ${escapeHtml(profile.name)}</p>
      <a href="#top">Back to top ↑</a>
    </div>
  </footer>
`

const root = document.documentElement
const themeToggle = document.querySelector('.theme-toggle')
const navToggle = document.querySelector('.nav-toggle')
const primaryNavigation = document.querySelector('.primary-nav')
const colorSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)')

const getSavedTheme = () => {
  try {
    return localStorage.getItem('portfolio-theme')
  } catch {
    return null
  }
}

const setTheme = (theme, shouldSave = false) => {
  root.dataset.theme = theme
  themeToggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`)

  if (shouldSave) {
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      // The selected theme still works when storage is blocked by the browser.
    }
  }
}

const savedTheme = getSavedTheme()
setTheme(savedTheme || (colorSchemeQuery.matches ? 'dark' : 'light'))

themeToggle.addEventListener('click', () => {
  setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true)
})

colorSchemeQuery.addEventListener('change', (event) => {
  if (!getSavedTheme()) setTheme(event.matches ? 'dark' : 'light')
})

navToggle.addEventListener('click', () => {
  const isOpen = navToggle.getAttribute('aria-expanded') === 'true'
  navToggle.setAttribute('aria-expanded', String(!isOpen))
  primaryNavigation.classList.toggle('is-open', !isOpen)
})

primaryNavigation.addEventListener('click', (event) => {
  if (event.target.matches('a')) {
    navToggle.setAttribute('aria-expanded', 'false')
    primaryNavigation.classList.remove('is-open')
  }
})

document.querySelector('[data-current-year]').textContent = new Date().getFullYear()
