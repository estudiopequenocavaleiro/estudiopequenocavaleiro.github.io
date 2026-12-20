const highlight = document.getElementById('highlight');
const highlightImage = document.getElementById('image');
const highlightImageTrigger = document.getElementById('highlight-image-trigger');
const highlightCategory = document.getElementById('category');
const highlightTitle = document.getElementById('title');
const highlightDescription = document.getElementById('description');
const highlightButton = document.getElementById('link');
const highlightExplore = document.getElementById('highlight-explore');
const highlightCounter = document.getElementById('highlight-counter');
const highlightContent = document.querySelector('.highlight__content');
const cardsContainer = document.querySelector('.vitrine__cards-wrapper');
const dialog = document.getElementById('project-dialog');
let currentProjectIndex = 0;
let currentWorkIndex = null;
let transitionTimer;
let previousFocus;

function generateCards() {
    projects.forEach((project, index) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'vitrine__card';
        card.setAttribute('aria-label', `Explorar tema: ${project.title}`);
        card.innerHTML = `<img src="${project.thumbnail}" alt="" class="card__image" loading="lazy">
            <span class="card__overlay"><span class="card__category">${project.title}</span></span>`;
        card.addEventListener('click', () => selectProject(index));
        cardsContainer.appendChild(card);
    });
}

function renderHighlight() {
    const project = projects[currentProjectIndex];
    const work = currentWorkIndex === null ? null : worksByTheme[currentProjectIndex][currentWorkIndex];
    highlight.classList.toggle('is-exploring', Boolean(work));
    highlightImage.src = project.image;
    highlightImage.alt = work ? `${project.title}: ${work.title}` : project.title;
    highlightImageTrigger.hidden = !work;
    highlightExplore.hidden = !work;
    highlightCategory.textContent = project.title;
    highlightTitle.hidden = !work;
    highlightTitle.textContent = work?.title || '';
    highlightDescription.textContent = work?.summary || project.description;
    highlightButton.firstChild.textContent = work ? 'Conhecer serviço ' : 'Ver mais ';
    if (work) {
        highlightCounter.textContent = `${currentWorkIndex + 1} de ${worksByTheme[currentProjectIndex].length}`;
        highlightImageTrigger.setAttribute('aria-label', `Conhecer melhor: ${work.title}`);
    }
    [...cardsContainer.children].forEach((card, index) => {
        const active = index === currentProjectIndex;
        card.classList.toggle('vitrine__card--active', active);
        card.setAttribute('aria-pressed', String(active));
    });
}

function changeHighlight(callback) {
    clearTimeout(transitionTimer);
    highlightImage.classList.add('transitioning');
    highlightContent.classList.add('transitioning');
    transitionTimer = setTimeout(() => {
        callback();
        renderHighlight();
        highlightImage.classList.remove('transitioning');
        highlightContent.classList.remove('transitioning');
    }, 180);
}

function selectProject(index) {
    if (index === currentProjectIndex && currentWorkIndex === null) return;
    changeHighlight(() => { currentProjectIndex = index; currentWorkIndex = null; });
}

function showWorks() {
    if (currentWorkIndex === null) changeHighlight(() => { currentWorkIndex = 0; });
    else openDetails();
}

function moveWork(direction) {
    const count = worksByTheme[currentProjectIndex].length;
    changeHighlight(() => { currentWorkIndex = (currentWorkIndex + direction + count) % count; });
}

function openDetails() {
    const work = worksByTheme[currentProjectIndex][currentWorkIndex];
    if (!work) return;
    previousFocus = document.activeElement;
    document.getElementById('project-dialog-eyebrow').textContent = `${projects[currentProjectIndex].title} · SERVIÇO`;
    document.getElementById('project-dialog-title').textContent = work.title;
    document.getElementById('project-dialog-lead').textContent = work.summary;
    const dialogImage = document.getElementById('project-dialog-image');
    dialogImage.src = projects[currentProjectIndex].image;
    dialogImage.alt = `${projects[currentProjectIndex].title}: ${work.title}`;
    const text = document.getElementById('project-dialog-text');
    text.replaceChildren(...work.text.map(paragraph => {
        const element = document.createElement('p');
        element.textContent = paragraph;
        return element;
    }));
    const relatedSection = dialog.querySelector('.project-dialog__related');
    const hasLinks = work.related.some(item => typeof item === 'object' && item.href);
    const isDigitalTools = work.title === 'Ferramentas digitais';
    relatedSection.querySelector('h3').textContent = isDigitalTools ? 'Conheça as ferramentas' : hasLinks ? 'Explore os workshops' : 'Projetos relacionados';
    relatedSection.querySelector('p').textContent = isDigitalTools
        ? 'Experimente o Laboratório do PC no navegador ou baixe o Contracena no GitHub.'
        : hasLinks
            ? 'Conheça o programa de cada oficina e escolha o tema que faz sentido para o seu grupo.'
            : 'Uma seleção para conhecer aplicações deste serviço. Os projetos detalhados serão adicionados aos poucos.';
    const relatedGrid = document.getElementById('project-dialog-related-grid');
    relatedGrid.classList.toggle('project-dialog__related-grid--links', hasLinks);
    relatedGrid.replaceChildren(...work.related.map(item => {
        const linked = typeof item === 'object' && item.href;
        const card = document.createElement(linked ? 'a' : 'article');
        card.className = `project-dialog__related-card${linked ? ' project-dialog__related-card--link' : ''}`;
        if (linked) {
            card.href = item.href;
            card.target = '_blank';
            card.rel = 'noopener noreferrer';
            card.setAttribute('aria-label', `${item.action || `Conhecer ${item.name}`}: ${item.name} (abre em nova aba)`);
        }
        const title = document.createElement('h4');
        title.textContent = linked ? item.name : item;
        if (linked) {
            const content = document.createElement('div');
            content.className = 'project-dialog__related-content';
            content.append(title);
            if (item.description) {
                const description = document.createElement('p');
                description.textContent = item.description;
                content.append(description);
            }
            if (item.action) {
                const action = document.createElement('span');
                action.className = 'project-dialog__related-action';
                action.textContent = item.action;
                content.append(action);
            }
            const arrow = document.createElement('span');
            arrow.className = 'project-dialog__related-arrow';
            arrow.textContent = '↗';
            arrow.setAttribute('aria-hidden', 'true');
            card.append(content, arrow);
        } else {
            const image = document.createElement('div');
            image.className = 'project-dialog__related-image';
            image.textContent = 'EM BREVE';
            image.setAttribute('aria-hidden', 'true');
            card.append(image, title);
        }
        return card;
    }));
    dialog.querySelector('.project-dialog__scroll').scrollTop = 0;
    dialog.showModal();
}

document.addEventListener('DOMContentLoaded', () => {
    generateCards();
    renderHighlight();
    highlightButton.addEventListener('click', showWorks);
    highlightImageTrigger.addEventListener('click', openDetails);
    document.getElementById('highlight-back').addEventListener('click', () => changeHighlight(() => { currentWorkIndex = null; }));
    document.getElementById('highlight-prev').addEventListener('click', () => moveWork(-1));
    document.getElementById('highlight-next').addEventListener('click', () => moveWork(1));
    document.getElementById('project-dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => previousFocus?.focus({ preventScroll: true }));
});
