// Content Configuration for Justin Park's Portfolio
// Edit this file to update all content. Images should go in the /public/images folder.

export const content = {
  // Header
  header: {
    name: 'Justin Park',
    title: 'Software Engineer → Product & Leadership',
  },

  // Hero Section
  hero: {
    leagueUsername: 'hooti #owl',
    leagueRank: 'Masters 240 LP',
    rankImage: '/images/league-rank.png',

    stats: [
      { value: '13', label: 'Seasons Played' },
      { value: '240', label: 'Current LP' },
      { value: 'Masters', label: 'Peak Rank' },
    ],

    otherRanks: [
      { game: 'Teamfight Tactics', rank: 'Masters' },
      { game: 'Valorant', rank: 'Ascendant 1' },
    ],
  },

  // About Section
  about: {
    title: 'ABOUT',

    narrative: [
      `My interest in technology started long before pursuing Computer Science professionally. From creating games in Scratch as a kid to studying software engineering in college, I've always been fascinated by how systems, technology, and user experiences come together to solve meaningful problems.`,

      `Through collaborative projects and leadership opportunities, I discovered that I naturally gravitate toward organization, communication, workflow optimization, and helping teams work effectively together. While I enjoy software engineering itself, I'm especially interested in the intersection of technical development, product thinking, and user-focused design.`,

      `Outside of technology, competitive gaming and Riot Games have played a major role in shaping my mindset around self-improvement, teamwork, discipline, and strategy. Those experiences continue to influence how I approach collaboration, leadership, and building interactive experiences today.`,
    ],

    journey: [
      {
        phase: 'Childhood → Early Passion',
        description:
          'Started with Scratch in elementary school, creating games and exploring how technology works.',
      },

      {
        phase: 'Nursing → Computer Science',
        description:
          'Switched from nursing major to Computer Science, driven by deeper passion for computers and building software.',
      },

      {
        phase: 'SWE → Leadership',
        description:
          'Through multiple teams and projects, discovered natural inclination toward leadership, facilitation, and keeping teams organized.',
      },

      {
        phase: 'SWE → Product Thinking',
        description:
          'Developing interests in product strategy, user experience, systems design, and AI integration.',
      },
    ],

    riotConnection: [
      `Riot Games is not just a company I admire—it's my childhood, outlet, and opportunity to grow professionally, technically, socially, and personally.`,

      `I've been playing League of Legends since Season 3, and the competitive systems, live-service philosophy, UI/UX, and esports culture have deeply influenced my thinking about systems design and user engagement.`,

      `I'm passionate about solving player experiences, optimizing workflows, and integrating AI into gaming tools and creator platforms.`,

      `My YouTube montages and edits for League of Legends reflect my interest in storytelling, visual presentation, and understanding what resonates with gaming audiences.`,
    ],

    achievements: [
      {
        title: 'Masters Rank (League of Legends)',
        description:
          'Achieved Masters tier, representing top 0.02% of players.',
      },

      {
        title: 'Sacramento State LoL Club & Team',
        description:
          'Participated in university League of Legends club and competitive teams.',
      },

      {
        title: 'Team Leadership & Coaching',
        description:
          'Led and coached multiple competitive gaming teams, focusing on strategy and team cohesion.',
      },

      {
        title: 'Content Creation',
        description:
          'Created and produced League of Legends montages and gameplay edits for personal and creator audiences.',
      },
    ],
  },

  // Projects Section
  projects: [
    {
      name: 'OTTER',
      tagline: 'Transcript Workflow Platform',

      summary:
        'Led an 8-person team in developing OTTER, a local-first transcript editing and playback application.',

      image: '/images/otter-screenshot.png',

      problem:
        'Creators and media professionals faced inefficiencies in transcript editing, synchronization with video playback, and managing editing workflows.',

      insight:
        'By prioritizing local-first architecture and intuitive sync between transcripts and playback, we could improve creator privacy while reducing workflow friction.',

      solution:
        'Built OTTER with real-time transcript editing, synchronized video playback, GitHub Actions automation, and collaborative features for team workflows.',

      impact: [
        'Led team of 8 engineers through complete product lifecycle',
        'Implemented GitHub Actions for automated testing and deployment',
        'Reduced editing time by enabling simultaneous transcript-playback synchronization',
        'Designed and presented product demos and cross-team communication',
      ],

      tech: [
        'React',
        'TypeScript',
        'Node.js',
        'PostgreSQL',
        'GitHub Actions',
        'Framer Motion',
      ],

      lessonsLearned: [
        'Leadership requires balancing technical decisions with team organization and accountability',
        'User research and creator feedback are crucial for product design',
        'Local-first architecture can significantly improve privacy and user experience',
        'Clear communication and documentation enable teams to move faster',
      ],

      links: [
        {
          label: 'GitHub Repository',
          url: 'https://github.com',
        },

        {
          label: 'Live Demo',
          url: 'https://otter-demo.com',
        },
      ],
    },

    {
      name: 'YouTube Insights AI Tool',
      tagline: 'AI-Powered Content Analytics',

      summary:
        'Developed an AI-assisted tool for analyzing YouTube video performance and generating content insights.',

      image: '/images/youtube-insights.png',

      problem:
        'Content creators need quick, actionable insights about video performance, but YouTube Analytics requires manual analysis.',

      insight:
        'AI can process YouTube data to generate meaningful insights about audience engagement, trending topics, and content optimization opportunities.',

      solution:
        'Built tool that integrates with YouTube API and uses Claude AI to generate natural language insights and recommendations.',

      impact: [
        'Automated video performance analysis for creators',
        'Generated actionable content recommendations',
        'Reduced time spent analyzing data from hours to minutes',
      ],

      tech: ['Python', 'YouTube API', 'Claude API', 'React', 'FastAPI'],

      lessonsLearned: [
        'AI should augment human decision-making, not replace it',
        'Creator workflows require seamless tool integration',
      ],

      links: [
        {
          label: 'GitHub',
          url: 'https://github.com',
        },
      ],
    },

    {
      name: 'Betting App',
      tagline: 'Sports Prediction Platform',

      summary:
        'Built a mobile-friendly application for sports betting and prediction with real-time odds integration.',

      image: '/images/betting-app.png',

      problem:
        'Sports bettors want real-time odds, easy prediction placement, and seamless transaction flow.',

      insight:
        'A streamlined UI combined with real-time data can significantly improve user engagement and betting velocity.',

      solution:
        'Created intuitive interface with real-time odds updates, one-click betting, and live match tracking.',

      impact: [
        'Improved user retention through better UX',
        'Integrated real-time sports data feeds',
        'Reduced betting placement friction',
      ],

      tech: ['React', 'WebSockets', 'Node.js', 'PostgreSQL'],

      lessonsLearned: [
        'Real-time systems require careful state management',
        'Financial applications demand rigorous testing and security',
      ],

      // FIXED: Added missing links array
      links: [
        {
          label: 'GitHub',
          url: 'https://github.com',
        },
      ],
    },
  ],

  // Product Thinking Section
  productThinking: {
    articles: [
      {
        title: 'Why Competitive Systems Drive Long-Term Engagement',
        content:
          "Riot Games has mastered the art of designing competitive systems that keep players invested for years. The ranked system, seasonal resets, and ladder progression create meaningful goals and measurable progress. This taps into fundamental human psychology—we want to compete, improve, and be recognized for our achievements. Similar principles apply to product design beyond gaming.",
        tags: [
          'competitive-design',
          'engagement',
          'systems-thinking',
          'product-strategy',
        ],
      },
      {
        title: "Lessons from Riot Games' Ecosystem Design",
        content:
          "What makes Riot Games special is not just one game, but an interconnected ecosystem: League of Legends, Valorant, TFT, Teamfight Tactics, and emerging titles. Each game maintains its own identity while sharing Riot's values around competitive integrity, player experience, and community. This teaches us about platform thinking, cross-product strategy, and maintaining consistency at scale.",
        tags: [
          'ecosystem-design',
          'platform-strategy',
          'consistency',
          'player-experience',
        ],
      },
      {
        title: 'How AI Can Improve Creator Workflows',
        content:
          "AI has immense potential in content creation—from automated transcription and editing suggestions to analytics and trend detection. The key is designing AI as a collaborative tool that augments creator skills rather than replacing them. Creators need AI that understands their workflow, learns their preferences, and saves time on repetitive tasks.",
        tags: ['ai-integration', 'creator-tools', 'workflow-optimization', 'ux'],
      },
      {
        title: "UX Lessons from Gaming Interfaces",
        content:
          "Game clients are masterclasses in UX design. They handle complex information, real-time updates, and critical user actions with clarity and elegance. From League of Legends' clean ranked interface to Valorant's dynamic agent selection, these interfaces teach us about hierarchy, feedback loops, state management, and making critical interactions feel satisfying.",
        tags: ['ui-ux', 'design-systems', 'interaction-design', 'best-practices'],
      },
      {
        title: 'Team Coordination in Technical Projects',
        content:
          'Leading OTTER taught me that technical excellence means nothing without team coordination. Clear communication, accountability, documentation, and shared ownership are what move products forward. The best technical teams are those with strong processes, transparent decision-making, and a shared vision.',
        tags: [
          'team-leadership',
          'coordination',
          'product-management',
          'communication',
        ],
      },
    ],
  },

  // Traits & Specializations
  traits: [
    {
      name: 'Systems Thinking',
      description:
        'I approach problems by understanding how components interact, identifying leverage points, and designing solutions that scale. From game systems to product architecture, I think in terms of flows, feedback loops, and emergent behavior.',
      tags: ['Architecture', 'Design', 'Strategy'],
    },
    {
      name: 'Leadership & Collaboration',
      description:
        'Natural inclination toward organizing teams, facilitating communication, and ensuring accountability. I thrive in cross-functional environments and help others work together smoothly.',
      tags: ['Team Building', 'Communication', 'Organization'],
    },
    {
      name: 'User Experience Design',
      description:
        'Passionate about understanding user needs, optimizing workflows, and creating interfaces that feel intuitive and delightful. I design with both usability and aesthetic principles in mind.',
      tags: ['Product Design', 'User Research', 'UI/UX'],
    },
    {
      name: 'Competitive Mindset',
      description:
        'Driven by self-improvement, discipline, and striving for mastery. I apply competitive gaming principles—strategy, adaptation, learning from failure—to technical and product challenges.',
      tags: ['Self-Improvement', 'Strategy', 'Resilience'],
    },
    {
      name: 'AI & Workflow Integration',
      description:
        'Exploring how AI can enhance human capabilities in creator workflows, product design, and technical development. I focus on AI as a collaborative tool.',
      tags: ['AI/ML', 'Automation', 'Innovation'],
    },
    {
      name: 'Technical Depth',
      description:
        'Strong software engineering fundamentals with hands-on experience in full-stack development, architecture design, and automation. I code with the same discipline as competitive gaming.',
      tags: ['Full-Stack', 'Architecture', 'Clean Code'],
    },
  ],

  // Contact Section
  contact: {
    message:
      "I'm passionate about building products that matter, leading teams, and solving player and creator experiences. Let's connect and explore opportunities to collaborate.",

    links: [
      {
        label: 'Email',
        url: 'mailto:duycao124@gmail.com',
        external: true,
      },

      {
        label: 'LinkedIn',
        url: 'https://linkedin.com/in/justin-park',
        external: true,
      },

      {
        label: 'GitHub',
        url: 'https://github.com/justinpark',
        external: true,
      },
    ],

    socials: [
      {
        name: 'YouTube',
        handle: '@hooti__',
        url: 'https://www.youtube.com/@hooti__',
      },

      {
        name: 'TikTok',
        handle: '@hooti__',
        url: 'https://www.tiktok.com/@hooti__',
      },

      {
        name: 'Discord',
        handle: 'hooti#owl',
        url: 'https://discord.com',
      },

      {
        name: 'League',
        handle: 'hooti #owl',

        // FIXED: Properly encoded #
        url: 'https://yearin.lol/profile/hooti%20%23owl',
      },
    ],

    resumeUrl: '/resume.pdf',
  },
};