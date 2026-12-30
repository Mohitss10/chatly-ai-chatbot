export const MODELS = [
  {
    id: 'Gemini',
    label: 'Gemini',
    description: 'Balanced everyday reasoning',
  },
  {
    id: 'Gemini Pro',
    label: 'Gemini Pro',
    description: 'Deep coding & analysis',
  },
  {
    id: 'Gemini Flash',
    label: 'Gemini Flash',
    description: 'Fast lightweight replies',
  },
];

export const SUGGESTION_CARDS = [
  {
    id: 'explain',
    icon: 'lightbulb',
    title: 'Explain something',
    description: 'Understand complex topics in simple words.',
    prompt: 'Explain how asynchronous JavaScript works in simple terms.',
  },
  {
    id: 'write',
    icon: 'edit_note',
    title: 'Write something',
    description: 'Create emails, articles and creative content.',
    prompt: 'Draft a concise project update email for our engineering team.',
  },
  {
    id: 'code',
    icon: 'code',
    title: 'Help with coding',
    description: 'Debug code and build software projects.',
    prompt: 'Help me debug a React useEffect infinite loop.',
  },
  {
    id: 'brainstorm',
    icon: 'auto_awesome',
    title: 'Brainstorm ideas',
    description: 'Explore ideas and solve problems.',
    prompt: 'Brainstorm five minimal portfolio website concepts.',
  },
];

export const INITIAL_CONVERSATIONS = [
  {
    id: 'conv-react-hooks',
    title: 'Understanding React Hooks',
    messages: [
      {
        id: 'm-1',
        role: 'user',
        content:
          'How does useEffect cleanup work in React 18, and when should I use an AbortController for fetch requests?',
        timestamp: '2:14 PM',
      },
      {
        id: 'm-2',
        role: 'assistant',
        timestamp: '2:14 PM',
        content:
          'In React, the function you return from `useEffect` runs before the component unmounts and before the effect re-runs on a dependency change.',
        heading: 'Why cleanup matters in React 18',
        bullets: [
          {
            label: 'Prevents race conditions:',
            text: 'If a user navigates quickly or dependencies change, an older response will not overwrite newer state.',
          },
          {
            label: 'Strict Mode resilience:',
            text: 'React 18 mounts, unmounts, and remounts effects in development to surface missing cleanups immediately.',
          },
        ],
        codeBlock: {
          language: 'jsx',
          code: `// Cancel stale requests when dependencies change
useEffect(() => {
  const controller = new AbortController();

  async function loadUser() {
    const res = await fetch(\`/api/users/\${userId}\`, {
      signal: controller.signal,
    });
    const data = await res.json();
    setUser(data);
  }

  loadUser();
  return () => controller.abort();
}, [userId]);`,
        },
      },
    ],
  },
  {
    id: 'conv-rest-api',
    title: 'Build a REST API',
    messages: [],
  },
  {
    id: 'conv-js-interview',
    title: 'JavaScript Interview Preparation',
    messages: [],
  },
  {
    id: 'conv-ml',
    title: 'Explain Machine Learning',
    messages: [],
  },
  {
    id: 'conv-portfolio',
    title: 'Portfolio Website Ideas',
    messages: [],
  },
  {
    id: 'conv-db',
    title: 'Database Design Basics',
    messages: [],
  },
];

