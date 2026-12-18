import fs from "node:fs";
import path from "node:path";
import articles from "../src/data/articles.js";

const SITE_URL = "https://futjangjyre.com";
const DIST_DIR = path.resolve("dist");

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

const template = fs.readFileSync(
  path.join(DIST_DIR, "index.html"),
  "utf8"
);

for (const article of articles) {
  const translation = article.translations?.en;

  if (!translation) {
    console.warn(`Skipping ${article.slug}: English translation missing`);
    continue;
  }

  const pageUrl = `${SITE_URL}/articles/${article.slug}`;

  const imageUrl = new URL(
    article.ogImage || "/images/tuneli-01.jpeg",
    SITE_URL
  ).href;

  const title = escapeHtml(translation.title);
  const description = escapeHtml(translation.description);
  const image = escapeHtml(imageUrl);
  const url = escapeHtml(pageUrl);

  const metadata = `
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />

    <meta property="og:type" content="article" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:secure_url" content="${image}" />
    <meta property="og:image:alt" content="The miners mural in Tuneli i Parë, Mitrovica" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:url" content="${url}" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${image}" />
  `;

  // Remove the original homepage metadata.
  const cleanTemplate = template
    .replace(/<title>.*?<\/title>/is, "")
    .replace(/<meta[^>]+(?:name|property)=["'](?:description|og:[^"']+|twitter:[^"']+)["'][^>]*\/?>/gi, "")
    .replace(/<link[^>]+rel=["']canonical["'][^>]*\/?>/gi, "");

  const html = cleanTemplate
    .replace("</head>", `
      <title>${title} | Futja Ngjyrë</title>
      ${metadata}
    </head>`);

  const outputDir = path.join(
    DIST_DIR,
    "articles",
    article.slug
  );

  fs.mkdirSync(outputDir, { recursive: true });

  fs.writeFileSync(
    path.join(outputDir, "index.html"),
    html
  );

  console.log(`Generated preview: ${article.slug}`);
}