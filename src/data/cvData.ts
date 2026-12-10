import type { CVData } from '../types/cv'

export const cvData: CVData = {
  profile: {
    name: 'Agasto Boney',
    role: 'Technical Product Owner',
    headline: 'I turn customer needs into clear requirements, and requirements into products that ship.',
    summary:
      'Four years owning the feature and integrations lifecycle of an enterprise B2B SaaS hospitality platform used by hotel and F&B chains across the UAE, MENA and beyond. I translate customer and stakeholder needs into user stories with acceptance criteria, prioritise the backlog with data, and work hands-on with engineering in SQL and REST APIs.',
    location: 'Dubai, UAE',
    email: 'agastoboney2000@gmail.com',
    currentPosition: 'Product Consultant at Prologic First',
    photo: 'images/portrait.webp',
  },

  stats: [
    { value: '4+', label: 'Years owning product & integrations' },
    { value: '8+', label: 'Partner & government integrations' },
    { value: '70%', label: 'Lift in client requirement achievement' },
    { value: '100%', label: 'Project delivery success rate' },
  ],

  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/evergreenelectrician/', icon: 'linkedin' },
    { label: 'GitHub', href: 'https://github.com/evergreenelectrician', icon: 'github' },
    { label: 'YouTube', href: 'https://www.youtube.com/c/AgastoBoney', icon: 'youtube' },
    { label: 'Instagram', href: 'https://www.instagram.com/p/DCdnh6iyd43/', icon: 'instagram' },
    { label: 'WhatsApp', href: 'https://wa.me/971503439069', icon: 'whatsapp' },
  ],

  partners: [
    { name: 'Emaar', logo: 'logos/emaar.svg' },
    { name: 'Aldar', logo: 'logos/aldar.png' },
    { name: 'DCT Abu Dhabi', logo: 'logos/dct.png' },
    { name: 'Mauritius Revenue Authority', logo: 'logos/mra.png' },
    { name: 'Qlub', logo: 'logos/qlub.svg' },
    { name: 'UrbanPiper', logo: 'logos/urbanpiper.png' },
    { name: 'Deliverect', logo: 'logos/deliverect.svg' },
    { name: 'Abu Dhabi Airport', logo: 'logos/abudhabiairport.svg' },
  ],

  experience: [
    {
      company: 'Prologic First Software LLC',
      logo: 'logos/prologic.webp',
      companyDescription: 'Enterprise B2B SaaS & POS for hotel and F&B chains',
      role: 'Product Consultant',
      period: '2022 — Present',
      location: 'Dubai, UAE',
      bullets: [
        'Own the feature and integrations lifecycle of the POS platform for enterprise hotel and F&B chains, as product advisor and solution lead from discovery through delivery and post-release enhancement.',
        'Gather needs directly from clients and maintain the prioritised integrations backlog, breaking features into user stories with acceptance criteria and refining them with developers and QA.',
        'Capture technical debt, non-functional requirements (performance, reliability, security) and spikes in the backlog, balancing them against feature work within team capacity.',
        'Shape roadmap priorities by combining client feedback, support trends, integration constraints and usage data.',
        'Designed a flowchart-style visual menu manager that replaced 50+ configuration pages, shipped frontend-only on the existing backend so every client could adopt it — cutting menu-related support calls.',
        'Led partner and government integrations with Emaar, Aldar, DCT Abu Dhabi, the Mauritius Revenue Authority, Italian e-invoicing, QLUB, Deliverect and UrbanPiper, defining requirements and managing dependencies across partners and internal teams.',
        'Led Agile beta testing and rollout of a next-generation cloud POS across key enterprise accounts; present release demos and sign off delivered work against acceptance criteria before go-live.',
        'Defined success metrics and analysed usage data with SQL and Power BI to close adoption gaps, raising client requirement achievement by 70%.',
        'Traced slow Power BI refreshes to full data reloads rather than indexing, then rewrote the queries for incremental refresh — cutting refresh time from over an hour to under 5 minutes.',
        'Led high-pressure incident resolution, coordinating engineering, operations and sales to protect reliability and minimise disruption.',
        'Wrote implementation playbooks and onboarding material, mentored new hires and interns, and conducted technical interviews.',
      ],
      award: 'Out of the World Performance Recognition · 2022',
    },
    {
      company: 'IEEE Student Branch, Rajagiri SET',
      logo: 'logos/ieee.svg',
      companyDescription: 'One of the world’s largest IEEE student branches',
      role: 'Chair',
      period: '2021',
      location: 'Kochi, India',
      bullets: [
        'Led and grew a 600+ member student branch across technical, outreach and events programmes.',
        'Branch received the IEEE Exemplary Student Branch Award 2021.',
      ],
    },
  ],

  projects: [
    {
      title: 'Gruve',
      eyebrow: 'Founder & product owner · In beta',
      description:
        'A stage teleprompter for live musicians. Lyrics and chords scroll on every band member’s phone, beat-synced over local Wi-Fi with no internet needed on stage. I own it end to end: Jira backlog, user stories with acceptance criteria, sprint planning and technical debt.',
      tags: ['Product owner', 'Jira backlog', 'Sprint planning', 'Live teleprompter', 'Beat sync', 'Peer-to-peer Wi-Fi'],
      metric: { value: '0 → 1', label: 'Concept to shipped beta' },
      links: { live: 'https://gruve.live' },
      size: 'large',
      visual: 'teleprompter',
      tint: 'lilac',
      logo: 'logos/gruve.png',
      logoDark: 'logos/gruve-light.png',
    },
    {
      title: 'Visual Menu Manager',
      eyebrow: 'Touché by Prologic First',
      description:
        'A flowchart-style canvas giving multi-location clients one-screen visibility and configuration warnings. Shipped frontend-only so every client could adopt it, cutting menu-related support calls.',
      tags: ['UX', 'Customer adoption', 'Enterprise SaaS'],
      metric: { value: '50+ → 1', label: 'Config pages to one screen' },
      size: 'medium',
      visual: 'flow',
      tint: 'sky',
    },
    {
      title: 'Incremental Refresh',
      eyebrow: 'Prologic First',
      description:
        'Root-caused failing Power BI refreshes and rebuilt them as incremental loads with date parameters.',
      tags: ['Power BI', 'SQL', 'Performance'],
      metric: { value: '60m → 5m', label: 'Report refresh time' },
      size: 'medium',
      visual: 'refresh',
      tint: 'amber',
    },
    {
      title: 'Enterprise & Government Integrations',
      eyebrow: 'Prologic First',
      description:
        'Sales reporting, tenant reporting, payments, online ordering and government e-invoicing across the UAE, Mauritius and Italy. I defined the requirements and managed dependencies across partner and internal teams through to delivery over REST APIs.',
      tags: ['Emaar', 'Aldar', 'DCT Abu Dhabi', 'Mauritius Revenue Authority', 'Italian fiscalization', 'QLUB', 'Deliverect', 'UrbanPiper'],
      metric: { value: '5–10', label: 'Integrations shipped in parallel' },
      size: 'full',
      visual: 'partners',
      tint: 'mint',
    },
  ],

  sideProjects: [
    {
      title: 'AI-based ADAS',
      description: 'Led a 10-member team building Level 1 & 2 computer-vision driver assistance for Ashok Leyland trucks.',
      logo: 'logos/ashokleyland.svg',
    },
    {
      title: 'ML Flood Prediction',
      description: 'Predictive model for flood water origin and flow direction.',
      note: '2nd Runner-Up, state-level hackathon',
      logo: 'logos/asap.png',
    },
    {
      title: 'Quiz Buzzer System',
      description: '.NET and Arduino buzzer with team screen-casting, built within 24 hours of the brief.',
      note: '24-hour build',
      logo: 'logos/arduino.svg',
    },
    {
      title: 'Riff — Robotic Piano Player',
      description: 'A piano-playing robot built from LEGO NXT parts.',
      note: '2nd Place, BITS RAK National Tech-Fest 2017',
      logo: 'logos/lego.svg',
    },
  ],

  education: [
    {
      degree: 'MBA, Entrepreneurship & Leadership Management',
      institution: 'Amity University Online',
      period: '2024 — 2026',
      logo: 'logos/amity.svg',
    },
    {
      degree: 'B.Tech, Computer Science & Engineering',
      institution: 'Rajagiri School of Engineering & Technology (APJ Abdul Kalam Technological University)',
      period: '2018 — 2022',
      location: 'Kochi, India',
      logo: 'logos/rajagiri.png',
    },
    {
      degree: 'High School Diploma (CBSE, Grade 12)',
      institution: 'Darul Huda Islamic School',
      period: '2018',
      location: 'Al Ain, UAE',
      logo: 'logos/cbse.svg',
    },
  ],

  skills: [
    {
      category: 'Product Ownership',
      items: ['Requirements definition', 'Acceptance criteria', 'Backlog prioritisation', 'Feature lifecycle', 'Roadmap planning', 'Beta testing / UAT', 'Release rollout', 'Success metrics & KPIs', 'Voice of the customer'],
    },
    {
      category: 'Agile Delivery',
      items: ['Agile / Scrum', 'Jira', 'SDLC', 'Cross-functional teams', 'Risk & dependency management', 'Incident management'],
    },
    {
      category: 'Stakeholder Management',
      items: ['Enterprise client relationships', 'Requirements workshops', 'Technical & non-technical communication', 'Customer empathy'],
    },
    {
      category: 'Technical',
      items: ['SQL (MSSQL, stored procedures)', 'Snowflake', 'REST APIs', 'JSON', 'Python', '.NET', 'Flutter', 'AWS', 'Azure', 'GCP'],
    },
    {
      category: 'Data & Design',
      items: ['Power BI', 'Tableau', 'Figma', 'Adobe XD', 'Sketch'],
    },
    {
      category: 'AI Tools',
      items: ['Claude', 'OpenClaw', 'Replit', 'Lovable', 'Firebase', 'Azure ML'],
    },
  ],

  languages: [
    { name: 'English', level: 'Fluent' },
    { name: 'Malayalam', level: 'Fluent' },
    { name: 'Hindi', level: 'Proficient' },
    { name: 'Arabic', level: 'Basic' },
  ],

  interests: ['Digital products & CX', 'Agile & Scrum practice', 'FinTech', 'Machine learning (CV & LLMs)', 'Entrepreneurship'],

  afterHours: {
    title: 'Off the clock, on stage.',
    description: 'Evenings and weekends belong to music: playing, mixing and recording with the music community across the UAE.',
    role: 'Session musician & audio engineer',
    summary:
      'A gigging session player and live sound engineer for churches, worship teams and bands across the UAE. On keys or guitar one night, behind the console the next.',
    instruments: [
      { name: 'Keys', icon: 'keys' },
      { name: 'Piano', icon: 'piano' },
      { name: 'Bass', icon: 'guitar' },
      { name: 'Electric guitar', icon: 'guitar' },
      { name: 'Acoustic guitar', icon: 'guitar' },
    ],
    genres: ['Rock', 'Hard rock', 'Progressive', 'Ballad', 'Bollywood', 'Classical', 'Worship'],
    bands: [
      { name: 'RAAG', note: 'Band member', logo: 'logos/bands/raag.webp', logoDark: 'logos/bands/raag-light.webp' },
      {
        name: 'InsideOut (JY Band)',
        note: 'JY Band · Band member',
        logo: 'logos/bands/insideout.png',
        logoDark: 'logos/bands/insideout-light.png',
      },
    ],
    gear: [
      {
        category: 'Guitar tone & modelling',
        items: [
          { name: 'Neural DSP', logo: 'logos/music/neuraldsp.svg' },
          { name: 'Line 6', logo: 'logos/music/line6.svg' },
          { name: 'Fractal Audio', logo: 'logos/music/fractal.png' },
          { name: 'Blackstar', logo: 'logos/music/blackstar.svg' },
          { name: 'Kemper', logo: 'logos/music/kemper.svg' },
        ],
      },
      {
        category: 'Live sound & recording',
        items: [
          { name: 'Midas', logo: 'logos/music/midas.png' },
          { name: 'Allen & Heath', logo: 'logos/music/allenheath.svg' },
          { name: 'Shure', logo: 'logos/music/shure.svg' },
          { name: 'Sennheiser', logo: 'logos/music/sennheiser.svg' },
          { name: 'PreSonus', logo: 'logos/music/presonus.svg' },
          { name: 'Audient', logo: 'logos/music/audient.svg' },
          { name: 'Focusrite', logo: 'logos/music/focusrite.svg' },
        ],
      },
      {
        category: 'DAWs',
        items: [
          { name: 'Studio One 6', logo: 'logos/music/presonus.svg' },
          { name: 'Cubase Pro 11', logo: 'logos/music/cubase.svg' },
        ],
      },
    ],
    backdrop: { src: 'images/music/backdrop.webp', alt: 'Agasto playing bass on stage' },
    stageProject: {
      name: 'Gruve',
      description: 'The stage teleprompter I built: lyrics, chords and a shared click on every musician’s phone.',
      href: 'https://gruve.live',
      logo: 'logos/gruve.png',
      logoDark: 'logos/gruve-light.png',
    },
    photos: [],
  },

  brandLogos: {
    'SQL (MSSQL, stored procedures)': 'logos/sqlserver.svg',
    JSON: 'logos/json.svg',
    Snowflake: 'logos/snowflake.svg',
    Python: 'logos/python.svg',
    '.NET': 'logos/dotnet.svg',
    Flutter: 'logos/flutter.svg',
    AWS: 'logos/aws.svg',
    Azure: 'logos/azure.svg',
    GCP: 'logos/googlecloud.svg',
    Firebase: 'logos/firebase.svg',
    'Power BI': 'logos/powerbi.svg',
    Tableau: 'logos/tableau-mark.png',
    Claude: 'logos/claude.svg',
    Replit: 'logos/replit.svg',
    OpenClaw: 'logos/openclaw.webp',
    Lovable: 'logos/lovable.webp',
    'Azure ML': 'logos/azure.svg',
    Jira: 'logos/jira.svg',
    Figma: 'logos/figma.svg',
    Sketch: 'logos/sketch.svg',
    'Adobe XD': 'logos/adobexd.svg',
  },

  skillIcons: {
    'REST APIs': 'api',
    'Requirements definition': 'file',
    'Acceptance criteria': 'checklist',
    'Backlog prioritisation': 'list',
    'Feature lifecycle': 'cycle',
    'Roadmap planning': 'map',
    'Beta testing / UAT': 'flask',
    'Release rollout': 'rocket',
    'Success metrics & KPIs': 'trend',
    'Voice of the customer': 'messages',
    'Agile / Scrum': 'repeat',
    SDLC: 'workflow',
    'Cross-functional teams': 'users',
    'Risk & dependency management': 'network',
    'Incident management': 'lifebuoy',
    'Enterprise client relationships': 'briefcase',
    'Requirements workshops': 'presentation',
    'Technical & non-technical communication': 'chat',
    'Customer empathy': 'heart',
    'Digital products & CX': 'smartphone',
    'Agile & Scrum practice': 'repeat',
    FinTech: 'wallet',
    'Machine learning (CV & LLMs)': 'vision',
    Entrepreneurship: 'lightbulb',
  },

}
