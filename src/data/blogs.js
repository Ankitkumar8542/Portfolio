export const blogs = [
  {
    slug: 'jwt-dual-token-strategy',
    title: 'Understanding the JWT Dual-Token Strategy',
    excerpt: 'Why short-lived access tokens paired with rotating refresh tokens strike a better balance between security and usability than a single long-lived token.',
    category: 'Spring Boot',
    tags: ['JWT', 'Spring Security', 'Authentication'],
    date: '2026-05-12',
    readingTime: '6 min read',
    content: `A single long-lived JWT is convenient but risky: if it leaks, it stays valid until it expires. The dual-token approach splits responsibility in two — a short-lived access token used on every request, and a longer-lived refresh token used only to mint new access tokens.

Refresh token rotation adds another layer: each time a refresh token is used, it's invalidated and replaced. If an old refresh token is replayed, it signals theft and the whole chain can be revoked.

This pattern trades a small amount of complexity for a much smaller blast radius when something goes wrong — which is usually the right trade in a production system.`,
  },
  {
    slug: 'n-plus-one-problem-jpa',
    title: 'The N+1 Problem in Spring Data JPA',
    excerpt: 'How lazy loading quietly turns one query into hundreds, and the fetch strategies that fix it.',
    category: 'JPA',
    tags: ['JPA', 'Hibernate', 'Performance'],
    date: '2026-03-02',
    readingTime: '5 min read',
    content: `Lazy loading is usually the right default — but it has a sharp edge. Load a list of parent entities, then access a lazy collection on each one inside a loop, and JPA issues one query per entity instead of one query total.

Fetch joins, entity graphs, and batch fetching all solve this differently: a fetch join pulls the association in the same query, an entity graph declares what should be eagerly loaded for a specific use case, and batch fetching groups the follow-up queries instead of eliminating them.

The right fix depends on the access pattern — there's no single setting that's correct everywhere.`,
  },
  {
    slug: 'rest-api-error-handling',
    title: 'Designing Consistent REST API Error Responses',
    excerpt: 'A predictable error shape makes an API dramatically easier to build a frontend against.',
    category: 'REST API',
    tags: ['REST API', 'Spring Boot', 'System Design'],
    date: '2026-01-20',
    readingTime: '4 min read',
    content: `A REST API that returns a different error shape from every endpoint forces every client to special-case each one. A global exception handler in Spring Boot fixes this at the source: every unhandled exception is mapped to one consistent response format with a status code, an error code, and a human-readable message.

This also makes validation errors easier to reason about — a 400 response can list every failing field in the same structure, instead of failing fast on the first one.`,
  },
];

export const blogCategories = ['All', ...new Set(blogs.map((b) => b.category))];
