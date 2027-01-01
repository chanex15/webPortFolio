export const profile = {
  name: 'Christian Paul P. Amantiad',
  firstName: 'Christian',
  middleName: 'Paul',
  lastName: 'Amantiad',
  role: 'Developer & Designer',
  location: 'Cagayan de Oro City, Philippines',
  age: 23,
  gradYear: '2025-2026',
  school: 'USTP — Southern Philippines',
  goal: 'Web dev & IT support',
  github: 'https://github.com/chanex15',
  githubHandle: 'github.com/chanex15',
  facebook: 'https://www.facebook.com/chris.tian.39265/',
  linkedin: 'https://www.linkedin.com/in/christian-paul-amantiad-60107b36b/',
  jobstreet: 'https://ph.jobstreet.com/profiles/christianpaul-amantiad-dcr0zJ4NrW',
  telegram: 'https://web.telegram.org/a/#5206886094',
  email: 'Christianamantiad122@gmail.com',
  heroImage: '/portfolio/me2.jpg',
  aboutImage: '/portfolio/me2.jpg',
  resume: '/christian-paul-amantiad-resume.pdf',
  tagline: 'Building fast, user-centered websites from concept to deployment.',
}

export type Profile = typeof profile

export type GalleryItem = {
  title: string
  caption: string
  image: string
  order: number
}

export const roleTags = ['Web Dev', 'UI / UX', 'Programmer', 'Freelancer']

export const aboutParagraphs = [
  "I'm an Information Technology graduate and full-stack web developer based in Cagayan de Oro City, Philippines. I design, build, and deploy complete web applications — owning each project end to end, from first concept to a fast, polished, production-ready site.",
  'My work sits at the intersection of software engineering and cybersecurity. I build interfaces that are intuitive and responsive, then back them with secure, well-structured code — so everything I ship is as reliable and safe as it is easy to use.',
]

export const stats = [
  { num: '23', label: 'Years Old' },
  { num: '2022-2026', label: 'IT Graduate' },
  { num: 'CDO', label: 'Philippines' },
]

export type ProjectCategory = 'pure-code' | 'wordpress' | 'system-admin'

export type Project = {
  index: string
  name: string
  category: ProjectCategory
  url: string
  domain: string
  image: string
  blurb: string
  tags: string[]
}

export const experience = [
  {
    period: 'March 2026',
    role: 'Project Debugging & Code Support',
    company: '2nd-Year IT Students · Bugo, Cagayan de Oro',
    desc: 'Helped a group of 2nd-year IT students from Bugo get their school POS project back on track — a cashier-style system for handling payments and balances. Traced and fixed the JavaScript and Python errors blocking their build, resolved the Firebase database issues, and walked them through what caused each problem.',
    skills: ['Debugging', 'JavaScript', 'Python', 'Firebase'],
  },
  {
    period: '2024 — Present',
    role: 'Freelance Web Developer',
    company: 'Self-Employed · Remote',
    desc: "Designing and developing custom websites and web applications for clients across various industries. Handling everything from UI/UX design to full deployment — delivering responsive, performant, and visually polished digital experiences tailored to each client's needs.",
    skills: ['HTML / CSS', 'JavaScript', 'React', 'UI / UX Design', 'Vercel'],
  },
  {
    period: '2024 — 2025',
    role: 'Front-End Developer',
    company: 'Personal Projects & Open Source',
    desc: 'Built and shipped multiple personal projects including tools for government data, portfolio sites, and interactive web experiences. Focused on clean code architecture, responsive design, and modern CSS techniques including animations and glassmorphism aesthetics.',
    skills: ['Vanilla JS', 'CSS Animations', 'REST APIs', 'Git / GitHub'],
  },
  {
    period: '2023 — 2024',
    role: 'Web Design Enthusiast',
    company: 'Self-Taught · Cagayan de Oro',
    desc: 'Started the journey with self-directed learning through online resources and hands-on experimentation. Mastered HTML, CSS, and JavaScript fundamentals while developing a strong eye for design — turning passion projects into polished, production-ready websites.',
    skills: ['HTML', 'CSS', 'JavaScript', 'Figma'],
  },
]

export const skillGroups = [
  {
    label: 'Frontend',
    skills: [
      'HTML / CSS',
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'Tailwind CSS',
      'Responsive Design',
      'UI / UX Design',
    ],
  },
  {
    label: 'Backend',
    skills: ['Node.js', 'PHP', 'Laravel', 'Python', 'Django', 'REST APIs', 'MySQL', 'PostgreSQL', 'Firebase', 'Supabase', 'Authentication'],
  },
  {
    label: 'Tools & Other',
    skills: ['WordPress', 'Git / GitHub', 'VS Code', 'Figma', 'Linux', 'Vercel', 'Cloudflare', 'Wireshark', 'Nmap', 'Kali Linux'],
  },
]
