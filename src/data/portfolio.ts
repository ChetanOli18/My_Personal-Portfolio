import type {
  InterestItem,
  LanguageItem,
  NavItem,
  ProfileInfo,
  Project,
  SkillCategory,
  TimelineEntry,
} from '../types/portfolio';

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const PROFILE: ProfileInfo = {
  name: 'Chet Bahadur Oli',
  shortName: 'CBO',
  role: 'Software Developer | Web Developer | Manual QA Enthusiast',
  headline: 'Software Developer | Web Developer | Manual QA Enthusiast',
  subheadline:
    "I'm a BCA graduate passionate about building practical digital solutions through software development, web technologies, and continuous learning. I enjoy turning ideas into useful applications and solving real-world technical problems.",
  location: 'Dang, Nepal',
  availability: '',
  email: 'coli37245@gmail.com',
  phone: '+977 9866211239',
  avatarUrl: '/images/profile.jpg',
  degree: 'Bachelor of Computer Applications (BCA)',
  university: 'Tribhuvan University',
  bio: [
    'Chet Bahadur Oli is a Bachelor of Computer Applications (BCA) graduate from Tribhuvan University, Nepal, with practical project experience spanning software and web application development, mobile application development, database management, and manual quality assurance.',
    'Through academic and hands-on projects—including DocVault (a secure document management app), a News Website with Content Management System, a House Rental Management System, and a Parking Management System—he has built a solid foundation in turning real-world workflows into structured digital solutions.',
    'He also completed one month of manual QA experience at Sisnotech Pvt. Ltd. in Tulsipur, Dang, strengthening his attention to software reliability and test fundamentals. Alongside software engineering, he is interested in computer networking and Fiber to the Home (FTTH) technology.',
  ],
  highlights: [
    { label: 'Education', value: 'BCA — Tribhuvan University, Nepal' },
    { label: 'QA Experience', value: 'Sisnotech Pvt. Ltd. (Tulsipur, Dang)' },
    { label: 'Core Focus', value: 'Web, Mobile, Databases & Manual QA' },
    { label: 'Other Interests', value: 'Computer Networking & FTTH' },
  ],
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/ChetanOli18',
      platform: 'github',
    },
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/Chetbdr.oli18',
      platform: 'facebook',
    },

    {
      label: 'TikTok',
      href: 'https://www.tiktok.com/@chetan__wolee18?lang=en',
      platform: 'tiktok',
    },

    {
      label: 'Email',
      href: 'mailto:coli37245@gmail.com',
      platform: 'email',
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core programming languages used across coursework and projects.',
    skills: ['Python', 'Java', 'C', 'JavaScript'],
  },
  {
    id: 'web',
    title: 'Web Development',
    description: 'Frontend and backend technologies for building responsive web apps.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Django', 'Tailwind CSS'],
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    description: 'Cross-platform mobile application development tools.',
    skills: ['React Native', 'Expo', 'TypeScript'],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Relational database design, querying, and data management.',
    skills: ['MySQL', 'SQLite', 'SQL'],
  },
  {
    id: 'testing',
    title: 'Software Testing',
    description: 'Practical quality assurance and verification fundamentals.',
    skills: ['Manual Testing', 'Quality Assurance Fundamentals'],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    description: 'Daily editors and IDEs for software and web development.',
    skills: ['Visual Studio Code', 'Apache NetBeans', 'Dev-C++'],
  },
  {
    id: 'design',
    title: 'Design',
    description: 'Interface design, visual assets, and user experience tooling.',
    skills: ['Figma', 'Canva', 'Adobe Photoshop', 'UI/UX Design'],
  },
  {
    id: 'office',
    title: 'Basic Computer',
    description: 'Documentation, spreadsheets, and presentation software.',
    skills: ['Microsoft Word', 'Excel', 'PowerPoint'],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'docvault',
    title: 'DocVault – Secure Document Management App',
    description:
      'A mobile application designed for secure document storage and management.',
    features: [
      'PIN-based application locking.',
      'Biometric authentication.',
      'Document importing.',
      'Document encryption.',
      'Document search.',
      'Category-based organization.',
    ],
    techStack: ['React Native', 'Expo', 'TypeScript'],
    category: 'Mobile App',
    featured: true,
    thumbnailLabel: 'Mobile App Preview — Replace with DocVault Screenshot',
    thumbnailIcon: 'shield',
    imageUrl: '/images/docvault.png',
    repoUrl: '[https://github.com/ChetanOli18/DocVolt-app]',
  },
  {
    id: 'news-cms',
    title: 'News Website with Content Management System',
    description:
      'A dynamic news website with a custom CMS and administrative dashboard.',
    features: [
      'News article management.',
      'Content publishing and editing.',
      'Image and media management.',
      'Category and navigation management.',
      'Database-driven content management.',
    ],
    techStack: [
      'Python',
      'Django',
      'Tailwind CSS',
      'SQLite',
      'HTML',
      'CSS',
      'JavaScript',
    ],
    category: 'Web Application',
    featured: true,
    thumbnailLabel: 'Web App Preview — Replace with News CMS Screenshot',
    thumbnailIcon: 'newspaper',
    imageUrl: '/images/news-cms.png',
    repoUrl: 'https://github.com/ChetanOli18/nepal-news-daily',
  },
  {
    id: 'house-rental',
    title: 'House Rental Management System',
    description:
      'A web-based house rental management application developed as an academic project.',
    features: [],
    techStack: ['Python', 'Django'],
    category: 'Academic Project',
    featured: false,
    thumbnailLabel: 'Web App Preview — Replace with House Rental Screenshot',
    thumbnailIcon: 'home',
    imageUrl: '/images/house-rental.png',
    repoUrl: '[ADD_HOUSE_RENTAL_GITHUB_URL]',
  },
];

export const AREAS_OF_INTEREST: InterestItem[] = [
  { id: 'software-dev', title: 'Software Development', icon: 'code' },
  { id: 'mobile-dev', title: 'Mobile Application Development', icon: 'smartphone' },
  { id: 'qa', title: 'Software Quality Assurance', icon: 'shield' },
  { id: 'networking', title: 'Computer Networking', icon: 'network' },
  {
    id: 'ftth',
    title: 'Fiber to the Home (FTTH) Technology',
    icon: 'radio',
  },
];

export const LANGUAGES: LanguageItem[] = [
  { name: 'Nepali' },
  { name: 'English', proficiency: 'Intermediate' },
  { name: 'Hindi' },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'sisnotech-qa',
    period: '[Start Date – End Date]', // Editable placeholder for exact dates
    duration: '1 Month',
    title: 'Manual QA Experience',
    organization: 'Sisnotech Pvt. Ltd.',
    location: 'Tulsipur-5, Baruwagaun, Dang, Nepal',
    type: 'experience',
    details: [
      'Gained practical exposure to manual software testing and quality assurance.',
      'Participated in checking software functionality and identifying potential issues.',
      'Learned about software quality and testing procedures.',
      'Improved attention to detail and analytical problem-solving skills.',
    ],
  },
  {
    id: 'tu-bca',
    period: '2021–2026',
    status: 'Completed',
    title: 'Bachelor of Computer Applications (BCA)',
    organization: 'Tribhuvan University',
    college: 'GyanDeep College',
    faculty: 'Faculty of Humanities and Social Sciences',
    location: 'Nepal',
    type: 'education',
    details: [
      'Completed undergraduate studies in computer applications, software engineering, database management systems, web technologies, and computer networks.',
    ],
  },
];
