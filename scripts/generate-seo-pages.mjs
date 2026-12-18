import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const outputDirectory = 'dist';
const siteOrigin = 'https://renukarenuka42678-source.github.io';
const pageDefinitions = [
  {
    path: 'how-it-works',
    title: 'How to Donate Blood | Rakthasethu',
    description:
      'Learn the five steps from eligibility checks and registration to screening and healthy recovery.',
    heading: 'How Blood Donation Works',
    content:
      'Understand the donor journey, from checking basic eligibility and preparing to donate to clinical screening and recovery.',
  },
  {
    path: 'guidance',
    title: 'Blood Donation Rules and Eligibility | Rakthasethu',
    description:
      'Review blood donation age, weight, hemoglobin, deferral, interval, and general safety guidance.',
    heading: 'Blood Donation Rules and Eligibility',
    content:
      'Review the basic requirements, temporary deferrals, recovery intervals, and preparation guidance before visiting a donation centre. Medical staff make the final eligibility decision.',
  },
  {
    path: 'compatibility',
    title: 'Blood Group Compatibility | Rakthasethu',
    description:
      'Understand ABO and Rh blood compatibility and find which blood groups can donate or receive.',
    heading: 'Blood Group Compatibility',
    content:
      'Learn how ABO and Rh blood groups relate to donor and recipient compatibility. Always confirm transfusion compatibility with qualified blood bank professionals.',
  },
  {
    path: 'contact',
    title: 'Blood Donation FAQs and Contact | Rakthasethu',
    description:
      'Find answers about eligibility, privacy, blood donation screening, and using Rakthasethu.',
    heading: 'Blood Donation FAQs and Contact',
    content:
      'Get answers about the Rakthasethu demo, donor eligibility, privacy, and clinical screening. Sample requests and demo profile data are for educational use.',
  },
];

const escapeHtml = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const replaceMetaContent = (html, attribute, name, content) => {
  const tagPattern = new RegExp(`<meta\\s+${attribute}="${name}"[^>]*>`);
  const tag = html.match(tagPattern)?.[0];
  if (!tag) throw new Error(`Missing ${attribute} metadata: ${name}`);

  const updatedTag = tag.replace(/content="[^"]*"/, `content="${escapeHtml(content)}"`);
  if (updatedTag === tag && !tag.includes(`content="${escapeHtml(content)}"`)) {
    throw new Error(`Could not update metadata: ${name}`);
  }
  return html.replace(tag, updatedTag);
};

const rootHtml = await readFile(join(outputDirectory, 'index.html'), 'utf8');
const assetPath = rootHtml.match(/(?:src|href)="([^"]*\/)assets\//)?.[1];
if (!assetPath) throw new Error('Could not determine the deployed base path from dist/index.html');

const siteBase = `${siteOrigin}${assetPath}`;
const navigation = pageDefinitions
  .map(({ path, heading }) => `<li><a href="${assetPath}${path}/">${heading}</a></li>`)
  .join('');

for (const page of pageDefinitions) {
  const canonicalUrl = `${siteBase}${page.path}/`;
  const body = `<main><h1>${page.heading}</h1><p>${page.content}</p><nav aria-label="Explore Rakthasethu"><ul>${navigation}</ul></nav></main>`;
  let html = rootHtml.replace(/<title>[\s\S]*?<\/title>/, `<title>${page.title}</title>`);
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonicalUrl}" />`,
  );
  html = replaceMetaContent(html, 'name', 'description', page.description);
  html = replaceMetaContent(html, 'property', 'og:title', page.title);
  html = replaceMetaContent(html, 'property', 'og:description', page.description);
  html = replaceMetaContent(html, 'property', 'og:url', canonicalUrl);
  html = replaceMetaContent(html, 'name', 'twitter:title', page.title);
  html = replaceMetaContent(html, 'name', 'twitter:description', page.description);
  html = html.replace(
    /<div id="root">[\s\S]*?<\/div>/,
    `<div id="root">${body}</div>`,
  );

  const pageDirectory = join(outputDirectory, page.path);
  await mkdir(pageDirectory, { recursive: true });
  await writeFile(join(pageDirectory, 'index.html'), html);
}

console.log(`Generated crawlable SEO pages: ${pageDefinitions.map(({ path }) => path).join(', ')}`);
