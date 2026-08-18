// proficiency: 'Primary' | 'Strong' | 'Working Knowledge' | 'Familiar'
export const skillCategories = [
  {
    category: 'Backend',
    skills: [
      { name: 'Java', proficiency: 'Primary', details: ['Core Java', 'OOP', 'Collections', 'Streams', 'Multithreading', 'Exception Handling', 'JVM fundamentals'] },
      { name: 'Spring Boot', proficiency: 'Primary', details: ['REST APIs', 'Dependency Injection', 'Spring Security', 'JWT', 'JPA', 'Validation', 'Exception Handling'] },
      { name: 'Spring Security', proficiency: 'Strong', details: ['Filter chains', 'JWT auth', 'Method-level authorization', 'CORS/CSRF configuration'] },
      { name: 'Spring Data JPA', proficiency: 'Strong', details: ['Repository abstraction', 'Query methods', 'Pagination & sorting', 'Auditing'] },
      { name: 'Hibernate', proficiency: 'Strong', details: ['Entity mapping', 'Lazy vs eager loading', 'N+1 problem', 'Caching strategies'] },
      { name: 'REST API Design', proficiency: 'Primary', details: ['Resource modeling', 'Status codes', 'Versioning', 'Pagination', 'HATEOAS basics'] },
      { name: 'JWT', proficiency: 'Strong', details: ['Access/refresh token strategy', 'Token rotation', 'BCrypt hashing'] },
      { name: 'Maven', proficiency: 'Strong', details: ['Dependency management', 'Build lifecycle', 'Multi-module projects'] },
    ],
  },
  {
    category: 'Database',
    skills: [
      { name: 'MySQL', proficiency: 'Strong', details: ['Schema design', 'Indexing', 'Joins', 'Transactions'] },
      { name: 'PostgreSQL', proficiency: 'Strong', details: ['Relational modeling', 'Constraints', 'Query optimization'] },
      { name: 'Redis', proficiency: 'Working Knowledge', details: ['Caching layers', 'Session storage', 'Rate limiting'] },
    ],
  },
  {
    category: 'Frontend',
    skills: [
      { name: 'React', proficiency: 'Strong', details: ['Hooks', 'Component architecture', 'React Router', 'State management'] },
      { name: 'JavaScript', proficiency: 'Strong', details: ['ES6+', 'Async/await', 'Fetch/Axios', 'DOM APIs'] },
      { name: 'HTML', proficiency: 'Strong', details: ['Semantic markup', 'Accessibility basics'] },
      { name: 'CSS', proficiency: 'Strong', details: ['Flexbox/Grid', 'Responsive design', 'Tailwind CSS'] },
    ],
  },
  {
    category: 'Tools',
    skills: [
      { name: 'Git', proficiency: 'Strong', details: ['Branching strategies', 'Merge vs rebase', 'Conflict resolution'] },
      { name: 'GitHub', proficiency: 'Strong', details: ['Pull requests', 'Actions basics', 'Issue tracking'] },
      { name: 'Postman', proficiency: 'Strong', details: ['API testing', 'Collections', 'Environment variables'] },
      { name: 'Swagger / OpenAPI', proficiency: 'Working Knowledge', details: ['API documentation', 'Schema generation'] },
      { name: 'Docker', proficiency: 'Working Knowledge', details: ['Containerizing services', 'Docker Compose basics'] },
    ],
  },
  {
    category: 'Cloud / Deployment',
    skills: [
      { name: 'Render', proficiency: 'Working Knowledge', details: ['Backend deployment', 'Environment configuration'] },
      { name: 'Railway', proficiency: 'Working Knowledge', details: ['Database + service hosting'] },
      { name: 'Vercel', proficiency: 'Strong', details: ['Frontend deployment', 'SPA routing configuration'] },
      { name: 'Cloudinary', proficiency: 'Familiar', details: ['Media storage', 'Image transformation'] },
    ],
  },
];
