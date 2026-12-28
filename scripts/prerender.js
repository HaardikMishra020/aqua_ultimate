// Runs after `react-scripts build`: writes readable HTML for every page, plus the sitemap.
const fs = require('fs');
const os = require('os');
const path = require('path');
const esbuild = require('esbuild');

const root = path.join(__dirname, '..');
const build = path.join(root, 'build');
const manifest = JSON.parse(fs.readFileSync(path.join(build, 'asset-manifest.json'), 'utf8')).files;

// Use the same image URLs as the browser bundle. CRA inlines small images, so those become data URLs.
const assets = {
  name: 'cra-assets',
  setup(b) {
    b.onLoad({ filter: /\.(png|jpe?g|gif|webp|svg)$/ }, (args) => {
      const hashed = Object.values(manifest).find((url) => {
        const { name, ext } = path.parse(args.path);
        const file = path.basename(url);
        return file.startsWith(`${name}.`) && file.endsWith(ext);
      });
      return hashed
        ? { contents: `export default ${JSON.stringify(hashed)}`, loader: 'js' }
        : { contents: fs.readFileSync(args.path), loader: 'dataurl' };
    });
    // Only a loading fallback, and lottie needs a real browser.
    b.onLoad({ filter: /[\\/]components[\\/]Loader\.js$/ }, () => ({ contents: 'export default () => null', loader: 'js' }));
  },
};

async function main() {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'prerender-'));
  const outfile = path.join(temp, 'bundle.cjs');
  try {
    await esbuild.build({
      entryPoints: [path.join(root, 'src/prerender.js')],
      outfile,
      bundle: true,
      platform: 'node',
      format: 'cjs',
      jsx: 'automatic',
      loader: { '.js': 'jsx' },
      define: { 'process.env.NODE_ENV': '"production"', 'process.env.REACT_APP_META_PIXEL_ID': '""' },
      plugins: [assets],
      logLevel: 'warning',
    });
    const { PAGES, NOT_FOUND, SITE_URL, render, renderHeadTags } = require(outfile);
    const template = fs.readFileSync(path.join(build, 'index.html'), 'utf8');

    const write = async (page, location, file) => {
      const body = await render(location);
      if (!/<h1[\s>]/.test(body)) throw new Error(`${location} rendered without an <h1>`);
      const html = template
        .replace(/<title>.*?<\/title>/s, () => `<title>${page.title.replace(/&/g, '&amp;')}</title>`)
        .replace('</head>', () => `${renderHeadTags(page)}</head>`)
        .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
      if (!html.includes(body)) throw new Error('Could not find the root element in build/index.html');
      const target = path.join(build, file);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, html);
    };

    for (const page of PAGES) {
      await write(page, page.path, page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`);
    }
    await write(NOT_FOUND, '/404', '404.html');

    const urls = PAGES.map((page) => `  <url>\n    <loc>${SITE_URL}${page.path}</loc>\n  </url>`).join('\n');
    fs.writeFileSync(path.join(build, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
    console.log(`Prerendered ${PAGES.length} pages, 404.html and sitemap.xml`);
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
