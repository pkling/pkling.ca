import Head from 'next/head'
import Image from 'next/image'
import styles from '../styles/home.module.css'
import {
  profile,
  about,
  focusAreas,
  experience,
  education,
  publications,
} from '../data/profile'
import {
  ArrowUpRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  ScholarIcon,
} from '../components/icons'

const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'publications', label: 'Publications' },
]

function Section({ id, title, children }) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className={styles.sectionTitle}>
        {title}
      </h2>
      <div className={styles.sectionBody}>{children}</div>
    </section>
  )
}

function MaybeLink({ href, children }) {
  return href ? <a href={href}>{children}</a> : children
}

// Keeps the trailing arrow on the same line as the title's last word.
function TitleWithArrow({ title }) {
  const words = title.split(' ')
  const last = words.pop()
  return (
    <>
      {words.length > 0 && `${words.join(' ')} `}
      <span className={styles.nowrap}>
        {last}
        <ArrowUpRightIcon className={styles.pubArrow} />
      </span>
    </>
  )
}

function SeoHead() {
  const title = `${profile.name} · ${profile.title}, ${profile.company.name}`
  const description = `${profile.title} at ${profile.company.name}. ${profile.tagline}`
  const image = `${profile.siteUrl}${profile.photo.src}`
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: profile.siteUrl,
    image,
    jobTitle: profile.title,
    worksFor: { '@type': 'Organization', name: profile.company.name },
    alumniOf: education.map((school) => ({
      '@type': 'CollegeOrUniversity',
      name: school.school,
    })),
    sameAs: Object.values(profile.links),
  }

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href={`${profile.siteUrl}/`} />
      <meta property="og:type" content="profile" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={`${profile.siteUrl}/`} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
    </Head>
  )
}

function Hero() {
  const { links } = profile
  return (
    <section className={styles.hero} aria-label="Introduction">
      <div className={styles.heroText}>
        <p className={styles.eyebrow}>
          <MapPinIcon width="16" height="16" />
          {profile.location}
        </p>
        <h1 className={styles.name}>{profile.name}</h1>
        <p className={styles.headline}>
          {profile.title} at{' '}
          <a href={profile.company.url}>{profile.company.name}</a>
        </p>
        <p className={styles.tagline}>{profile.tagline}</p>
        <ul className={styles.actions}>
          <li>
            <a
              className={`${styles.button} ${styles.buttonPrimary}`}
              href={`mailto:${profile.email}`}
            >
              <MailIcon />
              Get in touch
            </a>
          </li>
          <li>
            <a className={styles.button} href={links.linkedin}>
              <LinkedInIcon />
              LinkedIn
            </a>
          </li>
          <li>
            <a className={styles.button} href={links.github}>
              <GitHubIcon />
              GitHub
            </a>
          </li>
          <li>
            <a className={styles.button} href={links.scholar}>
              <ScholarIcon />
              Scholar
            </a>
          </li>
        </ul>
      </div>
      <div className={styles.portrait}>
        <Image
          src={profile.photo.src}
          alt={profile.photo.alt}
          layout="fill"
          objectFit="cover"
          objectPosition="50% 28%"
          sizes="(min-width: 860px) 360px, 128px"
          priority
        />
      </div>
    </section>
  )
}

function About() {
  return (
    <Section id="about" title="About">
      <div className={styles.prose}>
        {about.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
      <ul className={styles.chips} aria-label="Focus areas">
        {focusAreas.map((area) => (
          <li key={area} className={styles.chip}>
            {area}
          </li>
        ))}
      </ul>
    </Section>
  )
}

function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className={styles.cards}>
        {experience.map((job) => (
          <li key={job.company} className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.cardTitle}>
                <MaybeLink href={job.url}>{job.company}</MaybeLink>
              </h3>
              {job.location && (
                <span className={styles.meta}>{job.location}</span>
              )}
            </div>
            {job.summary && <p className={styles.cardText}>{job.summary}</p>}
            <ol className={styles.roles}>
              {job.roles.map((role) => (
                <li
                  key={role.title}
                  className={`${styles.role} ${
                    role.current ? styles.roleCurrent : ''
                  }`}
                >
                  <div className={styles.roleHeader}>
                    <span className={styles.roleTitle}>{role.title}</span>
                    {role.current && (
                      <span className={styles.badge}>Current</span>
                    )}
                    {role.period && (
                      <span className={styles.meta}>{role.period}</span>
                    )}
                  </div>
                  {role.detail && (
                    <p className={styles.roleDetail}>{role.detail}</p>
                  )}
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Education() {
  return (
    <Section id="education" title="Education">
      <ul className={`${styles.cards} ${styles.cardGrid}`}>
        {education.map((school) => (
          <li key={school.school} className={styles.card}>
            <h3 className={styles.cardTitle}>
              <MaybeLink href={school.url}>{school.school}</MaybeLink>
            </h3>
            <p className={styles.degree}>{school.degree}</p>
            {school.period && <p className={styles.meta}>{school.period}</p>}
            {school.detail && (
              <p className={styles.cardText}>{school.detail}</p>
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
}

function Publications() {
  return (
    <Section id="publications" title="Publications">
      <ol className={styles.pubs}>
        {publications.map((pub) => (
          <li key={pub.title} className={styles.pub}>
            <h3 className={styles.pubTitle}>
              <a href={pub.url}>
                <TitleWithArrow title={pub.title} />
              </a>
            </h3>
            <p className={styles.pubAuthors}>
              {pub.authors.map((author, i) => (
                <span key={author}>
                  {i > 0 && ', '}
                  {author === profile.shortName ? (
                    <strong>{author}</strong>
                  ) : (
                    author
                  )}
                </span>
              ))}
            </p>
            <p className={styles.meta}>
              {pub.venue} <span className={styles.nowrap}>· {pub.year}</span>
            </p>
          </li>
        ))}
      </ol>
      <p className={styles.more}>
        <a href={profile.links.scholar}>All publications on Google Scholar</a>
      </p>
    </Section>
  )
}

export default function Home() {
  return (
    <div className={styles.page}>
      <SeoHead />
      <a className={styles.skipLink} href="#main">
        Skip to content
      </a>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a href="#main" className={styles.brand} aria-label={profile.name}>
            PK
          </a>
          <nav aria-label="Sections" className={styles.nav}>
            <ul>
              {sections.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" className={styles.main}>
        <Hero />
        <About />
        <Experience />
        <Education />
        <Publications />
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <ul>
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <a href={profile.links.linkedin}>LinkedIn</a>
            </li>
            <li>
              <a href={profile.links.github}>GitHub</a>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  )
}
