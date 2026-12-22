const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('../../../packages/web/node_modules/@playwright/test');
const { PDFDocument } = require('../../../packages/web/node_modules/pdf-lib');
const posts = require('./campaign.cjs');
const manifest = require('./manifest.json');
const OUT = __dirname;
const SITE = 'https://qa-lab-playground-web.vercel.app';
const esc = (text) => String(text).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

(async () => {
  const entries = [], urls = new Set();
  for (const entry of manifest) {
    const caption = fs.readFileSync(path.join(OUT, entry.caption), 'utf8');
    const captionChars = [...caption].length;
    if (captionChars > 3000) throw new Error(`Caption too long: ${entry.caption}`);
    if (!caption.includes(entry.url)) throw new Error(`Missing campaign link: ${entry.caption}`);
    if (!fs.readFileSync(path.join(OUT, entry.alt), 'utf8').includes('João Centrone')) throw new Error(`Missing author in alt text: ${entry.alt}`);
    const dir = path.dirname(entry.cover);
    for (let i = 1; i <= entry.pages; i++) {
      const png = fs.readFileSync(path.join(OUT, dir, `slide-${String(i).padStart(2, '0')}.png`));
      if (png.readUInt32BE(16) !== 1080 || png.readUInt32BE(20) !== 1350) throw new Error(`Incorrect PNG dimensions: ${dir}/${i}`);
    }
    if (entry.type === 'carousel') {
      const pdf = await PDFDocument.load(fs.readFileSync(path.join(OUT, entry.asset)));
      if (pdf.getPageCount() !== 5) throw new Error(`Incorrect PDF page count: ${entry.asset}`);
      for (const page of pdf.getPages()) if (Math.abs(page.getWidth() - 810) > 1 || Math.abs(page.getHeight() - 1012.5) > 1) throw new Error(`Incorrect PDF size: ${entry.asset}`);
    }
    urls.add(new URL(entry.url).origin + new URL(entry.url).pathname);
    entries.push({ id: entry.id, lang: entry.lang, captionChars, pngPages: entry.pages, pdfPages: entry.type === 'carousel' ? 5 : 0, filesOK: true });
  }
  const linkResults = await Promise.all([...urls].map(async (url) => {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(20000), redirect: 'follow' });
      const html = await response.text();
      const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '';
      return { url, status: response.status, title, ok: response.ok && !/404:|deployment.*not found/i.test(title) };
    } catch (error) { return { url, ok: false, error: error.message }; }
  }));
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1640, height: 1420 }, deviceScaleFactor: 1 });
    for (const lang of ['pt', 'en']) {
      const covers = manifest.filter((entry) => entry.lang === lang).map((entry) => ({ ...entry, cover: 'data:image/png;base64,' + fs.readFileSync(path.join(OUT, entry.cover)).toString('base64') }));
      const html = `<!doctype html><html lang="${lang}"><meta charset="utf-8"><base href="${pathToFileURL(OUT + path.sep).href}"><style>*{box-sizing:border-box}body{margin:0;padding:34px 40px;background:#101715;color:#f2f3eb;font:20px system-ui}h1{margin:0 0 8px;font-size:34px}p{margin:0 0 24px;color:#becbc0}.grid{display:grid;grid-template-columns:repeat(5,1fr);gap:22px 18px}figure{margin:0}img{width:100%;height:auto;display:block}figcaption{font-size:18px;margin-top:7px;color:#becbc0}</style><h1>QA Lab · ${lang === 'pt' ? '15 temas em português' : '15 themes in English'}</h1><p>João Centrone · ${lang === 'pt' ? 'Projeto, blog e As três faces de QA' : 'Project, blog and The Three Faces of QA'}</p><div class="grid">${covers.map((entry) => `<figure><img src="${entry.cover}" alt="${esc(entry.title)}"><figcaption>${String(entry.id).padStart(2, '0')} · ${entry.type === 'carousel' ? 'PDF · 5 slides' : 'PNG'}</figcaption></figure>`).join('')}</div>`;
      await page.setContent(html, { waitUntil: 'load' });
      await page.evaluate(async () => Promise.all([...document.images].map((image) => image.decode())));
      await page.screenshot({ path: path.join(OUT, lang === 'pt' ? 'previa-pt.png' : 'preview-en.png'), fullPage: true });
    }
    await page.goto(pathToFileURL(path.join(OUT, 'index.html')).href);
    const broken = await page.evaluate(async () => {
      const links = [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')).filter((href) => !href.startsWith('http'));
      return [...new Set(links)];
    });
    for (const file of broken) if (!fs.existsSync(path.join(OUT, file))) throw new Error(`Broken gallery file link: ${file}`);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload();
    const horizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    if (horizontalOverflow) throw new Error('Gallery overflows on mobile');
  } finally { await browser.close(); }
  const csv = (value) => '"' + String(value).replace(/"/g, '""') + '"';
  const rows = [['semana', 'ordem', 'tema', 'formato', 'arte_pt', 'arte_en', 'legenda_pt', 'legenda_en'], ...posts.map((post) => {
    const pt = manifest.find((item) => item.id === post.id && item.lang === 'pt');
    const en = manifest.find((item) => item.id === post.id && item.lang === 'en');
    return [Math.ceil(post.id / 3), post.id, post.pt.title, post.carousel ? 'Carrossel · 5 páginas' : 'Imagem', pt.asset, en.asset, pt.caption, en.caption];
  })];
  fs.writeFileSync(path.join(OUT, 'calendario.csv'), '\ufeff' + rows.map((row) => row.map(csv).join(',')).join('\r\n') + '\r\n');
  const review = { reviewedAt: new Date().toISOString(), themes: posts.length, variants: manifest.length, pngs: entries.reduce((sum, item) => sum + item.pngPages, 0), pdfs: entries.filter((entry) => entry.pdfPages).length, maximumCaptionCharacters: Math.max(...entries.map((entry) => entry.captionChars)), files: entries, publicLinks: linkResults, galleryLinksOK: true, mobileGalleryOK: true };
  fs.writeFileSync(path.join(OUT, 'review.json'), JSON.stringify(review, null, 2) + '\n');
  console.log(JSON.stringify({ themes: review.themes, variants: review.variants, pngs: review.pngs, pdfs: review.pdfs, maximumCaptionCharacters: review.maximumCaptionCharacters, publicLinks: linkResults, galleryLinksOK: true, mobileGalleryOK: true }, null, 2));
  if (linkResults.some((entry) => !entry.ok)) process.exitCode = 2;
})().catch((error) => { console.error(error); process.exitCode = 1; });
