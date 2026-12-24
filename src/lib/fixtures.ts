/**
 * Sample content used when no Strapi instance is configured (STRAPI_URL unset)
 * or when Strapi is unreachable. Replace it by publishing entries in Strapi —
 * see /strapi/README.md for the content-type definitions.
 */
import type { Credential, Profile, Project, Skill } from './types'

const cover = (file: string, alt: string) => ({ url: `/img/${file}`, width: 1280, height: 800, alt })
const paper = (file: string, alt: string) => ({ url: `/img/${file}`, width: 895, height: 1120, alt })

export const profile: Profile = {
  name: 'Anette Dahle',
  role: 'Developer & infrastructure tinkerer',
  location: 'Oslo, Norway',
  timezone: 'Europe/Oslo',
  availability: 'Open to junior developer & IT-consultant roles.',
  headline: 'I help *you* understand and create *accessible* software for you.',
  intro:
    'Full-stack developer with a soft spot for the layer underneath. Certified, schooled, and still very curious. I understand human needs, and I know how to make computers do what they should.',
  bio: [
    'I came to the world of IT sideways: Ive always enjoyed tinkering with computers, but I started my career in the arts. After completing my education, I decided to turn my hobby into a profession.',
    'My formal path runs through a higher vocational education in IT development and a two-year higher vocational degree in Web development. Alongside school I collected certifications the slow way — Cisco CCNA, Microsoft Fundamentals, and a bunch of web development courses — and I still enjoy the occasional online course.',
    'I like small teams, clear READMEs, and code reviews that teach. Outside the terminal you will find me on a ferry somewhere along the west coast, usually with a paperback and an opinion about the timetable.',
  ],
  email: 'contact@anettedahle.no',
  socials: [
    { platform: 'github', label: 'GitHub', handle: '@anettedahle', url: 'https://github.com/AnetteDahle' },
    { platform: 'linkedin', label: 'LinkedIn', handle: 'in/anette-d', url: 'https://www.linkedin.com/in/anette-d/' },
    // { platform: 'bluesky', label: 'Bluesky', handle: '@anette.dev', url: 'https://bsky.app/' },
    // { platform: 'mastodon', label: 'Mastodon', handle: '@anette@hachyderm.io', url: 'https://hachyderm.io/' },
  ],
}

export const projects: Project[] = [
  {
    slug: 'wor',
    title: 'World of Reos',
    category: 'full',
    year: 2026,
    summary: 'A small, building fantasy stories, creating characters and enjoying the activities in the World of Reos.',
    body: [
      'World of Reos is a community where gaming meets art. Artists creates characters, makes stories and share them with the community.',
      'The ARPG (Art Role Playing Game) was founded in 2016 and I have been a part of the mod team since 2017 with a few years hiatus. I recently came back as a part of the LoreKeeper development team, which is what I present to you here.',
      'With over 1200 user and nearly 20,000 characters uploaded, World of Reos is one of the largest ARPGs in the world. The LoreKeeper is a new tool for the community to create and manage their characters, stories and activities.',
      'Lorekeeper is an open Source Laravel project created by GitHub user Corowne, originally created to keep track of character masterlists. Now Lorekeeper is a versatile tool for many ARPGs and specie collections. It has a fully  fledged interface for moderators to manage characters and activities, and the posibilities are ever-expanding with the continued making of extensions.',
    ],
    role: 'Maintainer, Developer, frontend & backend',
    stack: ['Laravel', 'TypeScript', 'Bootstrap'],
    liveUrl: 'https://wor-keeper.com',
    featured: true,
    cover: cover('project-wor.png', 'Risograph-style map of a fjord with ferry routes in red'),
  },
  {
    slug: 'kukuri',
    title: 'Kukuri',
    category: 'full',
    year: 2025,
    summary: 'A small, building fantasy stories, creating characters and enjoying the activities in Kukuri.',
    body: [
      'Kukuri is a community where gaming meets art. Artists creates characters, makes stories and share them with the community.',
      'Kukuri is a smaller ARPG with about 500 very dedicated users. I have been partt of the group since 2017 and joined the mod team in 2025 to help with development of the LoreKeeper together with one other developer.',
      'Lorekeeper is an open Source Laravel project created by GitHub user Corowne, originally created to keep track of character masterlists. Now Lorekeeper is a versatile tool for many ARPGs and specie collections. It has a fully  fledged interface for moderators to manage characters and activities, and the posibilities are ever-expanding with the continued making of extensions.',
    ],
    role: 'Maintainer, Developer, frontend & backend',
    stack: ['Laravel', 'TypeScript', 'Bootstrap'],
    liveUrl: 'https://www.kukuri-arpg.com',
    featured: true,
    cover: cover('project-kukuri.png', 'Isometric illustration of a small server rack with flowing cables'),
  },
  {
    slug: 'geomark',
    title: 'Geomark',
    category: 'full',
    year: 2026,
    summary: 'TBA',
    body: [
      '-',
    ],
    role: 'Solo built',
    stack: ['React', 'TypeScript'],
    repoUrl: 'https://github.com/',
    featured: true,
    cover: cover('geomark.png', 'Overlapping receipts and coins arranged in a precise grid'),
  },
  // {
  //   slug: 'fjellvaer',
  //   title: 'Fjellvær',
  //   category: 'tools',
  //   year: 2024,
  //   summary: 'A tiny Go CLI that prints a mountain forecast as a terminal sparkline before you head out.',
  //   body: [
  //     'Fjellvær pulls the open forecast API from the Norwegian Meteorological Institute and renders wind, precipitation and freezing level for any summit as compact sparklines right in the terminal.',
  //     'It ships as a single static binary for Linux, macOS and Windows, respects the API’s caching headers properly, and has a --json flag so it can feed other scripts.',
  //   ],
  //   role: 'Solo',
  //   stack: ['Go', 'Cobra', 'GitHub Actions', 'GoReleaser'],
  //   repoUrl: 'https://github.com/',
  //   featured: false,
  //   cover: cover('project-fjellvaer.jpg', 'Mountain ridge drawn as stacked chart lines with a small sun'),
  // },
  // {
  //   slug: 'bokhylla',
  //   title: 'Bokhylla',
  //   category: 'academic',
  //   year: 2023,
  //   summary: 'Final-year school project: an inventory and lending system for a municipal school library.',
  //   body: [
  //     'Bokhylla was the graduation project for my vocational certificate. Our team of three interviewed two school librarians, mapped their lending workflow on paper, and replaced a shared spreadsheet with a small web application.',
  //     'Students scan a book’s barcode with a phone camera to borrow it; librarians get overdue reminders and a weekly stock report. The system has been in use at the school since August 2023.',
  //     'I was responsible for the data model, the REST API and the deployment on the school’s Windows Server environment — which taught me more about IIS than I ever planned to know.',
  //   ],
  //   role: 'Team of three — backend & deployment',
  //   stack: ['C#', 'ASP.NET Core', 'SQL Server', 'IIS', 'Razor Pages'],
  //   featured: false,
  //   cover: cover('project-bokhylla.jpg', 'Book spines forming a barcode-like rhythm, one highlighted in red'),
  // },
]

export const credentials: Credential[] = [
  {
    id: 'ccna',
    title: 'Cisco Certified Network Associate (CCNA)',
    issuer: 'Cisco',
    category: 'certification',
    issued: '2024-02-19',
    credentialId: '3b5f2aba-f731-46ca-8499-38b9c0d11612',
    verifyUrl: 'https://www.credly.com/badges/3b5f2aba-f731-46ca-8499-38b9c0d11612/public_url',
    description: 'Cisco verifies the earner of this badge successfully completed the Networking Basics course and achieved this student level credential.',
    skills: ['Application Services', 'Switching', 'IPv4 Addresses', 'Subnetting', 'Network Types', 'Protocol standards'],
    image: paper('cert-cisco.jpg', 'Framed certificate on linen next to a coiled network cable'),
  },
  {
    id: 'ms-900',
    title: 'Microsoft Fundamentals (MS-900)',
    issuer: 'Microsoft',
    category: 'certification',
    issued: '2024-02-9',
    credentialId: '69B9D7DB1AC59417',
    verifyUrl: 'https://learn.microsoft.com/api/credentials/share/nb-no/AnetteDahle-9144/69B9D7DB1AC59417?sharingId=18A8DD0AA2D515D9',
    description: 'Demonstrate an understanding of Microsoft 365 for delivering industry-leading productivity apps, along with intelligent cloud services and world-class security.',
    skills: ['Microsoft 365', 'Cloud Services', 'Security', 'Compliance', 'Microsoft 365 Apps'],
    image: paper('cert-microsoft.jpg', 'Certificate with a wax seal on a desk beside a keyboard'),
  },
  {
    id: 'html',
    title: 'HTML Developer Certificate',
    issuer: 'W3Schools',
    category: 'certification',
    issued: '2022-11-16',
    credentialId: '1N5ANMYCGZ',
    verifyUrl: 'https://verify.w3schools.com/1N5ANMYCGZ',
    description: 'Completed an HTML developer exam after completing the HTML course.',
    skills: ['HTML, HTML5'],
    image: paper('cert-html.jpg', 'Framed certificate leaning on a wall with a brass padlock in front'),
  },
  {
    id: 'js',
    title: 'JavaScript Developer Certificate',
    issuer: 'W3Schools',
    category: 'certification',
    issued: '2022-10-28',
    credentialId: '1N36QUNWGH',
    verifyUrl: 'https://verify.w3schools.com/1N36QUNWGH',
    description: 'Completed a JavaScript developer exam after completing the JavaScript course.',
    skills: ['JavaScript', 'ES6', 'DOM Manipulation'],
    image: paper('cert-js.jpg', 'Framed certificate leaning on a wall with a brass padlock in front'),
  },
  {
    id: 'fagbrev',
    title: 'Higher vocational education (Fagbrev) — IT Consultant',
    issuer: 'Vestland Fylkeskommune',
    category: 'education',
    issued: '2019-06-14',
    description: '2 years of higher vocational education in IT operations, networking and Windows Server administration. Final project: a small office network with a Windows Server domain, file server and Active Directory.',
    skills: ['Azure', 'Windows Server', 'Networking', 'Project work'],
    image: paper('fagbrev_riktignavn.jpg', 'Diploma in an open leather folder with a fountain pen'),
  },
  {
    id: 'fagskole',
    title: 'Higher vocational degree (Fagskole grad) — Web Development',
    issuer: 'Noroff Fagskole',
    category: 'education', 
    issued: '2023-06-20',
    description: 'Two-year, 125.5-credit higher vocational degree in Web development. Final project: Booking site for Venues built on React, TypeScript and a REST API.',
    skills: ['React', 'JavaScript', 'Web development', 'UI/UX', 'Project work'],
    image: paper('cert-fagskole.jpg', 'Rolled diploma tied with a red ribbon on a blank diploma sheet'),
  },
]

export const skills: Skill[] = [
  { name: 'JavaScript', group: 'languages', level: 4 },
  { name: 'TypeScript', group: 'languages', level: 3 },
  { name: 'SQL', group: 'languages', level: 4 },
  { name: 'Bash', group: 'languages', level: 3 },
  { name: 'Laravel', group: 'frameworks', level: 5 },
  { name: 'Next.js', group: 'frameworks', level: 4 },
  { name: 'React', group: 'frameworks', level: 3 },
  { name: 'DB', group: 'infrastructure', level: 3 },
  { name: 'Networking', group: 'infrastructure', level: 3 },
  { name: 'Accessibility', group: 'practice', level: 4 },
  { name: 'Customer support', group: 'practice', level: 5 },
  { name: 'Observability', group: 'practice', level: 3 },
]
