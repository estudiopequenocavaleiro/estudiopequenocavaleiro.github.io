import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { marked } = require('C:/Users/endry/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/marked');
const here = path.dirname(fileURLToPath(import.meta.url));
const md = fs.readFileSync(path.join(here, 'manuscrito.md'), 'utf8').replace(/\r\n/g, '\n');
const template = fs.readFileSync(path.join(here, '..', 'primeiras-oportunidades-3d', 'index.html'), 'utf8');
const nav = template.slice(template.indexOf('<header class="nav">'), template.indexOf('</header>') + 9);
const footer = template.slice(template.indexOf('<footer class="footer" id="sobre">'), template.indexOf('<script src="../../../js/footer.js"'));

function escapeHtml(s) { return s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

function figure(name, caption) {
  const cap = `<figcaption>${marked.parseInline(caption)}</figcaption>`;
  if (name === 'franquias_europa_2025.png') return `<figure class="essay-figure data-figure" aria-labelledby="fig-franquias-title"><div class="figure-label">Dado para olhar de perto</div><h3 id="fig-franquias-title">As franquias entre os maiores públicos europeus</h3><p class="figure-deck">Dos 20 filmes mais vistos nos cinemas europeus em 2025, 16 pertenciam a franquias.</p><div class="franchise-bar" role="img" aria-label="16 filmes de franquias e 4 outros entre os 20 de maior público"><span class="franchise-bar__franchise"></span><span class="franchise-bar__other"></span></div><div class="franchise-key"><span><i class="key-orange"></i>16 de franquias</span><span><i class="key-gray"></i>4 outros</span></div><p class="figure-emphasis">Os 20 títulos reuniram 35% das entradas europeias.</p>${cap}</figure>`;
  if (name === 'caminhos_performance.png') return `<figure class="essay-figure diagram-figure" aria-labelledby="fig-performance-title"><div class="figure-label">Mapa de processos</div><h3 id="fig-performance-title">A performance chega por caminhos diferentes</h3><div class="process-grid"><div><span>Voz</span><span>Animação quadro a quadro</span><strong>Personagem</strong></div><div><span>Atuação filmada como referência</span><span>Interpretação dos animadores</span><strong>Personagem</strong></div><div><span>Captura de performance</span><span>Seleção e refinamento</span><strong>Personagem</strong></div></div>${cap}</figure>`;
  if (name === 'camadas_mundo.png') return `<figure class="essay-figure diagram-figure" aria-labelledby="fig-mundo-title"><div class="figure-label">Um modelo para experimentar</div><h3 id="fig-mundo-title">Quatro camadas de um mundo persistente</h3><ol class="world-layers"><li><strong>Sentido</strong><span>Por que vale voltar a esse universo?</span></li><li><strong>Regras</strong><span>O que é possível e o que tem consequência?</span></li><li><strong>Representação</strong><span>Como vemos e ouvimos pessoas, lugares e ações?</span></li><li><strong>Produção</strong><span>Como guardar, adaptar e continuar o trabalho?</span></li></ol>${cap}</figure>`;
  if (name === 'orcamentos_bilheterias.png') {
    const rows = [
      ['Fast X',340,727.7,'340','727,7'],
      ['Madame Web',80,100.3,'80','100,3'],
      ['Across the Spider-Verse',150,690.8,'100 a 150','690,8'],
      ['O Gato de Botas 2',110,486.2,'110','486,2'],
      ['Branca de Neve',269.4,205.7,'269,4','205,7'],
    ];
    const bars=rows.map(([label,budget,gross,bText,gText])=>`<div class="budget-row"><div class="budget-row__title">${label}</div><div class="budget-pair"><div class="budget-track"><span class="budget-bar budget-bar--cost${label==='Across the Spider-Verse'?' budget-bar--range':''}" style="--bar:${budget/800*100}%"></span><span class="budget-value">${bText}</span></div><div class="budget-track"><span class="budget-bar budget-bar--gross" style="--bar:${gross/800*100}%"></span><span class="budget-value">${gText}</span></div></div></div>`).join('');
    return `<figure class="essay-figure data-figure" aria-labelledby="fig-orcamento-title"><div class="figure-label">Comparação com limites</div><h3 id="fig-orcamento-title">Custo publicado e bilheteria bruta</h3><p class="figure-deck">Cinco filmes, valores em milhões de dólares. A faixa de <em>Across the Spider-Verse</em> representa duas estimativas publicadas.</p><div class="budget-legend"><span><i class="key-orange"></i>Custo de produção publicado</span><span><i class="key-gray"></i>Bilheteria mundial bruta</span></div><div class="budget-chart">${bars}</div>${cap}</figure>`;
  }
  return `<figure class="essay-figure"><img src="figuras/${escapeHtml(name)}" alt="">${cap}</figure>`;
}

function renderMarkdown(s) {
  s=s.replace(/!\[([^\]]+)\]\(figuras\/([^\)]+)\)\n\n([^\n]+)/g,(_,alt,name,caption)=>figure(name,caption));
  let html=marked.parse(s,{gfm:true});
  html=html.replace(/<p><strong>Para experimentar:<\/strong>/g,'<p class="exercise"><strong>Para experimentar:</strong>');
  html=html.replace(/<table>/g,'<div class="table-scroll" role="region" aria-label="Tabela comparativa" tabindex="0"><table>').replace(/<\/table>/g,'</table></div>');
  html=html.replace(/<a href="(https?:[^"]+)"/g,'<a href="$1" target="_blank" rel="noopener noreferrer"');
  return html;
}

const title='Renderizando o Futuro';
const subtitle='Pesquisa e reflexão sobre animação, mundos digitais e criação independente';
const firstChapter=md.search(/^# 1 /m);
const intro=md.slice(md.indexOf('## Pesquisa e reflexão'),firstChapter).replace(/^## Pesquisa e reflexão[^\n]*\n/,'').trim();
const rest=md.slice(firstChapter);
const sourceStart=rest.search(/^# Notas de pesquisa e leitura/m);
const chapterText=rest.slice(0,sourceStart);
const sourcesText=rest.slice(sourceStart).replace(/^# Notas de pesquisa e leitura\n/,'');
const chapterMatches=[...chapterText.matchAll(/^# (\d+) ([^\n]+)\n/gm)];
const chapters=chapterMatches.map((m,i)=>({number:Number(m[1]),name:m[2].trim(),content:chapterText.slice(m.index+m[0].length,i+1<chapterMatches.length?chapterMatches[i+1].index:chapterText.length).trim()}));
if(chapters.length!==11) throw Error(`Esperados 11 capítulos, encontrados ${chapters.length}`);
const toc=chapters.map(c=>`<li><a href="#cap-${c.number}"><span>${String(c.number).padStart(2,'0')}</span>${escapeHtml(c.name)}</a></li>`).join('');
const sectionHtml=chapters.map(c=>`<section class="essay-chapter" id="cap-${c.number}" aria-labelledby="title-${c.number}"><header class="chapter-heading"><span class="chapter-heading__number">${String(c.number).padStart(2,'0')}</span><h2 id="title-${c.number}">${escapeHtml(c.name)}</h2></header><div class="chapter-copy">${renderMarkdown(c.content)}${[2,4,6].includes(c.number)?`<figure class="image-slot"><div class="image-slot__icon" aria-hidden="true">✦</div><figcaption>${c.number===2?'Imagem sugerida: três interpretações autorais de uma mesma cena em estilos visuais diferentes.':c.number===4?'Imagem sugerida: seleção comentada de quadros de Fortiche, Blue Spirit e Mikros, com créditos e permissões verificados antes da publicação.':'Imagem sugerida: bastidor oficial da série ou ilustração autoral de uma escola de magia original para comparar espaço físico e espaço digital.'}</figcaption></figure>`:''}</div></section>`).join('\n');
const sourcesHtml=renderMarkdown(sourcesText);
const html=`<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Uma pesquisa de fã sobre Harry Potter, animação, construção de mundos e as possibilidades de pequenos criadores no audiovisual.">
  <title>${title} | Estúdio Pequeno Cavaleiro</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../../css/tokens.css">
  <link rel="stylesheet" href="../../../css/site-shell.css">
  <link rel="stylesheet" href="../../../css/buttons.css">
  <link rel="stylesheet" href="ensaio.css">
</head>
<body>
  <div class="reading-progress" aria-hidden="true"><span id="reading-progress-bar"></span></div>
  ${nav}
  <main id="inicio">
    <article class="essay">
      <header class="essay-hero">
        <div class="essay-hero__orbit" aria-hidden="true"><span></span><span></span><span></span></div>
        <p class="essay-kicker">Ensaio de pesquisa <span aria-hidden="true">·</span> Audiovisual e criação</p>
        <h1>${title}</h1>
        <p class="essay-deck">${subtitle}</p>
        <div class="essay-meta"><span>Estúdio Pequeno Cavaleiro</span><span aria-hidden="true">·</span><time datetime="2026-11-20">20 de novembro de 2026</time><span aria-hidden="true">·</span><span>Leitura longa</span></div>
        <a class="essay-start" href="#texto">Começar a leitura <span aria-hidden="true">↓</span></a>
      </header>
      <div class="essay-layout" id="texto">
        <aside class="essay-aside" aria-label="Navegação do ensaio"><div class="essay-aside__inner"><p>O percurso</p><ol class="essay-toc">${toc}</ol><a class="essay-aside__sources" href="#fontes">Fontes e notas</a></div></aside>
        <div class="essay-content">
          <details class="mobile-toc"><summary>Explorar os 11 capítulos</summary><ol class="essay-toc">${toc}</ol></details>
          <section class="essay-intro" aria-label="Introdução">${renderMarkdown(intro)}</section>
          ${sectionHtml}
          <section class="essay-next" aria-label="Continue a explorar"><p>Uma pergunta pode virar um primeiro teste.</p><div><a href="../../../aprender/index.html">Explore os cursos</a><a href="../../../recursos/index.html">Veja os recursos do estúdio</a></div></section>
          <section class="essay-sources" id="fontes" aria-labelledby="sources-title"><h2 id="sources-title">Notas de pesquisa e fontes</h2><details><summary>Consultar as fontes usadas neste ensaio</summary>${sourcesHtml}</details></section>
        </div>
      </div>
      <footer class="essay-footer"><a href="../../index.html">Voltar para Conteúdo</a><a href="#inicio">Voltar ao início</a></footer>
    </article>
  </main>
  ${footer}
  <script src="../../../js/footer.js" defer></script>
  <script src="ensaio.js" defer></script>
</body>
</html>`;
fs.writeFileSync(path.join(here,'index.html'),html);
console.log('Página criada com',chapters.length,'capítulos e',html.length,'caracteres.');
