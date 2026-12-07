export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const ROLES = [
  'Full-Stack Software Developer',
  'ASP.NET Core & React.js Developer',
];

export const RESUME_LINK = 'https://nawal-kishor-patel-resume.tiiny.site';

export const ABOUT_CARDS = [
  {
    key: 'role',
    icon: 'role',
    title: 'CURRENT ROLE',
    text: 'Full Stack Software Developer',
  },
  {
    key: 'company',
    icon: 'company',
    title: 'COMPANY',
    text: 'Dynamic Technosoft',
    href: 'https://www.dynamic.net.np',
  },
  {
    key: 'education',
    icon: 'education',
    title: 'EDUCATION',
    text: 'Btech/CSE — DIT University',
  },
  {
    key: 'location',
    icon: 'location',
    title: 'LOCATION',
    text: 'Birgunj, Nepal',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Frontend',
    summary: 'Building responsive and animated user interfaces with modern JavaScript and TypeScript frameworks.',
    footer: 'Modern UI Development',
    skills: [
      { name: 'React', logo: 'https://cdn.simpleicons.org/react/61DAFB' },
      { name: 'Tailwind CSS', logo: 'https://cdn.simpleicons.org/tailwindcss/06B6D4' },
      { name: 'JavaScript', logo: 'https://cdn.simpleicons.org/javascript/F7DF1E' },
      { name: 'HTML5', logo: 'https://cdn.simpleicons.org/html5/E34F26' },
      { name: 'CSS3', logo: 'https://cdn.simpleicons.org/css/1572B6' },
    ],
  },
  {
    title: 'Backend',
    summary: 'Designing and implementing backend systems with ASP.NET Core, Node.js, and RESTful APIs.',
    footer: 'API & Database Development',
    skills: [
      { name: 'ASP.NET Core', logo: 'https://cdn.simpleicons.org/dotnet/512BD4' },
      { name: 'Node.js', logo: 'https://cdn.simpleicons.org/nodedotjs/339933' },
      { name: 'RESTful APIs', customApiSvg: true },
      { name: 'MySQL', logo: 'https://cdn.simpleicons.org/mysql/4479A1' },
      { name: 'MongoDB', logo: 'https://cdn.simpleicons.org/mongodb/47A248' },
      { name: 'SQL Server', logo: 'https://cdn.simpleicons.org/microsoftsqlserver/CC2927' },
    ],
  },
  {
    title: 'Tools',
    summary: 'Utilizing version control systems, development environments, and productivity tools.',
    footer: 'Development Workflow',
    skills: [
      { name: 'Git', logo: 'https://cdn.simpleicons.org/git/F05032' },
      { name: 'GitHub', logo: 'https://cdn.simpleicons.org/github/FFFFFF' },
      {
        name: 'VS Code',
        logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/visualstudiocode.svg',
      },
      { name: 'Postman', logo: 'https://cdn.simpleicons.org/postman/FF6C37' },
      { name: 'Docker', logo: 'https://cdn.simpleicons.org/docker/2496ED' },
      
    ],
  },
];

export const EXTRA_TECH = [
  { name: 'Java', logo: 'https://cdn.simpleicons.org/openjdk/ED8B00' },
  { name: 'R', logo: 'https://cdn.simpleicons.org/r/276DC3' },
  { name: 'Python', logo: 'https://cdn.simpleicons.org/python/3776AB' },
  { name: 'Pandas', logo: 'https://cdn.simpleicons.org/pandas/150458' },
  { name: 'TensorFlow', logo: 'https://cdn.simpleicons.org/tensorflow/FF6F00' },
  { name: 'NumPy', logo: 'https://cdn.simpleicons.org/numpy/013243' },
  { name: 'Matplotlib', logo: 'https://cdn.simpleicons.org/matplotlib/11557C' },
  { name: 'Power BI', logo: 'https://cdn.simpleicons.org/powerbi/FFC299' },
];

export const EXPERIENCE = {
  badge: 'Oct, 2026 – Present',
  role: 'Software Development Intern',
  organization: 'Dynamic Technosoft Pvt. Ltd. — Birgunj, Nepal',
  overview:
    'Currently working as a Full-Stack Development Intern, developing practical web applications using ASP.NET Core and React.js. Gaining hands-on experience in backend development, database management, API integration, and responsive frontend development.',
  responsibilities: [
    'Developing RESTful APIs using ASP.NET Core and C#.',
    'Building responsive user interfaces using React.js.',
    'Designing and managing databases using SQL Server.',
    'Working with Entity Framework Core and database migrations.',
    'Implementing JWT authentication and role-based authorization.',
    'Integrating frontend components with backend APIs.',
    'Testing, debugging, and improving application functionality.',
  ],
  stack: [
    'C#',
    'ASP.NET Core',
    'React.js',
    'JavaScript',
    'SQL Server',
    'Entity Framework Core',
    'HTML',
    'CSS',
    'Git',
  ],
};

export const PROJECTS = [
  {
    id: 'dit-erp',
    image: '/assets/ditERP.png',
    alt: 'College Role Based ERP project dashboard',
    caption: 'College management and role-based operations dashboard',
    repoUrl: 'https://github.com/singhraj2004610-cmd/Dit-ERP',
    title: 'College Role Based ERP',
    description:
      'A College Role Based ERP System built with ASP.NET Core, React.js, and SQL Server. It includes features for student management, faculty management, and administrative tasks.',
  },
  {
    id: 'trip-planner',
    image: '/assets/tripplanner.png',
    alt: 'Trip Planner project dashboard',
    caption: 'Trip planning and management dashboard',
    repoUrl: 'https://github.com/singhraj2004610-cmd/AI_Trip_Planner',
    title: 'Trip Planner',
    description:
      'A Trip Planning and Management System built for organizing travel itineraries, destinations, and trip workflows.',
  },
];

export const HEADER_SOCIALS = [
  {
    id: 'github',
    href: 'https://github.com/nawalpatel12',
    label: 'GitHub profile',
    external: true,
  },
  {
    id: 'linkedin',
    href: 'https://www.linkedin.com/in/nawal-kishor-patel/',
    label: 'LinkedIn profile',
    external: true,
  },
  {
    id: 'email',
    href: 'mailto:nawalpatel212@gmail.com',
    label: 'Email Nawal Kishor Patel',
    external: false,
  },
];

export const CONTACT_ITEMS = [
  {
    id: 'github',
    title: 'GitHub',
    description: 'Explore my repositories and coding projects.',
    href: 'https://github.com/nawalpatel12',
    external: true,
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    description: 'Connect with me professionally and explore my career journey.',
    href: 'https://www.linkedin.com/in/nawal-kishor-patel/',
    external: true,
  },
  {
    id: 'email',
    title: 'Email',
    description: 'Send me a message for opportunities or collaboration.',
    href: 'mailto:nawalpatel212@gmail.com',
    external: false,
  },
  {
    id: 'phone',
    title: 'Phone',
    description: 'Reach me directly for a quick conversation.',
    href: 'tel:+9779829229631',
    external: false,
  },
];

export const FOOTER_SOCIALS = [
  {
    id: 'github',
    href: 'https://github.com/nawalpatel12',
    label: 'GitHub profile',
    external: true,
  },
  {
    id: 'linkedin',
    href: 'https://www.linkedin.com/in/nawal-kishor-patel/',
    label: 'LinkedIn profile',
    external: true,
  },
  {
    id: 'email',
    href: 'mailto:nawalpatel212@gmail.com',
    label: 'Email Nawal Kishor Patel',
    external: false,
  },
];