import { MetadataRoute } from 'next';
import { MOCK_NOTES } from '@/config/mock-notes';

function getApiEndpoint(path: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://127.0.0.1:5000";
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return baseUrl.endsWith("/api") ? `${baseUrl}${cleanPath}` : `${baseUrl}/api${cleanPath}`;
}

async function getStories() {
  try {
    const res = await fetch(getApiEndpoint("/general/story/all"), { cache: 'no-store' });
    if (!res.ok) return [];
    const json = await res.json();
    return json.success ? json.data : [];
  } catch {
    return [];
  }
}

async function getBlogs() {
  try {
    const res = await fetch(getApiEndpoint("/general/blog/all"), { cache: 'no-store' });
    if (!res.ok) return [];
    const json = await res.json();
    return json.success ? json.data : [];
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://paperxify.com';

  const coreRoutes = [
    { path: '', freq: 'daily' as const, priority: 1.0 },
    { path: '/youtube-to-notes', freq: 'daily' as const, priority: 0.95 },
    { path: '/youtube-video-summarizer', freq: 'daily' as const, priority: 0.9 },
    { path: '/youtube-to-flashcards', freq: 'daily' as const, priority: 0.9 },
    { path: '/youtube-to-quiz', freq: 'daily' as const, priority: 0.9 },
    { path: '/presentation-generator', freq: 'daily' as const, priority: 0.9 },
    { path: '/ai-diagram', freq: 'daily' as const, priority: 0.9 },
    { path: '/ai-writer', freq: 'daily' as const, priority: 0.9 },
    { path: '/ai-study', freq: 'daily' as const, priority: 0.9 },
    { path: '/ai-study-notes', freq: 'weekly' as const, priority: 0.85 },
    { path: '/ai-video-explanation', freq: 'weekly' as const, priority: 0.85 },
    { path: '/engineering-youtube-notes', freq: 'weekly' as const, priority: 0.85 },
    { path: '/notegpt-alternative', freq: 'weekly' as const, priority: 0.85 },
    { path: '/eightify-alternative', freq: 'weekly' as const, priority: 0.85 },
    { path: '/notes', freq: 'daily' as const, priority: 0.9 },
    { path: '/pricing', freq: 'weekly' as const, priority: 0.9 },
    { path: '/tools', freq: 'weekly' as const, priority: 0.85 },
    { path: '/blog', freq: 'daily' as const, priority: 0.85 },
    { path: '/success-stories', freq: 'weekly' as const, priority: 0.8 },
    { path: '/models', freq: 'monthly' as const, priority: 0.7 },
    { path: '/resources', freq: 'weekly' as const, priority: 0.75 },
    { path: '/faq/youtube-to-notes', freq: 'monthly' as const, priority: 0.75 },
    { path: '/leaderboard', freq: 'daily' as const, priority: 0.65 },
    { path: '/about', freq: 'monthly' as const, priority: 0.6 },
    { path: '/contact', freq: 'monthly' as const, priority: 0.5 },
  ].map(({ path, freq, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: freq,
    priority,
  }));

  // Regional hubs (self-canonicalized with valid hreflang clusters)
  const regionalRoutes = ['us', 'uk', 'au', 'ca'].flatMap((region) => [
    {
      url: `${baseUrl}/${region}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/${region}/youtube-to-notes`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
  ]);

  const subjectRoutes = [
    '/youtube-notes-for-biology',
    '/youtube-notes-for-chemistry',
    '/youtube-notes-for-physics',
    '/youtube-notes-for-python',
    '/youtube-notes-for-machine-learning',
    '/youtube-notes-for-sat',
    '/youtube-notes-for-ap-biology',
    '/youtube-notes-for-gcse-maths',
    '/youtube-notes-for-a-level-physics',
    '/youtube-notes-for-atar-chemistry',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }));

  // Public curated sample study guides (/notes/[slug])
  const sampleNoteRoutes = Object.keys(MOCK_NOTES).map((slug) => ({
    url: `${baseUrl}/notes/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }));

  // Verified existing tool folders only (removed non-existent resume-checker)
  const tools = [
    'ai-metadata-remover', 'base-converter', 'code-to-image', 'emi-calculator',
    'fake-internship-letter-generator', 'generate-qr', 'git-forge', 'github-wrapped',
    'html-preview', 'image-converter', 'json-formatter', 'logic-gate-lab',
    'markdown-editor', 'matrix-calculator', 'merge', 'password-generator',
    'split', 'sql-architect', 'syllabus-tracker', 'typing-test', 'youtube-thumbnail',
  ].map((tool) => ({
    url: `${baseUrl}/tools/${tool}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.75,
  }));

  const studyTools = ['homework-helper', 'math-solver', 'exam-planner', 'language-tutor'].map((tool) => ({
    url: `${baseUrl}/ai-study/${tool}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }));

  const writerTools = ['ai-detector', 'ai-humanizer', 'essay-writer', 'plagiarism'].map((tool) => ({
    url: `${baseUrl}/ai-writer/${tool}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }));

  const diagramFormats = [
    'flowchart', 'sequence', 'class', 'state', 'er', 'journey',
    'pie', 'quadrant', 'timeline', 'sankey', 'xy', 'block',
  ].map((format) => ({
    url: `${baseUrl}/ai-diagram/${format}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // Fetch dynamic stories & blogs
  const [stories, blogs] = await Promise.all([getStories(), getBlogs()]);

  const storyRoutes = stories
    .filter((story: any) => story?.slug)
    .map((story: any) => ({
      url: `${baseUrl}/success-stories/${story.slug}`,
      lastModified: new Date(story.date || new Date()),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));

  const blogRoutes = blogs
    .filter((blog: any) => blog?.slug)
    .map((blog: any) => ({
      url: `${baseUrl}/blog/${blog.slug}`,
      lastModified: new Date(blog.createdAt || blog.date || new Date()),
      changeFrequency: 'weekly' as const,
      priority: 0.75,
    }));

  return [
    ...coreRoutes,
    ...regionalRoutes,
    ...subjectRoutes,
    ...sampleNoteRoutes,
    ...tools,
    ...studyTools,
    ...writerTools,
    ...diagramFormats,
    ...storyRoutes,
    ...blogRoutes,
  ];
}
