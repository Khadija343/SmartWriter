export const mockNotes = [
  {
    id: 1,
    title: 'Meeting Notes - Product Roadmap Q2',
    content: 'Discussed key features for the upcoming release. Priority items include AI integration, performance improvements, and new dashboard analytics. Team agreed on a 6-week sprint cycle.',
    tags: ['Work', 'Meeting'],
    folder: 'Work',
    favorite: true,
    createdAt: '2026-05-20T10:30:00Z',
    updatedAt: '2026-05-20T11:00:00Z',
    color: 'blue',
  },
  {
    id: 2,
    title: 'React Design Patterns',
    content: 'Key patterns: Compound components, Render props, Custom hooks, Context API. Best practices for state management and component composition.',
    tags: ['Learning', 'React'],
    folder: 'Learning',
    favorite: false,
    createdAt: '2026-05-19T14:00:00Z',
    updatedAt: '2026-05-19T16:30:00Z',
    color: 'cyan',
  },
  {
    id: 3,
    title: 'Book Summary: Deep Work',
    content: 'Cal Newport argues that deep work — cognitively demanding tasks performed in distraction-free environments — is the key to producing at an elite level. Schedule deep work blocks.',
    tags: ['Reading', 'Productivity'],
    folder: 'Personal',
    favorite: true,
    createdAt: '2026-05-18T09:00:00Z',
    updatedAt: '2026-05-18T09:45:00Z',
    color: 'emerald',
  },
  {
    id: 4,
    title: 'Startup Ideas Brainstorm',
    content: 'AI-powered note-taking app, Developer productivity tools, Remote team collaboration platform, Automated expense tracking for freelancers.',
    tags: ['Ideas', 'Business'],
    folder: 'Personal',
    favorite: false,
    createdAt: '2026-05-17T20:00:00Z',
    updatedAt: '2026-05-17T21:00:00Z',
    color: 'amber',
  },
  {
    id: 5,
    title: 'Weekly Goals & Habits',
    content: 'Exercise 4x/week, Read 30 min daily, Write 500 words/day, Meditate 10 min morning, Review finances on Sunday.',
    tags: ['Personal', 'Habits'],
    folder: 'Personal',
    favorite: false,
    createdAt: '2026-05-16T07:00:00Z',
    updatedAt: '2026-05-16T07:15:00Z',
    color: 'rose',
  },
  {
    id: 6,
    title: 'API Design Best Practices',
    content: 'RESTful conventions, proper HTTP status codes, versioning strategies, authentication patterns, rate limiting, and comprehensive documentation.',
    tags: ['Work', 'Development'],
    folder: 'Work',
    favorite: false,
    createdAt: '2026-05-15T13:00:00Z',
    updatedAt: '2026-05-15T14:00:00Z',
    color: 'violet',
  },
];

export const mockStats = {
  totalNotes: 48,
  summariesGenerated: 23,
  aiChatsUsed: 156,
  recentActivity: 12,
};

export const mockRecentActivity = [
  { id: 1, type: 'note', action: 'Created note', title: 'Meeting Notes - Product Roadmap Q2', time: '2 hours ago' },
  { id: 2, type: 'summary', action: 'Generated summary', title: 'React Design Patterns', time: '4 hours ago' },
  { id: 3, type: 'chat', action: 'AI chat session', title: 'Explained Deep Work concepts', time: '6 hours ago' },
  { id: 4, type: 'note', action: 'Edited note', title: 'Startup Ideas Brainstorm', time: '1 day ago' },
  { id: 5, type: 'summary', action: 'Generated summary', title: 'API Design Best Practices', time: '2 days ago' },
];

export const mockChatMessages = [
  {
    id: 1,
    role: 'assistant',
    content: 'Hello! I\'m your AI writing assistant. How can I help you with your notes today? You can ask me to explain concepts, generate summaries, create flashcards, or help you organize your thoughts.',
    timestamp: '10:00 AM',
  },
  {
    id: 2,
    role: 'user',
    content: 'Can you summarize the key points from my React Design Patterns note?',
    timestamp: '10:01 AM',
  },
  {
    id: 3,
    role: 'assistant',
    content: 'Based on your React Design Patterns note, here are the key takeaways:\n\n**1. Compound Components** — Split complex components into smaller, related pieces that work together.\n\n**2. Render Props** — Share code between components using a prop whose value is a function.\n\n**3. Custom Hooks** — Extract and reuse stateful logic across multiple components.\n\n**4. Context API** — Avoid prop drilling by providing global state to component trees.\n\nWould you like me to expand on any of these patterns?',
    timestamp: '10:01 AM',
  },
];

export const suggestedPrompts = [
  'Explain this note in simple terms',
  'Quiz me on this topic',
  'Simplify these concepts',
  'Generate flashcards',
  'Create a study plan',
  'Find connections between notes',
];

export const mockFolders = ['All Notes', 'Work', 'Personal', 'Learning', 'Archive'];

export const mockTags = ['Work', 'Meeting', 'React', 'Learning', 'Personal', 'Ideas', 'Reading', 'Development', 'Productivity', 'Habits', 'Business'];

export const testimonials = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Product Manager at Vercel',
    avatar: 'SC',
    avatarColor: 'from-cyan-500 to-blue-600',
    content: 'SmartWriter has completely transformed how I take and organize notes. The AI summarization saves me hours every week.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Marcus Rodriguez',
    role: 'Senior Engineer at Stripe',
    avatar: 'MR',
    avatarColor: 'from-emerald-500 to-teal-600',
    content: 'The AI chat assistant is incredibly helpful. It\'s like having a knowledgeable colleague available 24/7 to help me understand complex topics.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Emma Thompson',
    role: 'Researcher at MIT',
    avatar: 'ET',
    avatarColor: 'from-rose-500 to-pink-600',
    content: 'Finally, a note-taking app that actually helps me think. The ability to ask AI questions about my notes is a game-changer for research.',
    rating: 5,
  },
];

export const pricingPlans = [
  {
    name: 'Starter',
    price: 0,
    period: 'forever',
    description: 'Perfect for getting started',
    features: ['50 notes', '10 AI summaries/month', '5 AI chats/month', 'Basic organization', 'Export to PDF'],
    cta: 'Get Started Free',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: 12,
    period: 'month',
    description: 'For power users and professionals',
    features: ['Unlimited notes', '200 AI summaries/month', '500 AI chats/month', 'Advanced organization', 'Priority support', 'Custom folders & tags', 'Collaboration features'],
    cta: 'Start Free Trial',
    highlighted: true,
  },
  {
    name: 'Team',
    price: 39,
    period: 'month',
    description: 'For teams and organizations',
    features: ['Everything in Pro', 'Unlimited team members', 'Shared workspaces', 'Admin controls', 'SSO integration', 'API access', 'Dedicated support'],
    cta: 'Contact Sales',
    highlighted: false,
  },
];

export const featuresList = [
  {
    icon: 'brain',
    title: 'AI-Powered Summarization',
    description: 'Instantly condense long notes into clear, concise summaries with our advanced AI engine.',
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    icon: 'message-circle',
    title: 'Smart Chat Assistant',
    description: 'Ask questions about your notes and get intelligent, context-aware answers instantly.',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    icon: 'folder-tree',
    title: 'Intelligent Organization',
    description: 'Automatically organize your notes with smart folders, tags, and categories.',
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    icon: 'search',
    title: 'Semantic Search',
    description: 'Find any note instantly with AI-powered semantic search that understands context.',
    gradient: 'from-rose-500 to-pink-600',
  },
  {
    icon: 'zap',
    title: 'Instant Rewrite',
    description: 'Transform your notes — simplify, expand, or convert to bullet points in one click.',
    gradient: 'from-violet-500 to-purple-600',
  },
  {
    icon: 'shield',
    title: 'End-to-End Encrypted',
    description: 'Your notes are fully encrypted. Privacy and security are our top priorities.',
    gradient: 'from-slate-500 to-gray-600',
  },
];
