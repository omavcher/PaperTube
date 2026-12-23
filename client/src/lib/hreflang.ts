export type HrefLang = {
  rel: 'alternate' | 'canonical';
  href: string;
  hrefLang?: string;
};

const REGIONS = ['us', 'uk', 'au', 'ca'];

const REGIONAL_EXACT_PATHS = new Set([
  '',
  '/youtube-to-notes',
  '/presentation-generator',
  '/ai-diagram',
  '/ai-writer',
  '/ai-study',
]);

const REGIONAL_DIAGRAM_FORMATS = new Set([
  'flowchart',
  'sequence',
  'class',
  'state',
  'er',
  'journey',
  'pie',
  'quadrant',
  'timeline',
  'sankey',
  'xy',
  'block',
]);

const REGIONAL_WRITER_TOOLS = new Set([
  'ai-detector',
  'ai-humanizer',
  'essay-writer',
  'plagiarism',
]);

const REGIONAL_STUDY_TOOLS = new Set([
  'homework-helper',
  'math-solver',
  'exam-planner',
  'language-tutor',
]);

export function supportsRegionalVariants(basePagePath: string): boolean {
  if (REGIONAL_EXACT_PATHS.has(basePagePath)) return true;

  if (basePagePath.startsWith('/ai-diagram/')) {
    const format = basePagePath.replace('/ai-diagram/', '');
    return REGIONAL_DIAGRAM_FORMATS.has(format);
  }
  if (basePagePath.startsWith('/ai-writer/')) {
    const tool = basePagePath.replace('/ai-writer/', '');
    return REGIONAL_WRITER_TOOLS.has(tool);
  }
  if (basePagePath.startsWith('/ai-study/')) {
    const tool = basePagePath.replace('/ai-study/', '');
    return REGIONAL_STUDY_TOOLS.has(tool);
  }
  return false;
}

export function getHreflangs(pathname: string): HrefLang[] {
  let cleanPath = pathname || '/';
  if (!cleanPath.startsWith('/')) {
    cleanPath = '/' + cleanPath;
  }
  if (cleanPath.endsWith('/') && cleanPath.length > 1) {
    cleanPath = cleanPath.slice(0, -1);
  }

  const parts = cleanPath.split('/');
  const firstSegment = parts[1];

  let basePagePath = cleanPath === '/' ? '' : cleanPath;

  if (firstSegment && REGIONS.includes(firstSegment)) {
    basePagePath = '/' + parts.slice(2).join('/');
    if (basePagePath.endsWith('/') && basePagePath.length > 1) {
      basePagePath = basePagePath.slice(0, -1);
    }
    if (basePagePath === '/') {
      basePagePath = '';
    }
  }

  const domain = 'https://paperxify.com';
  const hreflangs: HrefLang[] = [];

  // Self-referencing canonical: required for Google to index regional pages and honor hreflang clusters
  const selfPath = cleanPath === '/' ? '' : cleanPath;
  const canonicalUrl = `${domain}${selfPath}` || domain;

  hreflangs.push({
    rel: 'canonical',
    href: canonicalUrl,
  });

  // Only emit regional hreflang alternates for routes that actually exist under /[region]
  if (supportsRegionalVariants(basePagePath)) {
    hreflangs.push({
      rel: 'alternate',
      hrefLang: 'en',
      href: `${domain}${basePagePath}` || domain,
    });

    hreflangs.push({
      rel: 'alternate',
      hrefLang: 'en-US',
      href: `${domain}/us${basePagePath}`,
    });

    hreflangs.push({
      rel: 'alternate',
      hrefLang: 'en-GB',
      href: `${domain}/uk${basePagePath}`,
    });

    hreflangs.push({
      rel: 'alternate',
      hrefLang: 'en-AU',
      href: `${domain}/au${basePagePath}`,
    });

    hreflangs.push({
      rel: 'alternate',
      hrefLang: 'en-CA',
      href: `${domain}/ca${basePagePath}`,
    });

    hreflangs.push({
      rel: 'alternate',
      hrefLang: 'x-default',
      href: `${domain}${basePagePath}` || domain,
    });
  }

  return hreflangs;
}
