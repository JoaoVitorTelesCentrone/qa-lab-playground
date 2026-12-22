const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('../../../packages/web/node_modules/@playwright/test');
const campaign = require('./campaign.cjs');

const ROOT = path.resolve(__dirname, '../../..');
const OUT = __dirname;
const SITE = 'https://qa-lab-playground-web.vercel.app';
const languages = ['pt', 'en'];
const esc = (text = '') => String(text).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const clean = (text = '') => text.replace(/\s+/g, ' ').trim();
const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7"/></svg>';
const flask = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M8 14h8"/></svg>';

function fontCSS() {
  const dest = path.join(OUT, 'fonts.css');
  if (fs.existsSync(dest)) return fs.readFileSync(dest, 'utf8');
  const dir = path.join(ROOT, 'packages/web/.next/dev/static/chunks');
  const files = fs.readdirSync(dir).filter((name) => name.includes('_internal_font_google_') && /(?:anton|plus_jakarta_sans)/.test(name) && name.endsWith('.single.css'));
  if (files.length !== 2) throw new Error('Build the web app once to populate the two local font CSS files.');
  const faces = files.flatMap((name) => {
    const css = fs.readFileSync(path.join(dir, name), 'utf8');
    return [...css.matchAll(/@font-face\s*\{[^}]*\}/g)].map((match) => match[0]).filter((face) => face.includes('.woff2')).map((face) => face.replace(/url\("([^"\n]+)"\)/g, (_, relative) => {
      const bytes = fs.readFileSync(path.resolve(dir, relative));
      return `url("data:font/woff2;base64,${bytes.toString('base64')}")`;
    }));
  });
  const result = faces.join('\n');
  fs.writeFileSync(dest, result);
  return result;
}

function link(post, lang) {
  const suffix = lang === 'en' && post.path.startsWith('/blog/') ? '/en' : '';
  const url = new URL(post.path + suffix, SITE);
  url.search = new URLSearchParams({ utm_source: 'linkedin', utm_medium: 'organic_social', utm_campaign: 'qa_lab_three_faces_2027', utm_content: `${String(post.id).padStart(2, '0')}-${post.slug}-${lang}` }).toString();
  return url.toString();
}

function title(slide) {
  let text = esc(slide.title);
  if (slide.highlight) text = text.replace(esc(slide.highlight), `<mark>${esc(slide.highlight)}</mark>`);
  return `<h1>${text}</h1>`;
}
function items(values = []) {
  return `<ul class="items">${values.map((value, index) => `<li><span class="num">${String(index + 1).padStart(2, '0')}</span><span>${esc(value)}</span></li>`).join('')}</ul>`;
}
function tiles(values = []) {
  return `<div class="tiles">${values.map((value, index) => `<div class="tile"><span class="symbol">0${index + 1}</span><span>${esc(value)}</span></div>`).join('')}</div>`;
}
function visual(layout, slide, lang) {
  const values = slide.items || [];
  if (layout === 'framework') return `<div class="framework-map">${values.map((value, index) => `<div class="framework-row"><b>0${index + 1}</b><span>${esc(value)}</span></div>`).join('')}<div class="framework-foot">${lang === 'pt' ? 'Conectadas por uma visão de qualidade.' : 'Connected through a quality vision.'}</div></div>`;
  if (layout === 'gap') return `<div class="gap-map">${values.map((value, index) => `<div class="gap-row"><strong>${esc(value)}</strong><div class="blocks">${Array.from({ length: index === 0 ? 7 : 3 }, () => '<i></i>').join('')}${index === 1 ? '<span class="gap-question">?</span>' : ''}</div></div>`).join('')}</div>`;
  if (layout === 'compare') return `<div class="compare-board"><div class="head">${lang === 'pt' ? 'Ferramenta A' : 'Tool A'}</div><div class="head">${lang === 'pt' ? 'Ferramenta B' : 'Tool B'}</div>${values.map((value) => `<div>${esc(value)}</div><div>${esc(value)}</div>`).join('')}</div>`;
  if (layout === 'notebook') return `<div class="notebook-grid">${values.map((value, index) => `<div class="notebook-cell"><small>0${index + 1}</small>${esc(value)}</div>`).join('')}</div>`;
  if (layout === 'languages') return `<div class="language-control">${values.map((value) => `<span>${esc(value)}</span>`).join('')}</div>`;
  if (['launch', 'question', 'quote', 'citation'].includes(layout)) return tiles(values);
  return values.length ? items(values) : '';
}

function slideHTML(post, lang, slide, index) {
  const layout = slide.layout || post.layout || 'statement';
  const sourceLabel = post.path.startsWith('/blog/') ? (lang === 'pt' ? 'Artigo e perspectiva do autor' : "Article and author's perspective") : (lang === 'pt' ? 'Conteúdo e recursos do projeto' : 'Project content and resources');
  return `<section class="canvas ${post.theme}" data-post="${post.id}" data-language="${lang}" data-slide="${index + 1}">
    <div class="edge"></div><div class="safe">
      <header class="top"><div class="brand">${flask}QA Lab</div><div class="series">${lang === 'pt' ? 'CADERNO DE QUALIDADE' : 'QUALITY FIELD NOTES'}<br><b>${String(post.id).padStart(2, '0')} / 15 · ${lang === 'pt' ? 'PT' : 'EN'}</b></div></header>
      <main class="main ${layout}"><p class="eyebrow">${esc(slide.eyebrow)}</p>${title(slide)}${slide.body ? `<p class="body">${esc(slide.body)}</p>` : ''}${visual(layout, slide, lang)}${slide.note ? `<p class="note">${esc(slide.note)}</p>` : ''}${slide.cta ? `<div class="cta">${esc(slide.cta)}${arrow}</div>` : ''}</main>
      <footer class="footer"><div class="credit">João Centrone · QA Lab<small>${sourceLabel}</small></div><div class="address">qa-lab-playground-web.vercel.app<span class="pager">${post.carousel ? `${String(index + 1).padStart(2, '0')} / ${String(post[lang].slides.length).padStart(2, '0')}` : (lang === 'pt' ? 'Link na legenda ↗' : 'Link in caption ↗')}</span></div></footer>
    </div></section>`;
}

function documentHTML(post, lang, font, css) {
  return `<!doctype html><html lang="${lang === 'pt' ? 'pt-BR' : 'en'}"><head><meta charset="utf-8"><title>${esc(post[lang].title)}</title><style>${font}\n${css}</style></head><body>${post[lang].slides.map((slide, index) => slideHTML(post, lang, slide, index)).join('')}</body></html>`;
}

function galleryHTML(manifest) {
  return `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>QA Lab · 15 posts em português e inglês</title><style>
    *{box-sizing:border-box}body{margin:0;background:#101715;color:#f2f3eb;font:16px/1.6 system-ui,sans-serif}main{max-width:1250px;margin:auto;padding:48px 24px}h1{font-size:clamp(30px,5vw,56px);line-height:1.1}h2{font-size:24px;margin-top:48px}p{color:#becbc0;max-width:800px}a{color:#95d4a7;text-underline-offset:4px}.row{display:grid;grid-template-columns:1fr 1fr;gap:22px}article{border:1px solid #35483d;background:#18221e;padding:16px}img{width:100%;height:auto;display:block}nav{display:flex;flex-wrap:wrap;gap:18px;margin:16px 0 4px}.badge{font-size:13px;color:#becbc0}summary{cursor:pointer;color:#95d4a7}pre{white-space:pre-wrap;font:15px/1.6 system-ui;color:#f2f3eb}button{background:#95d4a7;color:#101715;border:0;padding:10px 14px;font-weight:700;cursor:pointer}figure{margin:0} @media(max-width:700px){.row{grid-template-columns:1fr}}
    </style><main><p>JOÃO CENTRONE · QA LAB</p><h1>15 temas.<br>Português e English.</h1><p>30 legendas, 20 artes de imagem e 10 carrosséis de cinco páginas. Abra uma legenda para copiar o texto; imagens em PNG e carrosséis em PDF ficam ao lado de cada peça.</p><p><a href="README.md">Instruções e ordem sugerida</a> · <a href="LEGENDAS-PT.md">Todas as legendas em português</a> · <a href="CAPTIONS-EN.md">All English captions</a></p>
    ${campaign.map((post) => `<section><h2>${String(post.id).padStart(2, '0')} · ${esc(post.pt.title)}</h2><div class="row">${languages.map((lang) => {
      const item = manifest.find((entry) => entry.id === post.id && entry.lang === lang);
      const text = fs.readFileSync(path.join(OUT, item.caption), 'utf8');
      return `<article lang="${lang}"><div class="badge">${lang === 'pt' ? 'PORTUGUÊS' : 'ENGLISH'} · ${post.carousel ? 'PDF · 5 slides' : 'PNG · 1080 × 1350'}</div><figure><a href="${item.asset}"><img src="${item.cover}" loading="lazy" width="1080" height="1350" alt="${esc(post[lang].slides[0].title.replace(/\n/g, ' '))}"></a></figure><nav><a download href="${item.asset}">${post.carousel ? 'PDF' : 'PNG'}</a><a href="${item.caption}">${lang === 'pt' ? 'Legenda' : 'Caption'}</a><a href="${item.html}">HTML</a><a href="${item.alt}">Alt text</a></nav><details><summary>${lang === 'pt' ? 'Ver legenda' : 'Read caption'}</summary><pre>${esc(text)}</pre></details></article>`;
    }).join('')}</div></section>`).join('')}</main></html>`;
}

(async () => {
  const font = fontCSS();
  const css = fs.readFileSync(path.join(OUT, 'styles.css'), 'utf8');
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  const manifest = [], report = [];
  try {
    for (const post of campaign) for (const lang of languages) {
      const relativeDir = `${String(post.id).padStart(2, '0')}-${post.slug}/${lang}`;
      const dir = path.join(OUT, relativeDir);
      fs.mkdirSync(dir, { recursive: true });
      const caption = `${post[lang].caption}\n${link(post, lang)}\n\n${post[lang].tags.map((tag) => `#${tag}`).join(' ')}\n`;
      fs.writeFileSync(path.join(dir, 'legenda.txt'), caption);
      fs.writeFileSync(path.join(dir, 'primeiro-comentario.txt'), `${lang === 'pt' ? 'Link para o conteúdo:' : 'Link to the resource:'}\n${link(post, lang)}\n`);
      const alts = post[lang].slides.map((slide, index) => `${lang === 'pt' ? 'Página' : 'Page'} ${index + 1}: ${clean(slide.title)} ${clean(slide.body)} ${slide.items ? slide.items.join('; ') + '.' : ''} ${slide.note || ''} ${slide.cta || ''} — João Centrone · QA Lab.`);
      fs.writeFileSync(path.join(dir, 'alt-text.txt'), alts.join('\n\n') + '\n');
      await page.setContent(documentHTML(post, lang, font, css), { waitUntil: 'load' });
      await page.evaluate(async () => { await document.fonts.ready; await Promise.all([document.fonts.load('400 100px Anton'), document.fonts.load('600 34px "Plus Jakarta Sans"')]); });
      const metrics = await page.evaluate(() => {
        const result = [];
        for (const [index, main] of [...document.querySelectorAll('.main')].entries()) {
          const heading = main.querySelector('h1');
          let size = parseFloat(getComputedStyle(heading).fontSize);
          while (main.scrollHeight > main.clientHeight + 1 && size > 70) { size -= 2; heading.style.fontSize = size + 'px'; }
          const r = main.getBoundingClientRect();
          const children = [...main.children].filter((element) => getComputedStyle(element).display !== 'none').map((element) => element.getBoundingClientRect());
          const overflow = main.scrollHeight > main.clientHeight + 1 || children.some((child) => child.left < r.left - 1 || child.right > r.right + 1 || child.bottom > r.bottom + 1 || child.top < r.top - 1);
          result.push({ slide: index + 1, headingSize: size, overflow, width: main.closest('.canvas').clientWidth, height: main.closest('.canvas').clientHeight });
        }
        return { fonts: document.fonts.check('400 100px Anton') && document.fonts.check('600 34px "Plus Jakarta Sans"'), slides: result };
      });
      if (!metrics.fonts || metrics.slides.some((slide) => slide.overflow)) throw new Error(`Layout validation failed: ${relativeDir} ${JSON.stringify(metrics)}`);
      const html = await page.content();
      fs.writeFileSync(path.join(dir, 'arte.html'), html);
      const slides = page.locator('.canvas');
      for (let index = 0; index < post[lang].slides.length; index++) await slides.nth(index).screenshot({ path: path.join(dir, `slide-${String(index + 1).padStart(2, '0')}.png`) });
      const asset = post.carousel ? 'carrossel.pdf' : 'slide-01.png';
      if (post.carousel) await page.pdf({ path: path.join(dir, asset), width: '1080px', height: '1350px', printBackground: true, preferCSSPageSize: true, tagged: true, outline: true });
      manifest.push({ id: post.id, slug: post.slug, lang, title: post[lang].title, type: post.carousel ? 'carousel' : 'image', pages: post[lang].slides.length, width: 1080, height: 1350, destination: post.path, url: link(post, lang), asset: `${relativeDir}/${asset}`, cover: `${relativeDir}/slide-01.png`, caption: `${relativeDir}/legenda.txt`, alt: `${relativeDir}/alt-text.txt`, html: `${relativeDir}/arte.html` });
      report.push({ id: post.id, lang, ...metrics });
      console.log(`${String(post.id).padStart(2, '0')} ${lang} ${post.slug}: ${post[lang].slides.length} page(s), fonts and layout OK`);
    }
    fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
    fs.writeFileSync(path.join(OUT, 'validation.json'), JSON.stringify({ generatedAt: new Date().toISOString(), themes: campaign.length, languageVersions: manifest.length, pngs: manifest.reduce((sum, entry) => sum + entry.pages, 0), pdfs: manifest.filter((entry) => entry.type === 'carousel').length, report }, null, 2) + '\n');
    for (const lang of languages) {
      const filename = lang === 'pt' ? 'LEGENDAS-PT.md' : 'CAPTIONS-EN.md';
      const sections = campaign.map((post) => {
        const item = manifest.find((entry) => entry.id === post.id && entry.lang === lang);
        const text = fs.readFileSync(path.join(OUT, item.caption), 'utf8');
        return `## ${String(post.id).padStart(2, '0')} — ${post[lang].title}\n\n[${post.carousel ? 'PDF' : 'PNG'}](${item.asset}) · [${lang === 'pt' ? 'Texto simples' : 'Plain text'}](${item.caption})\n\n${text.trim()}\n`;
      });
      fs.writeFileSync(path.join(OUT, filename), `# QA Lab — ${lang === 'pt' ? '15 posts em português' : '15 English posts'}\n\n${sections.join('\n---\n\n')}`);
    }
    fs.writeFileSync(path.join(OUT, 'index.html'), galleryHTML(manifest));
    console.log(`DONE: ${manifest.length} language versions, ${report.reduce((sum, entry) => sum + entry.slides.length, 0)} PNG pages.`);
  } finally { await browser.close(); }
})().catch((error) => { console.error(error); process.exitCode = 1; });
