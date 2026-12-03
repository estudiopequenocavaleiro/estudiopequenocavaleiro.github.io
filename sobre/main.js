// Preencha a chave em data-pix-key no botão quando houver uma chave oficial.
const copyPixButton = document.getElementById('copy-pix');
const pixKey = copyPixButton?.dataset.pixKey?.trim();

if (pixKey) {
    copyPixButton.disabled = false;
    copyPixButton.addEventListener('click', async () => {
        const status = document.getElementById('copy-status');
        try {
            await navigator.clipboard.writeText(pixKey);
            status.textContent = 'Chave copiada.';
        } catch {
            status.textContent = 'Não foi possível copiar automaticamente. Selecione a chave acima.';
        }
    });
}

// Para adicionar novos registros, inclua o arquivo na lista do evento correspondente.
const photos = (event, names) => names.map((name) => ({
    type: 'image', src: `images/web/${event}/${name}.jpg`
}));

const eventMedia = {
    pucgameshow: {
        title: 'PUCPR Game Show',
        items: photos('pucgameshow', [
            'GameTest_001', 'GameTest_002', 'GameTest_003', 'GameTest_005',
            'GameTest_006', 'GameTest_007', 'GameTest_008', 'LudoDigital_001'
        ])
    },
    makerfaire: {
        title: 'Maker Faire Curitiba',
        items: [
            ...photos('makerfaire', [
                '1788819788565', '1788819787900', '1788819788024',
                '1788819788282', '1788819788528', '1788819788552',
                'Kids001', 'Pose001'
            ]),
            {
                type: 'video',
                src: '../aprender/images/Eventos/videos/Evento_2026_MakerFaire.mp4',
                poster: 'images/web/makerfaire/1788819787900.jpg',
                caption: 'Vídeo da Maker Faire'
            },
            {
                type: 'animation',
                src: 'images/makerfaire/VID_20260905_102320 - Trim.gif',
                poster: 'images/web/makerfaire/Pose001.jpg',
                caption: 'Registro animado da Maker Faire'
            }
        ]
    },
    estudioriachuelo: {
        title: 'Estúdio Riachuelo',
        items: [
            ...photos('estudioriachuelo', [
                '1772978964783', '1772978964792', '1772978964934',
                '1772978964994', '1772978965108'
            ]),
            {
                type: 'video',
                src: 'images/estudioriachuelo/VID-20260221-WA0003.mp4',
                poster: 'images/web/estudioriachuelo/1772978964783.jpg',
                caption: 'Vídeo da experiência no Estúdio Riachuelo'
            },
            {
                type: 'video',
                src: 'images/estudioriachuelo/VID-20260221-WA0004.mp4',
                poster: 'images/web/estudioriachuelo/1772978965108.jpg',
                caption: 'Outro registro em vídeo do Estúdio Riachuelo'
            }
        ]
    }
};

const viewer = document.getElementById('eventViewer');
const viewerMedia = viewer.querySelector('.event-viewer__media');
let currentEvent;
let currentIndex = 0;
let previousFocus;

function showEventItem(index) {
    const event = eventMedia[currentEvent];
    currentIndex = (index + event.items.length) % event.items.length;
    const item = event.items[currentIndex];
    viewerMedia.querySelector('video')?.pause();
    viewerMedia.replaceChildren();

    const media = document.createElement(item.type === 'video' ? 'video' : 'img');
    media.src = item.src;
    if (item.type === 'video') {
        media.controls = true;
        media.playsInline = true;
        media.preload = 'metadata';
        media.poster = item.poster;
    } else {
        media.alt = item.caption || `${event.title}, fotografia ${currentIndex + 1}`;
    }
    viewerMedia.append(media);
    viewer.querySelector('.event-viewer__event').textContent = event.title;
    viewer.querySelector('.event-viewer__caption').textContent = item.caption || `Fotografia ${currentIndex + 1}`;
    viewer.querySelector('.event-viewer__counter').textContent = `${currentIndex + 1} / ${event.items.length}`;
    if (item.type === 'video') media.play().catch(() => {});
}

function openEventItem(event, index, trigger) {
    currentEvent = event;
    previousFocus = trigger;
    showEventItem(index);
    viewer.showModal();
}

document.querySelectorAll('[data-event-gallery]').forEach((gallery) => {
    const event = gallery.dataset.eventGallery;
    eventMedia[event].items.slice(1).forEach((item, offset) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'event__thumb';
        button.dataset.eventOpen = event;
        button.dataset.itemIndex = String(offset + 1);
        button.setAttribute('aria-label', `Abrir ${item.type === 'video' ? 'vídeo' : item.type === 'animation' ? 'animação' : 'fotografia'} ${offset + 2} de ${eventMedia[event].title}`);
        const preview = document.createElement('img');
        preview.src = item.poster || item.src;
        preview.alt = '';
        preview.loading = 'lazy';
        preview.decoding = 'async';
        button.append(preview);
        if (item.type !== 'image') {
            const badge = document.createElement('span');
            badge.className = 'event__thumb-type';
            badge.textContent = item.type === 'video' ? '▶ Vídeo' : '▶ Animação';
            button.append(badge);
        }
        gallery.append(button);
    });
});

document.querySelector('.events').addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-event-open]');
    if (trigger) openEventItem(trigger.dataset.eventOpen, Number(trigger.dataset.itemIndex), trigger);
});

viewer.querySelector('.event-viewer__close').addEventListener('click', () => viewer.close());
viewer.querySelector('.event-viewer__arrow--prev').addEventListener('click', () => showEventItem(currentIndex - 1));
viewer.querySelector('.event-viewer__arrow--next').addEventListener('click', () => showEventItem(currentIndex + 1));
viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
});
viewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        showEventItem(currentIndex + (event.key === 'ArrowRight' ? 1 : -1));
    }
});
viewer.addEventListener('close', () => {
    viewerMedia.querySelector('video')?.pause();
    viewerMedia.replaceChildren();
    previousFocus?.focus({ preventScroll: true });
});
