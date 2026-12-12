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

function figure(name, caption, alt = '') {
  const cap = `<figcaption>${marked.parseInline(caption)}</figcaption>`;
  if (name === 'franquias_europa_2025.png') return `<figure class="essay-figure data-figure" aria-labelledby="fig-franquias-title"><div class="figure-label">Dado para olhar de perto</div><h3 id="fig-franquias-title">As franquias entre os maiores públicos europeus</h3><p class="figure-deck">Dos 20 filmes mais vistos nos cinemas europeus em 2025, 16 pertenciam a franquias.</p><div class="franchise-bar" role="img" aria-label="16 filmes de franquias e 4 outros entre os 20 de maior público"><span class="franchise-bar__franchise"></span><span class="franchise-bar__other"></span></div><div class="franchise-key"><span><i class="key-orange"></i>16 de franquias</span><span><i class="key-gray"></i>4 outros</span></div><p class="figure-emphasis">Os 20 títulos reuniram 35% das entradas europeias.</p>${cap}</figure>`;
  if (name === 'caminhos_performance.png') return `<figure class="essay-figure diagram-figure" aria-labelledby="fig-performance-title"><div class="figure-label">Mapa de processos</div><h3 id="fig-performance-title">A performance chega por caminhos diferentes</h3><div class="process-grid"><div><span>Voz</span><span>Animação quadro a quadro</span><strong>Personagem</strong></div><div><span>Atuação filmada como referência</span><span>Interpretação dos animadores</span><strong>Personagem</strong></div><div><span>Captura de performance</span><span>Seleção e refinamento</span><strong>Personagem</strong></div></div>${cap}</figure>`;
  if (name === 'camadas_mundo.png') return `<figure class="essay-figure diagram-figure" aria-labelledby="fig-mundo-title"><div class="figure-label">Um modelo para experimentar</div><h3 id="fig-mundo-title">Quatro camadas de um mundo persistente</h3><ol class="world-layers"><li><strong>Sentido</strong><span>Por que vale voltar a esse universo?</span></li><li><strong>Regras</strong><span>O que é possível e o que tem consequência?</span></li><li><strong>Representação</strong><span>Como vemos e ouvimos pessoas, lugares e ações?</span></li><li><strong>Produção</strong><span>Como guardar, adaptar e continuar o trabalho?</span></li></ol>${cap}</figure>`;
  if (name === 'custos_producao.png') {
    const dates = {
      arcane: ['out/2019', 'https://www.youtube.com/watch?v=IA-v_LB3Qpc', 'nov/2024', 'https://www.netflix.com/tudum/articles/arcane-season-2-release-date-photos', '≈5,1 anos'],
      valerian: ['jun/2012', 'https://www.slashfilm.com/521898/luc-besson-adds-tommy-lee-jones-comedy-malavita-sets-adaptation-french-comic-valerian/', 'jul/2017', 'https://en.unifrance.org/movie/40897/valerian-and-the-city-of-a-thousand-planets', '≈5,1 anos'],
      madame: ['set/2019', 'https://www.comingsoon.net/movies/news/1101819-sony-developing-madame-web-movie-from-morbius-screenwriters', 'fev/2024', 'https://www.the-numbers.com/movie/Madame-Web-%282024%29', '≈4,4 anos'],
      spiderverse: ['nov/2018', 'https://www.yahoo.com/entertainment/sony-developing-spider-man-spider-200747572.html', 'jun/2023', 'https://www.the-numbers.com/movie/Spider-Man-Across-the-Spider-Verse-%282023%29', '≈4,6 anos'],
      puss: ['jun/2014', 'https://www.firstshowing.net/2014/dreamworks-animation-dates-the-croods-puss-in-boots-sequels/', 'dez/2022', 'https://www.the-numbers.com/movie/Puss-in-Boots-The-Last-Wish-%282022%29', '≈8,5 anos'],
      snow: ['out/2016', 'https://www.theguardian.com/film/2016/oct/31/snow-white-disney-live-action', 'mar/2025', 'https://movies.disney.com/snow-white-2025', '≈8,4 anos'],
    };
    const groups = [
      ['O Preço da Utopia', '18 episódios animados e um longa com atores e CG', [
        ['Arcane · 2 temporadas', '≈12 h · 18 episódios', 150, 188, '~150–188', 'animation', dates.arcane],
        ['Valerian e a Cidade dos Mil Planetas', '2 h 09 min', 180, 180, '180', 'live', dates.valerian],
      ]],
      ['Heróis em universos conhecidos', 'Filmes distintos; orçamento de Spider-Verse diverge entre fontes', [
        ['Madame Web', '1 h 56 min', 80, 80, '80', 'live', dates.madame],
        ['Across the Spider-Verse', '2 h 20 min', 100, 150, '100–150', 'animation', dates.spiderverse],
      ]],
      ['Fantasia para outra geração', 'Uma continuação animada e uma refilmagem com atores e CG', [
        ['O Gato de Botas 2', '1 h 42 min', 110, 110, '110', 'animation', dates.puss],
        ['Branca de Neve', '1 h 49 min', 269.4, 269.4, '269,4', 'live', dates.snow],
      ]],
    ];
    const window = ([start, startUrl, end, endUrl, years]) => `<small class="cost-row__window"><a href="${startUrl}" target="_blank" rel="noopener noreferrer">${start}</a> → <a href="${endUrl}" target="_blank" rel="noopener noreferrer">${end}</a> · ${years}</small>`;
    const body = groups.map(([heading, note, rows]) => `<section class="cost-group"><h4>${heading}</h4><p>${note}</p>${rows.map(([label, duration, min, max, value, type, dates]) => `<div class="cost-row"><span class="cost-row__name">${label}<small class="cost-row__duration">${duration}</small>${window(dates)}</span><span class="cost-row__track"><i class="cost-row__bar cost-row__bar--${type}${min !== max ? ' cost-row__bar--range' : ''}" style="--bar:${max / 300 * 100}%;--solid:${min / max * 100}%"></i></span><strong class="cost-row__value">${value}</strong></div>`).join('')}</section>`).join('');
    return `<figure class="essay-figure cost-figure" aria-labelledby="fig-custos-title"><div class="figure-label">Três aproximações, nenhuma sentença</div><h3 id="fig-custos-title">Quanto custa imaginar?</h3><p class="figure-deck">Custos de produção em milhões de dólares, duração final em horas e intervalo do primeiro registro público à estreia. Todas as barras usam a mesma escala, até US$ 300 milhões.</p><div class="cost-legend"><span><i class="key-orange"></i>Animação</span><span><i class="key-gray"></i>Obra com atores e CG</span><span>Faixa clara = estimativas divergentes ou inferidas</span></div>${body}${cap}</figure>`;
  }
  if (name === 'do_jogo_para_a_serie.svg') return `<figure class="essay-figure"><picture><source media="(max-width: 540px)" srcset="figuras/do_jogo_para_a_serie_mobile.svg"><img src="figuras/${escapeHtml(name)}" alt="${escapeHtml(alt)}"></picture>${cap}</figure>`;
  return `<figure class="essay-figure"><img src="figuras/${escapeHtml(name)}" alt="${escapeHtml(alt)}">${cap}</figure>`;
}

function renderMarkdown(s) {
  s=s.replace(/!\[([^\]]+)\]\(figuras\/([^\)]+)\)\n\n([^\n]+)/g,(_,alt,name,caption)=>figure(name,caption,alt));
  let html=marked.parse(s,{gfm:true});
  html=html.replace(/<p><strong>Para experimentar:<\/strong>/g,'<p class="exercise"><strong>Para experimentar:</strong>');
  html=html.replace(/<p><strong>Na tela — ([^<]+):<\/strong>/g,'<p class="watchlist"><strong>Na tela — $1:</strong>');
  html=html.replace(/<table>/g,'<p class="table-hint">Deslize para comparar todas as colunas →</p><div class="table-scroll" role="region" aria-label="Tabela comparativa" tabindex="0"><table>').replace(/<\/table>/g,'</table></div>');
  html=html.replace(/<a href="(https?:[^"]+)"/g,'<a href="$1" target="_blank" rel="noopener noreferrer"');
  return html;
}

const title='Renderizando o Futuro';
const subtitle='Quando o realismo ameaça encolher a magia, por que não deixar a animação assumir a direção?';
const firstChapter=md.search(/^# 1 /m);
const introStart=md.search(/^## /m);
const intro=md.slice(introStart,firstChapter).replace(/^## [^\n]*\n/,'').trim();
const rest=md.slice(firstChapter);
const sourceStart=rest.search(/^# Notas de pesquisa e leitura/m);
const chapterText=rest.slice(0,sourceStart);
const sourcesText=rest.slice(sourceStart).replace(/^# Notas de pesquisa e leitura\n/,'');
const chapterMatches=[...chapterText.matchAll(/^# (\d+) ([^\n]+)\n/gm)];
const chapters=chapterMatches.map((m,i)=>({number:Number(m[1]),name:m[2].trim(),content:chapterText.slice(m.index+m[0].length,i+1<chapterMatches.length?chapterMatches[i+1].index:chapterText.length).trim()}));
if(chapters.length!==10) throw Error(`Esperados 10 capítulos, encontrados ${chapters.length}`);
const toc=chapters.map(c=>`<li><a href="#cap-${c.number}"><span>${String(c.number).padStart(2,'0')}</span>${escapeHtml(c.name)}</a></li>`).join('');
const slotImages = {
  2: ['ImagemItem002.png', 'Bastidores de uma filmagem com ator, equipe e fundo verde'],
  4: ['ImagemItem004.png', 'Montagem de seis personagens com estilos visuais de fantasia distintos'],
  6: ['ImagemItem006.png', 'Ilustração de um pesquisador de magia escrevendo ao lado de uma coruja'],
  7: ['ImagemItem007.png', 'Ilustração de uma artista diante de uma criatura fantástica na floresta'],
};
function imageSlot(number) {
  const entry = slotImages[number];
  if (!entry) return '';
  const [name, alt] = entry;
  return `<figure class="image-slot image-slot--filled image-slot--item-${number}"><img src="images/${escapeHtml(name)}" alt="${escapeHtml(alt)}" loading="lazy"></figure>`;
}
const sectionHtml=chapters.map(c=>`<section class="essay-chapter" id="cap-${c.number}" aria-labelledby="title-${c.number}"><header class="chapter-heading"><span class="chapter-heading__number">${String(c.number).padStart(2,'0')}</span><h2 id="title-${c.number}">${escapeHtml(c.name)}</h2></header><div class="chapter-copy">${renderMarkdown(c.content)}${imageSlot(c.number)}</div></section>`).join('\n');
const sourcesHtml=renderMarkdown(sourcesText);
const html=`<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Um manifesto de pesquisa sobre animação, Harry Potter, mundos digitais e as possibilidades de quem quer criá-los.">
  <title>${title} | Estúdio Pequeno Cavaleiro</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../../css/tokens.css">
  <link rel="stylesheet" href="../../../css/site-shell.css">
  <link rel="stylesheet" href="../../../css/buttons.css">
  <link rel="stylesheet" href="ensaio.css">
  <link rel="stylesheet" href="../../css/anotacoes.css">
</head>
<body>
  <div class="reading-progress" aria-hidden="true"><span id="reading-progress-bar"></span></div>
  ${nav}
  <main id="inicio">
    <article class="essay">
      <header class="essay-hero">
        <div class="essay-hero__orbit" aria-hidden="true"><span></span><span></span><span></span></div>
        <p class="essay-kicker">Manifesto de pesquisa <span aria-hidden="true">·</span> Audiovisual e criação</p>
        <h1>${title}</h1>
        <p class="essay-deck">${subtitle}</p>
        <div class="essay-meta"><span>Estúdio Pequeno Cavaleiro</span><span aria-hidden="true">·</span><time datetime="2026-11-21">21 de novembro de 2026</time><span aria-hidden="true">·</span><span>Versão manifesto</span></div>
        <a class="essay-start" href="#texto">Começar a leitura <span aria-hidden="true">↓</span></a>
      </header>
      <figure class="essay-cover"><img src="images/manifesto-hp-capa.png" alt="Dois personagens mágicos se enfrentam em meio às ruínas de um castelo"></figure>
      <div class="essay-layout" id="texto">
        <aside class="essay-aside" aria-label="Navegação do ensaio"><div class="essay-aside__inner"><p>O percurso</p><ol class="essay-toc">${toc}</ol><a class="essay-aside__sources" href="#fontes">Fontes e notas</a></div></aside>
        <div class="essay-content">
          <details class="mobile-toc"><summary>Explorar os ${chapters.length} capítulos</summary><ol class="essay-toc">${toc}</ol></details>
          <section class="essay-intro" aria-label="Introdução">${renderMarkdown(intro)}</section>
          ${sectionHtml}
          <section class="essay-next" aria-label="Continue a explorar"><p>Qual é o seu “por que não?”</p><div><a href="../../../aprender/index.html">Explore os cursos</a><a href="../../../recursos/index.html">Veja os recursos do estúdio</a></div></section>
          <section class="essay-sources" id="fontes" aria-labelledby="sources-title"><h2 id="sources-title">Notas de pesquisa e fontes</h2><details><summary>Consultar as fontes usadas neste ensaio</summary>${sourcesHtml}</details></section>
        </div>
      </div>
      <footer class="essay-footer"><a href="../renderizando-o-futuro/index.html">Comparar com a primeira versão</a><a href="../../index.html">Voltar para Conteúdo</a><a href="#inicio">Voltar ao início</a></footer>
    </article>
  </main>
  ${footer}
  <script src="../../../js/footer.js" defer></script>
  <script src="ensaio.js" defer></script>
  <script src="../../js/anotacoes.js" defer></script>
</body>
</html>`;
fs.writeFileSync(path.join(here,'index.html'),html);
console.log('Página criada com',chapters.length,'capítulos e',html.length,'caracteres.');
