/* =========================================================
   Portfólio Editorial — Mosaico Infinito
   script.js
   =========================================================
   - Renderiza o mosaico a partir de um array de projetos
   - Blocos inteiros alternam com pares empilhados de trabalhos e fotos de eventos
   - Os pares de fotos usam largura proporcional ao formato 4:3
   - Cada trabalho aparece uma vez por volta, em outra posição na volta seguinte
   - A próxima sequência é criada fora da tela para manter o movimento contínuo
   ========================================================= */

(function () {
    'use strict';

    /* ---------- 1. FONTE DE DADOS ----------
       Trabalhos dos alunos e registros de aulas e eventos.
       Para vídeos, usamos um quadro do próprio arquivo como prévia. */
    const projects = [
        { title: 'FOXY',             category: 'ALUNO · VINICIUS VIDAL',      image: 'images/Alunos/Foxy_Vinicius_Vidal.png', portfolio: 'https://x.com/SnakeTeeth12' },
        { title: 'LAGARTO ARQUEIRO', category: 'ALUNA · SILVIA SUGIURA',      image: 'images/Alunos/Lagarto_Arqueiro_Silvia_Sugiura.png',                 url: '#' },
        { title: 'INCUBADORA',       category: 'ALUNO · RAFAEL CANI',         video: 'images/Alunos/Videos/Incubadora_Rafael_Cani.mp4',                  url: '#' },
        { title: 'PICKETT',          category: 'ALUNA · GABRIELLE FERNANDES', image: 'images/Alunos/Pickett_Render_Gabrielle_Fernandes.jpg', portfolio: 'https://www.instagram.com/gabzzart/' },
        { title: 'COMIC FAROESTE',   category: 'ALUNO · GABRIEL ABRÃO',       image: 'images/Alunos/Comic_Faroeste_Gabriel_Abrao.png',                   url: '#' },
        { title: 'VASO ANTIGO',      category: 'ALUNO · GABRIEL APOLINÁRIO',  image: 'images/Alunos/Vaso_Antigo_Gabriel_Apolinario.png', portfolio: 'https://www.instagram.com/apolinario_3d/' },
        { title: 'SAMURAI',          category: 'ALUNO · CASSIANO NETO',       video: 'images/Alunos/Videos/Samurai_Cassiano_Neto.mp4', portfolio: 'https://www.instagram.com/cassianoneto3d/' },
        { title: 'TEMPLO OBSIDIANA', category: 'ALUNO · RAPHAEL SETS',       image: 'images/Alunos/Templo-Obsidiana_Raphael_Sets.png', portfolio: 'https://www.instagram.com/unydimension.studio/' },
        { title: 'CARRO DOCE',       category: 'ALUNA · GABI PAIVA',         image: 'images/Alunos/Carro_Doce_Gabrielle_Jaccomo.jpg', portfolio: 'https://www.instagram.com/gabi.paiva3d/' },
        { title: 'PC',               category: 'ALUNO · GABRIEL APOLINÁRIO',  image: 'images/Alunos/PC_Gabriel_Apolinario.png', portfolio: 'https://www.instagram.com/apolinario_3d/' },
        { title: 'VARINHA HP',       category: 'ALUNO · SÉRGIO KETES',        image: 'images/Alunos/Varinha_HP_Sergio_Ketes.png', portfolio: 'https://www.instagram.com/sgk3d/' },
        { title: 'AFROFUTURISTA',    category: 'ALUNO · WELISON SANTOS',      image: 'images/Alunos/Mulher_Afrofuturista_Welison_Santos.png', portfolio: 'https://www.instagram.com/anima.studiodesign/' },
        { title: 'DE OLHO NA NATUREZA', category: 'ALUNO · LEANDRO JHEISON', video: 'images/Alunos/Videos/De_Olho_Na_Natureza_Leandro_Jheison.mp4', portfolio: 'https://www.instagram.com/23jheison/' },
        { title: 'MECHA', category: 'ALUNO · DANIEL GALEGO', video: 'images/Alunos/Videos/Mecha_Daniel_Galego.mp4', portrait: true, portfolio: 'https://www.instagram.com/dias.blend/' },
        { title: 'O DUELO DAS MÁSCARAS', category: 'ALUNO · HILDER LOPES', video: 'images/Alunos/Videos/O_Duelo_Das_Mascaras_Hilder_Lopes.mp4', portfolio: 'https://www.instagram.com/hildio_o/' },
        { title: 'O PARQUE ASSOMBRADO', category: 'ALUNO · FÁBIO GUGEL', video: 'images/Alunos/Videos/O_Parque_Assombrado_Fabio_Gugel.mp4', portfolio: 'https://www.instagram.com/fabio.gugel/' },
        { title: 'EMPRÉSTIMO', category: 'ALUNO · ANDRÉ RAMOS', video: 'images/Alunos/Videos/Emprestimo_Andre_Ramos.mp4', portfolio: 'https://www.artstation.com/artwork/RqDORO' },
        { title: 'EVENTO 2025', category: 'AULAS E EVENTOS', image: 'images/Eventos/Evento_2025.jpg' },
        { title: 'EVENTO 2026', category: 'AULAS E EVENTOS', image: 'images/Eventos/Evento_2026_1.jpg' },
        { title: 'EVENTO 2026', category: 'AULAS E EVENTOS', image: 'images/Eventos/Evento_2026_3.jpg' },
        { title: 'TURMA 2023', category: 'AULAS E TREINAMENTOS', image: 'images/Eventos/Turma_2023.jpg' },
        { title: 'TURMA 2024', category: 'AULAS E TREINAMENTOS', image: 'images/Eventos/Turma_2024.jpg' },
        { title: 'TURMA 2024', category: 'AULAS E TREINAMENTOS', image: 'images/Eventos/Turma_2024_02.jpg' },
        { title: 'TURMA 2025', category: 'AULAS E TREINAMENTOS', image: 'images/Eventos/Turma_2025_01.jpg' },
        { title: 'TURMA 2025', category: 'AULAS E TREINAMENTOS', image: 'images/Eventos/Turma_2025_02.jpg' },
        { title: 'TURMA 2026', category: 'AULAS E TREINAMENTOS', image: 'images/Eventos/Turma_2026_01.jpg' },
        { title: 'TURMA 2026', category: 'AULAS E TREINAMENTOS', image: 'images/Eventos/Turma_2026_02.jpg' },
        { title: 'MAKER FAIRE 2026', category: 'EVENTO · ESTÚDIO PEQUENO CAVALEIRO', video: 'images/Eventos/videos/Evento_2026_MakerFaire.mp4', portrait: true, narrow: true }
    ];

    /* ---------- 2. FUNÇÃO: cria bloco com 1 mídia (100% altura) ---------- */
    function mediaHTML(p) {
        if (p.video) {
            return `<video src="${p.video}" muted loop playsinline preload="metadata" aria-label="${p.title}"></video><span class="m-tile__video-badge" aria-hidden="true">▶</span>`;
        }
        return `<img src="${p.image}" alt="${p.title}" loading="lazy">`;
    }

    function setupVideoPreview(video, tile) {
        let previewTime = 0;

        // Busca um quadro do próprio vídeo para não exibir a foto de outro trabalho.
        video.addEventListener('loadedmetadata', () => {
            if (Number.isFinite(video.duration) && video.duration > 0) {
                previewTime = Math.min(0.5, video.duration / 4);
                video.currentTime = previewTime;
            }
        }, { once: true });

        tile.addEventListener('mouseenter', () => video.play().catch(() => {}));
        tile.addEventListener('mouseleave', () => {
            video.pause();
            video.currentTime = previewTime;
        });
    }

    function buildSingleBlock(p, projectIndex, landscape = false) {
        const block = document.createElement('button');
        block.type = 'button';
        block.className = `m-block m-block--single${landscape ? ' m-block--wide-photo' : ''}${p.portrait ? ' m-block--portrait-video' : ''}${p.narrow ? ' m-block--narrow-video' : ''}`;
        block.dataset.projectIndex = projectIndex;
        block.setAttribute('aria-label', `Ampliar ${p.video ? 'vídeo' : 'imagem'}: ${p.title} — ${p.category}`);
        block.innerHTML = `
            ${mediaHTML(p)}
            <div class="m-tile__meta">
                <p class="m-tile__title">${p.title}</p>
                <p class="m-tile__category">${p.category}</p>
            </div>
        `;
        if (p.video) {
            setupVideoPreview(block.querySelector('video'), block);
        }
        return block;
    }

    /* ---------- 3. FUNÇÃO: cria bloco com 2 mídias (50% + 50%) ---------- */
    function buildDoubleBlock(first, second, variant) {
        const block = document.createElement('div');
        block.className = variant === 'landscape'
            ? 'm-block m-block--double m-block--landscape'
            : `m-block m-block--double is-wide-${variant}`;
        block.innerHTML = [first, second].map(projectIndex => {
            const p = projects[projectIndex];
            return `
            <button class="m-tile" type="button" data-project-index="${projectIndex}" aria-label="Ampliar ${p.video ? 'vídeo' : 'imagem'}: ${p.title} — ${p.category}">
                ${mediaHTML(p)}
                <div class="m-tile__meta">
                    <p class="m-tile__title">${p.title}</p>
                    <p class="m-tile__category">${p.category}</p>
                </div>
            </button>`;
        }).join('');
        block.querySelectorAll('video').forEach(v => {
            setupVideoPreview(v, v.closest('.m-tile'));
        });
        return block;
    }

    /* ---------- 4. MONTAGEM DA SEQUÊNCIA ----------
       Intercala os registros de eventos com os trabalhos dos alunos. Cada
       mídia aparece uma vez antes de a sequência completa se repetir. */
    function shuffled(items) {
        const result = [...items];
        for (let index = result.length - 1; index > 0; index--) {
            const other = Math.floor(Math.random() * (index + 1));
            [result[index], result[other]] = [result[other], result[index]];
        }
        return result;
    }

    function buildSequence(featureProjectIndex = null) {
        const sequence = document.createElement('div');
        sequence.className = 'marquee__sequence';

        const events = shuffled(projects.map((project, index) =>
            project.image?.startsWith('images/Eventos/') ? index : -1).filter(index => index !== -1));
        if (featureProjectIndex !== null) {
            const featuredPosition = events.indexOf(featureProjectIndex);
            if (featuredPosition !== -1) events.unshift(events.splice(featuredPosition, 1)[0]);
        }
        const studentImages = shuffled(projects.map((project, index) =>
            project.image?.startsWith('images/Alunos/') ? index : -1).filter(index => index !== -1));
        const studentVideos = shuffled(projects.map((project, index) =>
            project.video?.startsWith('images/Alunos/') && !project.portrait ? index : -1).filter(index => index !== -1));
        const portraitVideos = shuffled(projects.map((project, index) =>
            project.video && project.portrait ? index : -1).filter(index => index !== -1));
        const pairedCount = Math.min(events.length, Math.ceil(studentImages.length * 0.6));
        const photoBlocks = events.slice(0, pairedCount).map((event, index) =>
            Math.random() < 0.5
                ? ['landscape', event, studentImages[index]]
                : ['landscape', studentImages[index], event]);
        photoBlocks.push(...events.slice(pairedCount).map(event => ['wide-photo', event]));
        const remainingWorks = shuffled([...studentImages.slice(pairedCount), ...studentVideos]);
        const otherBlocks = [];
        while (remainingWorks.length > 1) {
            otherBlocks.push(['double', remainingWorks.pop(), remainingWorks.pop()]);
        }
        if (remainingWorks.length) otherBlocks.push(['single', remainingWorks.pop()]);
        otherBlocks.push(...portraitVideos.map(index => ['single', index]));
        const shuffledOtherBlocks = shuffled(otherBlocks);
        const photos = shuffled(photoBlocks);
        if (featureProjectIndex !== null) {
            const featuredPosition = photos.findIndex(block => block.includes(featureProjectIndex));
            if (featuredPosition !== -1) photos.unshift(photos.splice(featuredPosition, 1)[0]);
        }
        const layout = [];
        photos.forEach((photo, index) => {
            layout.push(photo);
            if (index % 2 === 1 && shuffledOtherBlocks.length) layout.push(shuffledOtherBlocks.shift());
        });
        layout.push(...shuffledOtherBlocks);

        layout.forEach(([type, first, second], index) => {
            sequence.appendChild(type === 'single' || type === 'wide-photo'
                ? buildSingleBlock(projects[first], first, type === 'wide-photo')
                : buildDoubleBlock(first, second,
                    type === 'landscape' ? 'landscape' : index % 2 === 0 ? 'a' : 'b'));
        });
        return sequence;
    }

    /* ---------- 5. RENDERIZAÇÃO ---------- */
    const track = document.getElementById('marqueeTrack');
    if (!track) return;

    // A próxima volta já está pronta à direita. Ao sair da tela, a volta
    // anterior é removida e uma nova ordem é montada no fim da trilha.
    track.appendChild(buildSequence());
    track.appendChild(buildSequence());

    /* ---------- 6. VISUALIZAÇÃO AMPLIADA ---------- */
    const lightbox = document.getElementById('mosaicLightbox');
    const lightboxMedia = lightbox.querySelector('.m-lightbox__media');
    const lightboxCaption = lightbox.querySelector('.m-lightbox__caption');
    let previousFocus;

    track.addEventListener('click', event => {
        const tile = event.target.closest('[data-project-index]');
        if (!tile) return;
        const project = projects[Number(tile.dataset.projectIndex)];
        previousFocus = tile;
        lightboxMedia.replaceChildren();

        const media = document.createElement(project.video ? 'video' : 'img');
        media.src = project.video || project.image;
        if (project.video) {
            media.controls = true;
            media.playsInline = true;
            tile.querySelector('video')?.pause();
        } else {
            media.alt = project.title;
        }
        lightboxMedia.appendChild(media);
        lightboxCaption.textContent = `${project.title} · ${project.category}`;
        if (project.portfolio) {
            const link = document.createElement('a');
            link.href = project.portfolio;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.textContent = 'Ver portfólio ↗';
            lightboxCaption.appendChild(link);
        }
        lightbox.showModal();
        if (project.video) media.play().catch(() => {});
    });

    lightbox.querySelector('.m-lightbox__close').addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('click', event => {
        if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener('close', () => {
        const video = lightboxMedia.querySelector('video');
        if (video) video.pause();
        lightboxMedia.replaceChildren();
        previousFocus?.focus({ preventScroll: true });
    });

    /* ---------- 7. MOVIMENTO CONTÍNUO ---------- */
    const marquee = track.closest('.marquee');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let offset = 0;
    let lastFrame = 0;
    function advance(time) {
        if (lastFrame && !marquee.matches(':hover') && !lightbox.open) {
            const elapsed = Math.min((time - lastFrame) / 1000, 0.05);
            const firstWidth = track.firstElementChild.getBoundingClientRect().width;
            const duration = parseFloat(getComputedStyle(marquee).getPropertyValue('--marquee-speed')) || 101;
            offset -= firstWidth / duration * elapsed;

            if (-offset >= firstWidth) {
                offset += firstWidth;
                track.firstElementChild.remove();
                track.appendChild(buildSequence());
            }
            track.style.transform = `translate3d(${offset}px, 0, 0)`;
        }
        lastFrame = time;
        requestAnimationFrame(advance);
    }
    requestAnimationFrame(advance);

})();
