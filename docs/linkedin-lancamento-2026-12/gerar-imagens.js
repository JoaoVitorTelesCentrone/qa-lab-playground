// Gera as imagens e carrosséis dos 10 posts do LinkedIn, em 3 estilos.
// Uso: node gen2.js <pasta-de-saida>
const { chromium } = require("C:/Projects/qa-lab-playground/packages/web/node_modules/@playwright/test");
const fs = require("fs");
const path = require("path");

const OUT = process.argv[2];
fs.mkdirSync(OUT, { recursive: true });

const URL_TXT = "qa-lab-playground-web.vercel.app";

// ---------- conteúdo ----------
// style: noite (escuro), papel (caderno claro), verde (fundo verde da marca)
const posts = [
  { slug: "01-lancamento", style: "noite", slides: [
    { kind: "stats", title: "Estudar QA com base em <em>evidência</em>",
      stats: [["7", "artigos práticos"], ["45", "guias de ferramentas"], ["103", "referências na biblioteca"]],
      foot: "Aberto, sem cadastro." },
  ] },
  { slug: "02-gargalo-do-teste", style: "verde", slides: [
    { kind: "hook", title: "14 dias de dev.<br><em>1 dia</em> de QA.",
      sub: "O problema não é agenda. É qualidade entrando tarde demais no processo." },
  ] },
  { slug: "03-16-leituras", style: "papel", carousel: true, slides: [
    { kind: "cover", title: "Se der para ler só <em>16 coisas</em> sobre QA", sub: "Cinco delas para começar." },
    { kind: "item", title: "Lessons Learned in Software Testing", meta: "Kaner, Bach e Pettichord · 2002 · livro",
      body: "Lições curtas, de uma página, sobre o trabalho real de quem testa: papel, estratégia, bugs, automação e carreira." },
    { kind: "item", title: "The Art of Software Testing", meta: "Myers, Sandler e Badgett · 2011 · livro",
      body: "O clássico que definiu testar como procurar defeitos, não provar que o software funciona." },
    { kind: "item", title: "Explore It!", meta: "Elisabeth Hendrickson · 2013 · livro",
      body: "O guia mais prático de teste exploratório: charters, heurísticas de variação e como relatar o que achou." },
    { kind: "item", title: "Accelerate", meta: "Forsgren, Humble e Kim · 2018 · livro",
      body: "A pesquisa por trás das métricas DORA: velocidade e estabilidade não são opostas, e automação de testes aparece entre as capacidades dos times que entregam bem." },
    { kind: "item", title: "Coverage Is Not Strongly Correlated with Test Suite Effectiveness", meta: "Inozemtseva e Holmes · 2014 · artigo", small: true,
      body: "Mais cobertura não significa suíte mais eficaz quando se controla o número de testes. Leia antes de colocar meta de cobertura no time." },
    { kind: "cta", title: "Os outros <em>11</em> estão na biblioteca", sub: "Junto com 7 trilhas de leitura, do iniciante ao avançado.", path: "/biblioteca" },
  ] },
  { slug: "04-bug-report", style: "noite", carousel: true, slides: [
    { kind: "cover", title: "Qual bug report você quer <em>receber</em>?", sub: "Quatro hábitos que transformam um relato vago em um reproduzível." },
    { kind: "compare", title: "A diferença em uma frase",
      bad: "Carrinho quebra.", good: "Total do carrinho ignora o desconto depois de alterar a quantidade de 1 para 2." },
    { kind: "point", title: "Título que diz o <em>efeito</em>", body: "Comece pelo que muda para o usuário ou para o negócio. Quem lê o título já entende a condição e o problema." },
    { kind: "point", title: "Os <em>menores</em> passos", body: "Liste as pré-condições e só os passos necessários para reproduzir. Informe ambiente e os dados que você usou." },
    { kind: "point", title: "Atual, esperado e <em>evidência</em>", body: "Separe o que aconteceu do que deveria acontecer. Cada anexo precisa mostrar algo que o texto sozinho não mostra." },
    { kind: "point", title: "Repita do <em>zero</em>", body: "Antes de enviar, siga os seus próprios passos. Se você não reproduzir, outra pessoa provavelmente também não vai conseguir." },
    { kind: "point", title: "E uma ressalva", body: "Se o comportamento esperado ainda não foi combinado, registre como dúvida, não como defeito confirmado." },
    { kind: "cta", title: "O artigo completo, com <em>exercício</em>", sub: "Como escrever um bug report reproduzível.", path: "/blog/bug-report-reproduzivel" },
  ] },
  { slug: "05-ferramentas", style: "verde", carousel: true, slides: [
    { kind: "cover", title: "5 ferramentas para estudar <em>primeiro</em>", sub: "Na ordem em que a gente estudaria, se começasse hoje." },
    { kind: "item", title: "Playwright", meta: "automação web", body: "Testes E2E em Chromium, Firefox e WebKit com uma API só." },
    { kind: "item", title: "Postman", meta: "APIs", body: "Cliente de API com coleções, variáveis e testes, que também roda na linha de comando pelo Newman." },
    { kind: "item", title: "Git", meta: "base técnica", body: "Commits, branches, merges e pull requests. Todo time usa, e todo teste automatizado vive num repositório." },
    { kind: "item", title: "SQL", meta: "base técnica", body: "Consultar o banco para preparar massa de teste e confirmar o que a tela mostra." },
    { kind: "item", title: "k6", meta: "performance", body: "Testes de carga escritos em JavaScript, com as metas de desempenho no próprio script." },
    { kind: "cta", title: "Mais <em>40 guias</em> de estudo", sub: "Documentação oficial, cursos gratuitos e vídeos selecionados, em 11 categorias.", path: "/ferramentas" },
  ] },
  { slug: "06-antes-de-testar", style: "papel", slides: [
    { kind: "list", title: "Antes do <em>primeiro</em> teste", items: ["Para quem essa funcionalidade existe?", "Qual comportamento foi prometido?", "Que consequência uma falha teria?"],
      foot: "Uma lista enorme de casos não compensa uma regra mal entendida." },
  ] },
  { slug: "07-cobertura", style: "noite", slides: [
    { kind: "hook", title: "Cobertura <em>não é</em> eficácia.", sub: "Cobertura mede o que foi executado, não o que foi verificado.", cite: "Inozemtseva e Holmes, ICSE 2014" },
  ] },
  { slug: "08-bugs-intermitentes", style: "papel", carousel: true, slides: [
    { kind: "cover", title: "1 em 10 ainda é <em>um bug</em>.", sub: "Como investigar uma falha que não se repete sempre." },
    { kind: "point", title: "Não feche <em>cedo</em> demais", body: "Marcar “não reproduzível” rápido faz o time perder pistas. Afirmar certeza sem dados também atrapalha." },
    { kind: "point", title: "Conte o que <em>viu</em>", body: "Registre quantas vezes falhou e em quantas tentativas. Não invente uma taxa." },
    { kind: "list", title: "Mude <em>uma</em> variável por vez", items: ["Dados", "Ordem das ações", "Navegador", "Rede", "Sessão"] },
    { kind: "point", title: "Cruze tela e <em>servidor</em>", body: "Anexe logs e horários que permitam comparar o que a interface mostrou com o que o servidor recebeu." },
    { kind: "point", title: "A condição vale <em>mais</em>", body: "O botão de salvar às vezes não persiste a edição. Se a falha só acontece depois de renovar o login, essa condição vale mais do que dez capturas de tela iguais." },
    { kind: "cta", title: "Investigando bugs <em>intermitentes</em>", sub: "O artigo completo, com um exercício de cinco tentativas controladas.", path: "/blog/investigando-bugs-intermitentes" },
  ] },
  { slug: "09-plano-de-testes", style: "verde", slides: [
    { kind: "hook", title: "“Testar tudo”<br>não é <em>escopo</em>.", sub: "Um plano de testes cabe em uma página: objetivo, riscos, limites e a evidência de saída." },
  ] },
  { slug: "10-ia-e-testes", style: "noite", slides: [
    { kind: "hook", title: "IA nos testes,<br>com os pés <em>no chão</em>.", sub: "Esse teste gerado pega um defeito que importa?", cite: "Trilha de leitura na biblioteca do QA Lab" },
  ] },
];

// ---------- estilos ----------
const themes = {
  noite: `--bg:#131313;--text:#f2f2ef;--muted:#b9b9b4;--accent:#95d4a7;--line:#3b3b3b;--surface:#1b1b1b;--cite:#f0b886;--bad:#f0a798;--dot:#95d4a7;
    --pattern:linear-gradient(#ffffff08 1px,transparent 1px),linear-gradient(90deg,#ffffff08 1px,transparent 1px);--psize:54px 54px;`,
  papel: `--bg:#f3f0e7;--text:#171717;--muted:#57544c;--accent:#2e7d4f;--line:#d6d0c0;--surface:#fbf9f3;--cite:#a65a22;--bad:#b4473a;--dot:#2e7d4f;
    --pattern:linear-gradient(transparent 53px,#2e7d4f14 54px);--psize:100% 54px;`,
  verde: `--bg:#95d4a7;--text:#131313;--muted:#1f3f2b;--accent:#131313;--line:#13131333;--surface:#ffffff59;--cite:#131313;--bad:#7a2a20;--dot:#131313;
    --pattern:radial-gradient(#13131322 2px,transparent 2px);--psize:36px 36px;`,
};

const css = `
*{margin:0;padding:0;box-sizing:border-box}
.slide{width:1080px;height:1350px;background:var(--bg);color:var(--text);font-family:'Plus Jakarta Sans',sans-serif;position:relative;overflow:hidden;page-break-after:always;break-after:page}
.slide:last-child{page-break-after:auto;break-after:auto}
.pat{position:absolute;inset:0;background-image:var(--pattern);background-size:var(--psize)}
.papel .pat::after{content:"";position:absolute;top:0;bottom:0;left:60px;width:2px;background:#c9705f40}
.page{position:absolute;inset:0;padding:88px 88px 80px;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:26px}
.brand{display:flex;align-items:center;gap:14px;color:var(--text)}
.brand i{width:18px;height:18px;border-radius:50%;background:var(--dot);display:block}
.swipe{font-size:24px;font-weight:600;color:var(--muted)}
.main{flex:1;display:flex;flex-direction:column;justify-content:center}
h1,h2{font-family:'Anton',sans-serif;font-weight:400;text-transform:uppercase;line-height:1.24;letter-spacing:.5px}
h1 em,h2 em{font-style:normal;color:var(--accent)}
.verde h1 em,.verde h2 em{color:#95d4a7;background:#131313;padding:0 .14em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.hook h1,.cover h1{font-size:124px}
.cover h1{font-size:112px}
.sub{margin-top:44px;font-size:38px;line-height:1.4;color:var(--muted);max-width:880px}
.cite{margin-top:36px;font-family:'JetBrains Mono',monospace;font-size:24px;color:var(--cite)}
.list h1,.list h2,.stats h1,.compare h1,.compare h2{font-size:88px}
ul.items{list-style:none;margin-top:52px;display:flex;flex-direction:column;gap:22px}
ul.items li{display:flex;gap:28px;align-items:center;font-size:40px;font-weight:600;line-height:1.3;padding-bottom:22px;border-bottom:1px solid var(--line)}
ul.items li::before{content:"";width:16px;height:16px;flex:none;background:var(--accent);border-radius:3px}
.foot{margin-top:36px;font-size:30px;color:var(--muted);line-height:1.4}
.stat{display:flex;align-items:center;gap:40px;padding:30px 0;border-bottom:1px solid var(--line)}
.stat:first-of-type{margin-top:56px}
.stat b{font-family:'Anton',sans-serif;font-weight:400;font-size:120px;color:var(--accent);line-height:1.05;min-width:210px}
.stat span{font-size:40px;font-weight:600}
.card{margin-top:44px;border:1px solid var(--line);border-radius:12px;padding:40px 44px;background:var(--surface)}
.card .tag{font-family:'JetBrains Mono',monospace;font-size:26px;margin-bottom:18px}
.card p{font-size:44px;font-weight:600;line-height:1.35}
.bad .tag{color:var(--bad)}.bad p{color:var(--muted);text-decoration:line-through;text-decoration-color:var(--bad)}
.good{border:2px solid var(--accent)}.good .tag{color:var(--accent)}
.item h2{font-size:104px}
.item.small h2{font-size:72px}
.meta{margin-top:30px;font-family:'JetBrains Mono',monospace;font-size:26px;color:var(--cite)}
.body{margin-top:44px;font-size:42px;line-height:1.45;font-weight:500;max-width:880px}
.point h2{font-size:100px}
.cta h1{font-size:104px}
.link{margin-top:56px;display:inline-block;align-self:flex-start;font-weight:700;font-size:32px;padding:24px 34px;border-radius:10px;background:var(--text);color:var(--bg)}
.bottom{display:flex;justify-content:space-between;align-items:flex-end;border-top:1px solid var(--line);padding-top:30px;font-size:24px;color:var(--muted)}
.bottom strong{color:var(--text);font-weight:600}
.url{font-family:'JetBrains Mono',monospace;font-size:21px}
`;

const items = (list) => `<ul class="items">${list.map((t) => `<li>${t}</li>`).join("")}</ul>`;

function body(s) {
  switch (s.kind) {
    case "hook": return `<h1>${s.title}</h1><p class="sub">${s.sub}</p>${s.cite ? `<p class="cite">${s.cite}</p>` : ""}`;
    case "cover": return `<h1>${s.title}</h1><p class="sub">${s.sub}</p>`;
    case "list": return `<h1>${s.title}</h1>${items(s.items)}${s.foot ? `<p class="foot">${s.foot}</p>` : ""}`;
    case "stats": return `<h1>${s.title}</h1>${s.stats.map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join("")}<p class="foot">${s.foot}</p>`;
    case "compare": return `<h1>${s.title}</h1><div class="card bad"><div class="tag">✗ vago</div><p>“${s.bad}”</p></div><div class="card good"><div class="tag">✓ reproduzível</div><p>“${s.good}”</p></div>`;
    case "item": return `<h2>${s.title}</h2><p class="meta">${s.meta}</p><p class="body">${s.body}</p>`;
    case "point": return `<h2>${s.title}</h2><p class="body">${s.body}</p>`;
    case "cta": return `<h1>${s.title}</h1><p class="sub">${s.sub}</p><span class="link">O link está na legenda do post ↓</span>`;
  }
}

function slideHtml(post, s, i) {
  const isCover = post.carousel && i === 0;
  return `<section class="slide ${post.style}" style="${themes[post.style]}"><div class="pat"></div>
<div class="page ${s.kind}${s.small ? " small" : ""}">
<div class="top"><div class="brand"><i></i>QA Lab</div>${isCover ? `<div class="swipe">Arraste para o lado →</div>` : ""}</div>
<div class="main">${body(s)}</div>
<div class="bottom"><div>Por <strong>João Centrone</strong> e <strong>Gustavo Alves</strong></div><div class="url">${URL_TXT}</div></div>
</div></section>`;
}

const doc = (slides) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Anton&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=block" rel="stylesheet">
<style>@page{size:1080px 1350px;margin:0}${css}</style></head><body>${slides}</body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const post of posts) {
    const html = post.slides.map((s, i) => slideHtml(post, s, i)).join("");
    await page.setContent(doc(html), { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const over = await page.evaluate(() => [...document.querySelectorAll(".main")].map((m, i) => (m.scrollHeight > m.clientHeight + 2 ? i + 1 : 0)).filter(Boolean));
    const slides = await page.$$(".slide");
    if (post.carousel) {
      const dir = path.join(OUT, post.slug);
      fs.mkdirSync(dir, { recursive: true });
      for (const [i, el] of slides.entries()) await el.screenshot({ path: path.join(dir, `slide-${String(i + 1).padStart(2, "0")}.png`) });
      await page.pdf({ path: path.join(OUT, `${post.slug}.pdf`), width: "1080px", height: "1350px", printBackground: true });
    } else {
      await slides[0].screenshot({ path: path.join(OUT, `${post.slug}.png`) });
    }
    console.log(post.slug, post.style, post.carousel ? `carrossel ${slides.length}` : "imagem", over.length ? `OVERFLOW ${over}` : "ok");
  }
  await browser.close();
})();
