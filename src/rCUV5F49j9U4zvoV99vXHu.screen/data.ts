/** Everything the page states, copied from the supplied JSON. */
export const basics = {
  name: 'Fahry Fareetheen',
  role: 'Entry-Level Web Developer',
  location: 'Batticaloa, Sri Lanka',
  phone: '+94 76 549 1392',
  email: 'fahry9929@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/fahry-fareetheen00/',
    github: 'https://github.com/Fahry0007',
  },
  availability: ['On-site', 'Hybrid', 'Remote'],
  summary:
    'Motivated Entry-Level Web Developer with a solid foundation in HTML, CSS, and JavaScript, complemented by C Programming and Python (Fundamentals). Trained in Web Development through CODL, University of Moratuwa, and certified through American Corner Batticaloa (U.S. Embassy Sri Lanka), Cisco Networking Academy, and LinkedIn Learning. Currently pursuing Cybersecurity studies at Marstech, Mawanella, with a growing interest in web security. Additional front-end practice includes TypeScript, React, Vite, and Tailwind CSS.',
}

export const portfolioProject = {
  title: 'Personal Portfolio Website',
  stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
  type: 'Solo',
  liveUrl: 'https://my-portfolio-project-kappa-murex.vercel.app/',
  repoUrl: 'https://github.com/Fahry0007/MyPortfolioProject.git',
  highlights: [
    'Built a responsive personal portfolio website using React, TypeScript, Vite, and Tailwind CSS with smooth animations and modern UI design.',
    'Implemented light/dark theme switching, deployed on Vercel, and version-controlled on GitHub.',
  ],
}

export const groupProject = {
  title: 'Web Group Project 01',
  stack: ['Group Web Development'],
  type: 'Group',
  repoUrl: 'https://github.com/sambulider/web-group-01.git',
  highlights: [
    'Collaborated in a team environment to plan, build, and maintain a shared web development project using Git and GitHub.',
    'Contributed to front-end implementation while practicing effective communication and version-control workflows.',
  ],
}

export const soloProject = {
  title: 'Travel Lanka Website',
  stack: ['HTML', 'CSS', 'JavaScript'],
  type: 'Solo',
  liveUrl: 'https://fahry0007.github.io/Travel-Lanka-Website/',
  repoUrl: 'https://github.com/Fahry0007/Travel-Lanka-Website.git',
  highlights: [
    'Developed a travel and tourism website showcasing a clean layout and well-structured web content.',
    'Applied foundational front-end development and web design principles, maintaining and versioning the source code on GitHub.',
  ],
}

export const education = [
  {
    program: 'Cybersecurity',
    status: 'In Progress',
    institution: 'Marstech, Mawanella, Sri Lanka',
    period: '2026 – Present',
    website: 'https://marstech.lk/',
    coursework: [] as string[],
  },
  {
    program: 'Web Development (Front-End Web Development & Web Design for Beginners)',
    status: 'Completed',
    institution:
      'Centre for Open & Distance Learning (CODL), University of Moratuwa, Sri Lanka',
    period: '2026',
    website: null,
    coursework: [
      'Web Design for Beginners',
      'Front-End Web Development',
      'Version Control',
      'Collaborative Coding',
    ],
  },
  {
    program: 'G.C.E. Ordinary Level (O/L)',
    status: 'Completed',
    institution: 'Kattankudy, Sri Lanka',
    period: '2021',
    website: null,
    coursework: [] as string[],
  },
]

export const webTechnologies = ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Vite', 'Tailwind CSS']

export const otherSkills = [
  { group: 'Programming languages', items: ['C Programming', 'Python (Fundamentals)'] },
  { group: 'Version control', items: ['Git', 'GitHub'] },
  { group: 'AI and productivity', items: ['AI-Assisted Coding', 'Debugging', 'Documentation'] },
  { group: 'Security awareness', items: ['Foundational Cybersecurity Concepts (Ongoing)'] },
  {
    group: 'Soft skills',
    items: ['Teamwork', 'Communication', 'Problem-Solving', 'Adaptability', 'Time Management'],
  },
]

export const languages = [
  { name: 'Tamil', level: 'Native' },
  { name: 'English', level: 'Professional Working / Intermediate' },
  { name: 'Sinhala', level: 'Basic / Intermediate' },
]

export const certifications = [
  {
    title: 'Web Development Program (3 Months)',
    issuer: 'American Corner Batticaloa, U.S. Embassy Sri Lanka',
    period: 'May 29 – Aug 29, 2026',
    verificationCode: null,
    verifyUrl: null,
  },
  {
    title: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy & OpenEDG Python Institute',
    period: 'Issued: Oct 07, 2026',
    verificationCode: null,
    verifyUrl: null,
  },
  {
    title: 'Software Project Management Foundations',
    issuer: 'LinkedIn Learning',
    period: 'Completed: Sep 30, 2025',
    verificationCode: null,
    verifyUrl: null,
  },
  {
    title: 'Front-End Web Development',
    issuer: 'CODL, University of Moratuwa',
    period: '2026',
    verificationCode: 'WPwSY8WsXq',
    verifyUrl: 'https://open.uom.lk/verify',
  },
  {
    title: 'Web Design for Beginners',
    issuer: 'CODL, University of Moratuwa',
    period: '2026',
    verificationCode: 'cWHFYHenwi',
    verifyUrl: 'https://open.uom.lk/verify',
  },
]

export const sections = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
]

/** Scrolls to a section and moves keyboard focus with it. */
export function goToSection(event: { preventDefault: () => void }, id: string) {
  const target = document.getElementById(id)
  if (!target) return
  event.preventDefault()
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' })
  target.focus({ preventScroll: true })
}
