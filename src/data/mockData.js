// Mock Data for Career Guidance Platform

export const CAREER_PATHS = [
  {
    id: 1,
    title: "Software Engineering",
    category: "Technology",
    icon: "💻",
    color: "#00D4FF",
    description: "Build applications, systems, and software solutions that power the digital world.",
    avgSalary: "$120,000",
    growthRate: "25%",
    skills: ["Programming", "Problem Solving", "System Design", "Algorithms"],
    education: "Bachelor's in CS or related field",
    topCompanies: ["Google", "Microsoft", "Amazon", "Meta"],
    roadmap: ["Learn fundamentals", "Build projects", "Internships", "Full-time role"],
    demand: "Very High"
  },
  {
    id: 2,
    title: "Data Science",
    category: "Technology",
    icon: "📊",
    color: "#FF6B6B",
    description: "Extract insights from complex datasets to drive business decisions.",
    avgSalary: "$115,000",
    growthRate: "28%",
    skills: ["Python/R", "Statistics", "Machine Learning", "Data Visualization"],
    education: "Bachelor's in Math, CS, or Statistics",
    topCompanies: ["Netflix", "Airbnb", "Spotify", "LinkedIn"],
    roadmap: ["Statistics & Math", "Programming", "ML Basics", "Real Projects"],
    demand: "Very High"
  },
  {
    id: 3,
    title: "Medicine & Healthcare",
    category: "Healthcare",
    icon: "🏥",
    color: "#4ECDC4",
    description: "Diagnose, treat, and prevent illness to improve patient health outcomes.",
    avgSalary: "$208,000",
    growthRate: "13%",
    skills: ["Medical Knowledge", "Critical Thinking", "Communication", "Empathy"],
    education: "MD/DO + Residency",
    topCompanies: ["Mayo Clinic", "Johns Hopkins", "Cleveland Clinic"],
    roadmap: ["Pre-med", "MCAT", "Medical School", "Residency"],
    demand: "High"
  },
  {
    id: 4,
    title: "Law & Legal Services",
    category: "Legal",
    icon: "⚖️",
    color: "#A8E6CF",
    description: "Advocate for clients, interpret laws, and ensure justice in various legal domains.",
    avgSalary: "$130,000",
    growthRate: "10%",
    skills: ["Legal Research", "Writing", "Argumentation", "Negotiation"],
    education: "JD Degree + Bar Exam",
    topCompanies: ["Big Law Firms", "Government", "Corporations"],
    roadmap: ["Pre-law", "LSAT", "Law School", "Bar Exam"],
    demand: "Moderate"
  },
  {
    id: 5,
    title: "UX/UI Design",
    category: "Design",
    icon: "🎨",
    color: "#FFD93D",
    description: "Create intuitive, beautiful digital experiences that delight users.",
    avgSalary: "$95,000",
    growthRate: "22%",
    skills: ["Figma", "User Research", "Prototyping", "Visual Design"],
    education: "Bachelor's in Design or self-taught with portfolio",
    topCompanies: ["Apple", "Adobe", "Airbnb", "Figma"],
    roadmap: ["Design Principles", "Tools", "Portfolio", "User Testing"],
    demand: "High"
  },
  {
    id: 6,
    title: "Marketing & Communications",
    category: "Business",
    icon: "📢",
    color: "#FF8B94",
    description: "Build brands, engage audiences, and drive business growth through strategic communication.",
    avgSalary: "$75,000",
    growthRate: "18%",
    skills: ["Content Creation", "Analytics", "SEO/SEM", "Social Media"],
    education: "Bachelor's in Marketing, Communications",
    topCompanies: ["WPP", "Ogilvy", "HubSpot", "Salesforce"],
    roadmap: ["Marketing Basics", "Digital Tools", "Campaigns", "Analytics"],
    demand: "High"
  },
  {
    id: 7,
    title: "Finance & Investment",
    category: "Finance",
    icon: "💰",
    color: "#C3B1E1",
    description: "Manage financial assets, analyze markets, and help organizations achieve financial goals.",
    avgSalary: "$125,000",
    growthRate: "15%",
    skills: ["Financial Modeling", "Excel", "Analysis", "Risk Management"],
    education: "Bachelor's in Finance + CFA/MBA",
    topCompanies: ["Goldman Sachs", "JPMorgan", "BlackRock", "Vanguard"],
    roadmap: ["Finance Basics", "CFA Prep", "Internship", "Analyst Role"],
    demand: "High"
  },
  {
    id: 8,
    title: "Education & Teaching",
    category: "Education",
    icon: "🎓",
    color: "#98D8C8",
    description: "Shape the next generation through impactful teaching and educational leadership.",
    avgSalary: "$62,000",
    growthRate: "8%",
    skills: ["Curriculum Design", "Communication", "Patience", "Leadership"],
    education: "Bachelor's in Education + Teaching License",
    topCompanies: ["Public Schools", "Universities", "EdTech Companies"],
    roadmap: ["Education Degree", "Student Teaching", "Certification", "Teaching"],
    demand: "Moderate"
  }
];

export const COUNSELORS = [
  {
    id: 1,
    name: "Dr. Sarah Chen",
    avatar: "SC",
    specialty: "Technology Careers",
    experience: "12 years",
    rating: 4.9,
    reviews: 234,
    availability: "Mon, Wed, Fri",
    bio: "Former Google engineer turned career counselor. Helps students navigate tech career paths.",
    expertise: ["Software Engineering", "Data Science", "Product Management"],
    sessionPrice: "$80/hr",
    nextAvailable: "Tomorrow",
    color: "#00D4FF"
  },
  {
    id: 2,
    name: "Prof. Marcus Johnson",
    avatar: "MJ",
    specialty: "Business & Finance",
    experience: "18 years",
    rating: 4.8,
    reviews: 189,
    availability: "Tue, Thu",
    bio: "MBA from Wharton. Expert in guiding students toward business and finance careers.",
    expertise: ["Finance", "Consulting", "Entrepreneurship"],
    sessionPrice: "$90/hr",
    nextAvailable: "2 days",
    color: "#FFD93D"
  },
  {
    id: 3,
    name: "Dr. Priya Patel",
    avatar: "PP",
    specialty: "Healthcare & Medicine",
    experience: "15 years",
    rating: 4.9,
    reviews: 312,
    availability: "Mon, Tue, Thu",
    bio: "Medical doctor specializing in helping pre-med students prepare for their journey.",
    expertise: ["Medicine", "Healthcare", "Research"],
    sessionPrice: "$75/hr",
    nextAvailable: "Today",
    color: "#4ECDC4"
  },
  {
    id: 4,
    name: "Alex Rivera",
    avatar: "AR",
    specialty: "Creative & Design",
    experience: "10 years",
    rating: 4.7,
    reviews: 156,
    availability: "Wed, Fri, Sat",
    bio: "Award-winning designer with experience at top agencies and startups.",
    expertise: ["UX/UI Design", "Graphic Design", "Creative Direction"],
    sessionPrice: "$70/hr",
    nextAvailable: "3 days",
    color: "#FF8B94"
  },
  {
    id: 5,
    name: "Jennifer Walsh",
    avatar: "JW",
    specialty: "Law & Policy",
    experience: "20 years",
    rating: 4.8,
    reviews: 201,
    availability: "Tue, Wed, Fri",
    bio: "Former attorney now helping law school applicants and early-career lawyers.",
    expertise: ["Law", "Public Policy", "Legal Career"],
    sessionPrice: "$95/hr",
    nextAvailable: "Tomorrow",
    color: "#A8E6CF"
  },
  {
    id: 6,
    name: "Dr. James Kim",
    avatar: "JK",
    specialty: "STEM Education",
    experience: "14 years",
    rating: 4.6,
    reviews: 143,
    availability: "Mon, Thu, Sat",
    bio: "PhD in Engineering, specializes in STEM career counseling and scholarship guidance.",
    expertise: ["Engineering", "Research", "Academia"],
    sessionPrice: "$85/hr",
    nextAvailable: "Today",
    color: "#C3B1E1"
  }
];

export const RESOURCES = [
  {
    id: 1,
    title: "Resume Writing Masterclass",
    type: "Video Course",
    icon: "🎬",
    duration: "2.5 hours",
    level: "Beginner",
    category: "Job Search",
    description: "Learn to craft a resume that stands out and gets you interviews.",
    enrolled: 12430,
    rating: 4.8
  },
  {
    id: 2,
    title: "LinkedIn Profile Optimization",
    type: "Guide",
    icon: "📖",
    duration: "45 min read",
    level: "All Levels",
    category: "Personal Branding",
    description: "Transform your LinkedIn into a powerful career magnet.",
    enrolled: 8920,
    rating: 4.7
  },
  {
    id: 3,
    title: "Interview Prep: Tech Roles",
    type: "Practice Set",
    icon: "💡",
    duration: "Self-paced",
    level: "Intermediate",
    category: "Interview Prep",
    description: "200+ practice questions with expert explanations for tech interviews.",
    enrolled: 15670,
    rating: 4.9
  },
  {
    id: 4,
    title: "Networking for Introverts",
    type: "Workshop",
    icon: "🤝",
    duration: "1 hour",
    level: "Beginner",
    category: "Networking",
    description: "Build meaningful professional connections without the awkwardness.",
    enrolled: 6340,
    rating: 4.6
  },
  {
    id: 5,
    title: "Salary Negotiation Tactics",
    type: "Webinar",
    icon: "💬",
    duration: "1.5 hours",
    level: "All Levels",
    category: "Job Search",
    description: "Proven strategies to negotiate the salary you deserve.",
    enrolled: 9870,
    rating: 4.8
  },
  {
    id: 6,
    title: "Career Change Roadmap",
    type: "Guide",
    icon: "🗺️",
    duration: "1 hour read",
    level: "All Levels",
    category: "Career Planning",
    description: "Step-by-step plan for successfully switching career paths.",
    enrolled: 7230,
    rating: 4.7
  }
];

export const SKILLS_ASSESSMENT = [
  { skill: "Analytical Thinking", careers: ["Data Science", "Finance", "Law"] },
  { skill: "Creative Problem Solving", careers: ["UX/UI Design", "Engineering", "Marketing"] },
  { skill: "Communication", careers: ["Marketing", "Law", "Education"] },
  { skill: "Technical Aptitude", careers: ["Software Engineering", "Data Science", "Engineering"] },
  { skill: "Leadership", careers: ["Business Management", "Medicine", "Education"] },
  { skill: "Empathy & People Skills", careers: ["Healthcare", "Education", "HR"] }
];

export const ADMIN_STATS = {
  totalUsers: 15420,
  activeSessions: 342,
  counselorSessions: 1840,
  resourcesAccessed: 45230,
  newUsersThisMonth: 1230,
  satisfactionRate: 94,
  topCareerPath: "Software Engineering",
  avgSessionRating: 4.8
};

export const SESSIONS = [
  { id: 1, student: "Emma Wilson", counselor: "Dr. Sarah Chen", date: "2024-02-15", time: "10:00 AM", status: "completed", topic: "Tech Career Path" },
  { id: 2, student: "James Park", counselor: "Prof. Marcus Johnson", date: "2024-02-16", time: "2:00 PM", status: "upcoming", topic: "MBA vs. CFA" },
  { id: 3, student: "Sofia Martinez", counselor: "Dr. Priya Patel", date: "2024-02-17", time: "11:00 AM", status: "upcoming", topic: "Pre-med Guidance" },
  { id: 4, student: "Tyler Brown", counselor: "Alex Rivera", date: "2024-02-14", time: "3:00 PM", status: "completed", topic: "Design Portfolio" },
  { id: 5, student: "Aisha Johnson", counselor: "Jennifer Walsh", date: "2024-02-18", time: "1:00 PM", status: "pending", topic: "Law School Apps" }
];
