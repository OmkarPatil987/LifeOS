
import { Habit, SkillCategory, Concept, Difficulty, ConceptResource } from './types';

export const DEFAULT_HABITS: Habit[] = [
  { id: 'h1', name: 'Gym', unit: 'boolean', target: 1 },
  { id: 'h2', name: 'Coding Hours', unit: 'hours', target: 2 },
  { id: 'h3', name: 'Backend Learning', unit: 'hours', target: 1 },
  { id: 'h4', name: 'Interview Prep', unit: 'session', target: 1 },
];

export const CATEGORIES = Object.values(SkillCategory);

export const APP_STORAGE_KEY = 'lifeos_lite_v1';

const createResources = (docs: string, video: string, practice: string, real: string, interview: string): ConceptResource[] => [
  { type: 'docs', label: 'Official Documentation', url: docs },
  { type: 'video', label: 'Video Tutorial', url: video },
  { type: 'practice', label: 'Interactive Practice', url: practice },
  { type: 'realworld', label: 'Real World Example', url: real },
  { type: 'interview', label: 'Interview Guide', url: interview },
];

export const CONCEPTS: Concept[] = [
  // FRONTEND MASTERY
  {
    id: 'f1',
    category: 'Frontend',
    name: 'HTML5 Semantic & SEO',
    description: 'Structure, accessibility (ARIA), and SEO fundamentals.',
    difficulty: Difficulty.BEGINNER,
    resources: createResources(
      'https://developer.mozilla.org/en-US/docs/Glossary/Semantics',
      'https://www.youtube.com/watch?v=kYJ_8p2R108',
      'https://www.w3schools.com/html/html5_semantic_elements.asp',
      'https://github.com/h5bp/html5-boilerplate',
      'https://github.com/yangshun/front-end-interview-handbook'
    )
  },
  {
    id: 'f2',
    category: 'Frontend',
    name: 'Event Loop & Concurrency',
    description: 'Deep dive into Microtasks, Macrotasks, and the Call Stack.',
    difficulty: Difficulty.ADVANCED,
    resources: createResources(
      'https://javascript.info/event-loop',
      'https://www.youtube.com/watch?v=8aGhZQkoFbQ',
      'https://pythontutor.com/javascript.html',
      'https://github.com/nodejs/node',
      'https://www.geeksforgeeks.org/javascript-event-loop/'
    )
  },
  {
    id: 'f3',
    category: 'Frontend',
    name: 'React Hooks Deep Dive',
    description: 'Mastering closures, stale props, and optimization hooks.',
    difficulty: Difficulty.INTERMEDIATE,
    resources: createResources(
      'https://react.dev/reference/react',
      'https://www.youtube.com/watch?v=TNhaISOUy6Q',
      'https://codesandbox.io/s/react-hooks-playground-71767',
      'https://github.com/facebook/react',
      'https://github.com/sudheerj/reactjs-interview-questions'
    )
  },
  {
    id: 'f4',
    category: 'Frontend',
    name: 'Next.js App Router',
    description: 'Server components, Streaming, and ISR patterns.',
    difficulty: Difficulty.ADVANCED,
    resources: createResources(
      'https://nextjs.org/docs',
      'https://www.youtube.com/watch?v=wm5gMKuwSYk',
      'https://github.com/vercel/next.js/tree/canary/examples/app-dir-boilerplate',
      'https://github.com/shadcn/taxonomy',
      'https://nextjs.org/learn'
    )
  },

  // BACKEND MASTERY
  {
    id: 'b1',
    category: 'Backend',
    name: 'RESTful API Architecture',
    description: 'Idempotency, status codes, and resource-based routing.',
    difficulty: Difficulty.BEGINNER,
    resources: createResources(
      'https://restfulapi.net/',
      'https://www.youtube.com/watch?v=-mN3VyJuCjM',
      'https://editor.swagger.io/',
      'https://github.com/microsoft/api-guidelines',
      'https://github.com/pkslow/backend-interview-question'
    )
  },
  {
    id: 'b2',
    category: 'Backend',
    name: 'Database Indexing & Optimization',
    description: 'B-Trees, Hash indexes, and Query Execution Plans.',
    difficulty: Difficulty.ADVANCED,
    resources: createResources(
      'https://use-the-index-luke.com/',
      'https://www.youtube.com/watch?v=HubezKbFL78',
      'https://sqlbolt.com/',
      'https://github.com/postgres/postgres',
      'https://www.interviewbit.com/dbms-interview-questions/'
    )
  },
  {
    id: 'b3',
    category: 'Backend',
    name: 'JWT & OAuth 2.0',
    description: 'Stateful vs Stateless auth, Refresh tokens, and Scopes.',
    difficulty: Difficulty.INTERMEDIATE,
    resources: createResources(
      'https://oauth.net/2/',
      'https://www.youtube.com/watch?v=SLc3cAfIJLU',
      'https://jwt.io/',
      'https://github.com/auth0/node-jsonwebtoken',
      'https://auth0.com/blog/refresh-tokens-what-are-they-and-when-to-use-them/'
    )
  },

  // SYSTEM DESIGN
  {
    id: 's1',
    category: 'System Design',
    name: 'Load Balancing Strategies',
    description: 'Consistent hashing, Round Robin, and health checks.',
    difficulty: Difficulty.INTERMEDIATE,
    resources: createResources(
      'https://github.com/donnemartin/system-design-primer',
      'https://www.youtube.com/watch?v=K0Ta65OqQkY',
      'https://www.nginx.com/resources/glossary/load-balancing/',
      'https://github.com/haproxy/haproxy',
      'https://github.com/checkcheckzz/system-design-interview'
    )
  },
  {
    id: 's2',
    category: 'System Design',
    name: 'Message Queues & Pub/Sub',
    description: 'Kafka vs RabbitMQ, exactly-once processing.',
    difficulty: Difficulty.ADVANCED,
    resources: createResources(
      'https://kafka.apache.org/documentation/',
      'https://www.youtube.com/watch?v=U36IOnOic_k',
      'https://tryrabbitmq.com/',
      'https://github.com/apache/kafka',
      'https://highscalability.com/'
    )
  },

  // DEVOPS
  {
    id: 'd1',
    category: 'DevOps',
    name: 'Docker Containerization',
    description: 'Layers, caching, multi-stage builds, and orchestration.',
    difficulty: Difficulty.INTERMEDIATE,
    resources: createResources(
      'https://docs.docker.com/',
      'https://www.youtube.com/watch?v=3c-iBn73dDE',
      'https://labs.play-with-docker.com/',
      'https://github.com/docker/awesome-compose',
      'https://github.com/bregman-arie/devops-exercises'
    )
  },

  // DSA
  {
    id: 'a1',
    category: 'DSA',
    name: 'Dynamic Programming',
    description: 'Optimal substructure, memoization vs tabulation.',
    difficulty: Difficulty.ADVANCED,
    resources: createResources(
      'https://leetcode.com/discuss/general-discussion/458695/dynamic-programming-patterns',
      'https://www.youtube.com/watch?v=oBt53YbR9Kk',
      'https://leetcode.com/tag/dynamic-programming/',
      'https://github.com/williamfiset/Algorithms',
      'https://www.geeksforgeeks.org/dynamic-programming/'
    )
  },
  {
    id: 'a2',
    category: 'DSA',
    name: 'Sliding Window Pattern',
    description: 'Fixed and variable window optimizations.',
    difficulty: Difficulty.INTERMEDIATE,
    resources: createResources(
      'https://leetcode.com/tag/sliding-window/',
      'https://www.youtube.com/watch?v=MK-NZ4hN7LU',
      'https://neetcode.io/practice',
      'https://github.com/labuladong/fucking-algorithm',
      'https://www.interviewbit.com/sliding-window-questions/'
    )
  }
];
