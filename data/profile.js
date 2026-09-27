// All of the page's content lives in this file. Edit it here and the page
// (pages/index.js) picks up the changes; no layout code needs to change.
//
// Optional fields (period, location, detail, ...) can be left out and the
// page simply won't render them.

export const profile = {
  name: 'Patrick Kling',
  // How the name appears in publication author lists (highlighted on the page).
  shortName: 'P. Kling',
  title: 'Software Engineering Director',
  company: { name: 'Google Cloud', url: 'https://cloud.google.com' },
  location: 'Waterloo, Ontario, Canada',
  email: 'patrick.kling@gmail.com',
  siteUrl: 'https://www.pkling.ca',
  photo: {
    src: '/images/patrick_kling.jpg',
    alt: 'Portrait of Patrick Kling',
  },
  links: {
    linkedin: 'https://www.linkedin.com/in/pkling',
    github: 'https://github.com/pkling',
    scholar: 'https://scholar.google.com/citations?user=xlEbI0IAAAAJ',
  },
  tagline:
    'Engineering leader building data management and AI solutions for healthcare, life sciences, and beyond.',
}

export const about = [
  <>
    I am a software engineering director at{' '}
    <a href="https://cloud.google.com">Google Cloud</a>, where I lead data
    management and AI efforts for the{' '}
    <a href="https://cloud.google.com/solutions/healthcare">
      Healthcare &amp; Life Sciences
    </a>{' '}
    industry and other sectors.
  </>,
  <>
    At Google I have grown from software engineer to engineering director,
    building and leading teams across data management, healthcare, and
    applied AI.
  </>,
  <>
    Before Google, I was a PhD student in the Database Research Group at the{' '}
    <a href="https://uwaterloo.ca">University of Waterloo</a> under the
    supervision of{' '}
    <a href="https://cs.uwaterloo.ca/~tozsu/">M. Tamer &Ouml;zsu</a>, where I
    worked on distributed XML query processing.
  </>,
]

export const focusAreas = [
  'Engineering leadership',
  'Applied AI',
  'Data management',
  'Healthcare & Life Sciences',
  'Databases',
  'Distributed systems',
]

export const experience = [
  {
    company: 'Google',
    url: 'https://cloud.google.com',
    location: 'Waterloo, Ontario',
    summary:
      'Built and led engineering organizations of up to 75 engineers, including Forward Deployed Engineering in Google Cloud’s Applied AI group.',
    roles: [
      {
        title: 'Software Engineering Director',
        current: true,
      },
      { title: 'Software Engineering Manager' },
      { title: 'Staff Software Engineer & Engineering Manager' },
      { title: 'Senior Software Engineer' },
    ],
  },
  {
    company: 'Facebook',
    roles: [
      {
        title: 'Software Engineering Intern, Data Infrastructure',
        period: '2010',
      },
    ],
  },
  {
    company: 'Siemens',
    roles: [{ title: 'Software Developer' }],
  },
]

export const education = [
  {
    school: 'University of Waterloo',
    url: 'https://uwaterloo.ca',
    degree: 'PhD, Computer Science',
    period: '2006 – 2011',
    detail: (
      <>
        Database Research Group, supervised by{' '}
        <a href="https://cs.uwaterloo.ca/~tozsu/">M. Tamer &Ouml;zsu</a>.
        Research on distributed XML query processing.
      </>
    ),
  },
  {
    school: 'University of Mannheim',
    url: 'https://www.uni-mannheim.de/en/',
    degree: 'Diplom, Computer Science & Business',
    period: '2001 – 2006',
  },
]

export const publications = [
  {
    title:
      'Scaling XML Query Processing: Distribution, Localization and Pruning',
    authors: ['P. Kling', 'M. T. Özsu', 'K. Daudjee'],
    venue: 'Distributed and Parallel Databases',
    year: 2011,
    url: 'https://doi.org/10.1007/s10619-011-7085-8',
  },
  {
    title:
      'Generating Efficient Execution Plans for Vertically Partitioned XML Databases',
    authors: ['P. Kling', 'M. T. Özsu', 'K. Daudjee'],
    venue: 'Proceedings of the VLDB Endowment (PVLDB)',
    year: 2010,
    url: 'https://www.vldb.org/pvldb/vol4/p1-kling.pdf',
  },
  {
    title: 'Distributed XML Query Processing',
    authors: ['M. T. Özsu', 'P. Kling'],
    venue: 'International XML Database Symposium (XSym)',
    year: 2010,
    url: 'https://doi.org/10.1007/978-3-642-15684-7_1',
  },
]
