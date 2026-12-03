// Acrescente novos artigos aqui. A composição inicial permanece no HTML.
const additionalPosts = [
    {
        title: 'Renderizando o Futuro',
        category: 'Manifesto de pesquisa · Audiovisual',
        excerpt: 'Quando o realismo ameaça encolher a magia, por que não deixar a animação assumir a direção? Um convite para imaginar outros caminhos para mundos digitais.',
        date: '2026-11-21',
        dateLabel: '21 de novembro de 2026',
        href: 'artigos/renderizando-o-futuro-manifesto/index.html',
        image: 'artigos/renderizando-o-futuro-manifesto/images/manifesto-hp-capa.png',
        imageAlt: 'Dois personagens mágicos se enfrentam em meio às ruínas de um castelo'
    }
].sort((a, b) => b.date.localeCompare(a.date));

const loadMoreButton = document.querySelector('#load-more-posts');
const morePosts = document.querySelector('#more-posts');
const postsPerBatch = 5;
let nextPost = 0;

// Os artigos da abertura podem completar o último bloco sem duplicar seus dados.
const initialPosts = [...document.querySelectorAll('#main .featured-article, #main .article-card, #main .horizontal-article')]
    .map((article) => {
        const title = article.querySelector('.featured-article-title, .article-card-title, .horizontal-article-title');
        const excerpt = article.querySelector('.featured-article-excerpt, .article-card-excerpt, .horizontal-article-excerpt');
        const date = article.querySelector('time');
        const image = article.querySelector('img:not(.author-avatar__image)');
        const link = article.querySelector('.featured-article-title a, .article-card-link, .horizontal-article-link');
        return {
            title: title.textContent.trim(),
            category: article.querySelector('.article-category').textContent.trim(),
            excerpt: excerpt.textContent.trim(),
            date: date.dateTime,
            dateLabel: date.textContent.trim(),
            href: link.getAttribute('href'),
            image: image.getAttribute('src'),
            imageAlt: image.getAttribute('alt')
        };
    })
    .sort((a, b) => b.date.localeCompare(a.date));

function authorInfo(post, inline = false) {
    return `<div class="author-info${inline ? ' author-info-inline' : ''}">
        <div class="author-avatar"><img class="author-avatar__image" src="images/LogoEstudioSFBranco.png" alt=""></div>
        <div class="author-meta">
            <span class="author-name">Estúdio Pequeno Cavaleiro</span>
            <time class="author-date" datetime="${post.date}">${post.dateLabel}</time>
        </div>
    </div>`;
}

function featuredPost(post) {
    return `<article class="featured-article">
        <span class="article-category">${post.category}</span>
        <div class="featured-article-head">
            <h2 class="featured-article-title"><a href="${post.href}">${post.title}</a></h2>
            ${authorInfo(post, true)}
        </div>
        <a href="${post.href}" class="featured-article-image" aria-label="Ler ${post.title}">
            <img src="${post.image}" alt="${post.imageAlt}" loading="lazy">
        </a>
        <p class="featured-article-excerpt">${post.excerpt}</p>
        <a class="featured-article-read" href="${post.href}">Ler artigo <span aria-hidden="true">→</span></a>
    </article>`;
}

function articleCard(post) {
    return `<article class="article-card">
        <a href="${post.href}" class="article-card-link">
            <div class="article-card-image"><img src="${post.image}" alt="${post.imageAlt}" loading="lazy"></div>
            <div class="article-card-body">
                <span class="article-category">${post.category}</span>
                <h3 class="article-card-title">${post.title}</h3>
                <p class="article-card-excerpt">${post.excerpt}</p>
                ${authorInfo(post)}
            </div>
        </a>
    </article>`;
}

function loadPosts() {
    const newPosts = additionalPosts.slice(nextPost, nextPost + postsPerBatch);
    if (!newPosts.length) return;
    nextPost += newPosts.length;

    const filler = nextPost === additionalPosts.length && newPosts.length > 1 && newPosts.length < 4
        ? initialPosts.slice(0, 4 - newPosts.length)
        : [];
    const batch = [...newPosts, ...filler];
    const group = document.createElement('section');
    group.className = 'post-group';
    const smallerPosts = batch.slice(1);
    group.innerHTML = featuredPost(batch[0]) + (smallerPosts.length
        ? `<header class="major related-articles-header"><h3>Publicações relacionadas</h3></header>
            <div class="articles-grid${smallerPosts.length === 4 ? ' articles-grid--four' : ''}">${smallerPosts.map(articleCard).join('')}</div>`
        : '');
    morePosts.append(group);
    loadMoreButton.parentElement.hidden = nextPost >= additionalPosts.length;
}

loadMoreButton.parentElement.hidden = additionalPosts.length === 0;
loadMoreButton.addEventListener('click', loadPosts);
