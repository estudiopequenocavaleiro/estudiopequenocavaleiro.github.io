// Detalhes editáveis dos cursos. As propostas ainda em preparação podem receber ajustes.
const courseDetails = {
    despertar: {
        status: 'EM BREVE · CURSO ONLINE',
        lead: 'Um curso para iniciantes conhecerem o universo da criação 3D, experimentando um pouco de cada área sem precisar escolher uma especialidade logo de início.',
        how: 'As aulas estarão no YouTube, com cerca de 10 horas de conteúdo. Tudo acontece no Blender, em exercícios introdutórios que permitem experimentar as ferramentas no próprio ritmo. Ao final, o estudante poderá solicitar o certificado, cuja concessão depende da avaliação do resultado dos exercícios produzidos no decorrer do curso.',
        topics: [
            'Interface e navegação no Blender',
            'Noções básicas de modelagem',
            'Introdução à escultura',
            'Materiais e texturas',
            'Primeiros passos com rig',
            'Noções de animação',
            'Modelagem para impressão 3D'
        ],
        toolsTitle: 'Programa utilizado',
        toolsHint: 'Todas as atividades são feitas no Blender.',
        tools: ['blender'],
        note: 'O certificado pode ser solicitado ao final e depende da avaliação do resultado dos exercícios produzidos no decorrer do curso. O curso ainda está em preparação.'
    },
    jornada: {
        status: 'EM BREVE · PERCURSO PRESENCIAL',
        lead: 'Quer se tornar um Mestre da Criação?',
        howTitle: 'A jornada começa aqui',
        how: 'Aprenda a dar forma às suas ideias, materializar objetos, subjugar materiais, submeter movimentos e arquitetar mundos. Cinco caminhos se abrem diante de você. Cada um guarda seus próprios segredos, desafios e poderes. Qual deles você ousará dominar?',
        storyOutro: 'Dominar qualquer uma dessas artes exige disciplina, ousadia e sabedoria. Escolha sua jornada, desafie seus limites e descubra até onde pode chegar. Mas não se engane: há muitos perigos que precedem o triunfo. Porém, aquele que perseverar e dominar os cinco caminhos, se for digno, terá então o poder de Arquimago da Criação.',
        topics: [
            'Conjurador: dê forma ao impossível criando modelos em 3D.',
            'Alquimista: domine a matéria e transforme superfícies com materiais, texturas e cores.',
            'Necromante: desperte o que jaz imóvel. Conceda movimento e dê vida às suas criações.',
            'Artífice: transforme projetos digitais em peças físicas com impressão 3D.',
            'Invocador: programe comportamentos e transforme suas criações em experiências interativas.'
        ],
        toolsTitle: 'Programas utilizados',
        toolsHint: 'Blender, Godot e OrcaSlicer entram nos caminhos correspondentes.',
        tools: ['blender', 'godot', 'orcaslicer'],
        note: 'Cada caminho corresponde a um módulo presencial, com duração estimada de quatro meses. Você pode escolher os módulos de acordo com seus interesses, sem precisar percorrer os cinco de uma vez. A jornada ainda está em preparação; datas e formato final serão divulgados depois.'
    },
    octopus: {
        status: 'ESCOLA OCTOPUS · CURSO PRESENCIAL',
        lead: 'Um primeiro contato prático com técnicas de criação 3D e maneiras de apresentar o próprio trabalho.',
        how: 'O curso presencial da Escola Octopus já está acontecendo. São 24 aulas de duas horas, ministradas pelo estúdio e feitas no Blender. Os exercícios apresentam técnicas e áreas de aplicação para o aluno descobrir o que deseja aprofundar.',
        topics: [
            'Modelagem 3D',
            'Escultura digital',
            'Materiais e texturização',
            'Noções de criação e apresentação de projetos'
        ],
        toolsTitle: 'Programa utilizado',
        toolsHint: 'As aulas usam somente o Blender.',
        tools: ['blender'],
        note: 'Para informações sobre turmas e matrícula, procure a Escola Octopus.'
    },
    'game-lab': {
        status: 'EM BREVE · EXPERIÊNCIA PRESENCIAL',
        lead: 'Uma experiência para aprender, experimentar e se divertir durante a criação coletiva de uma demo jogável.',
        how: 'A proposta presencial no FRG Coworking dura cerca de dez meses. A turma conhece o mercado e os processos de produção, experimenta diferentes funções e compartilha conhecimento enquanto desenvolve uma demo jogável com orientação dos professores. A ideia é aplicar o aprendizado em uma produção real.',
        topics: [
            'Mercado e processos de produção de jogos',
            'Game design',
            'Arte para jogos',
            'Programação',
            'Som',
            'Criação colaborativa de uma demo jogável'
        ],
        toolsTitle: 'Programas utilizados',
        toolsHint: 'Ferramentas para arte, desenvolvimento e som.',
        tools: ['blender', 'krita', 'godot', 'ardour'],
        note: 'A experiência ainda está em preparação; detalhes da turma serão divulgados depois.'
    }
};

// Símbolos ilustrativos mantidos no próprio site; os nomes identificam cada ferramenta.
const courseTools = {
    blender: { name: 'Blender', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="13" cy="13" r="5"/><circle cx="13" cy="13" r="1.5"/><path d="M3 8h9M7 4l5 4-5 4"/></svg>' },
    krita: { name: 'Krita', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 19 11-13 3 3L8 21l-3-2Z"/><path d="M4 19c-1 1-1 2-1 2h5"/></svg>' },
    godot: { name: 'Godot', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 10 3 7l3-2 3 2a11 11 0 0 1 6 0l3-2 3 2-2 3v7l-7 3-7-3v-7Z"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><path d="M10 16h4"/></svg>' },
    orcaslicer: { name: 'OrcaSlicer', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v14H4zM7 9h10M8 13h8M10 17h4"/></svg>' },
    ardour: { name: 'Ardour', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 16V9m4 10V5m4 14V8m4 11V5m4 11V9"/></svg>' }
};

const courseDialog = document.getElementById('courseDialog');
const courseDialogScroll = courseDialog.querySelector('.course-dialog__scroll');
let courseTrigger = null;

document.querySelectorAll('.work__details').forEach(button => {
    button.addEventListener('click', () => {
        const course = courseDetails[button.dataset.course];
        if (!course) return;
        const article = button.closest('.work');
        courseTrigger = button;
        document.getElementById('courseDialogStatus').textContent = course.status;
        document.getElementById('courseDialogTitle').textContent = article.querySelector('.work__title').textContent;
        document.getElementById('courseDialogMeta').textContent = article.querySelector('.work__category').textContent;
        document.getElementById('courseDialogLead').textContent = course.lead;
        const storyOutro = document.getElementById('courseDialogStoryOutro');
        storyOutro.hidden = !course.storyOutro;
        if (course.storyOutro) storyOutro.textContent = course.storyOutro;
        document.getElementById('courseDialogHowTitle').textContent = course.howTitle || 'Como funciona';
        document.getElementById('courseDialogHow').textContent = course.how;
        document.getElementById('courseDialogTopicsTitle').textContent = course.howTitle ? 'Os cinco caminhos' : 'O que você vai explorar';
        document.getElementById('courseDialogTopics').replaceChildren(...course.topics.map(topic => {
            const item = document.createElement('li');
            item.textContent = topic;
            return item;
        }));
        document.getElementById('courseDialogToolsTitle').textContent = course.toolsTitle;
        document.getElementById('courseDialogToolsHint').textContent = course.toolsHint;
        document.getElementById('courseDialogTools').replaceChildren(...course.tools.map(id => {
            const tool = courseTools[id];
            const item = document.createElement('li');
            const icon = document.createElement('span');
            icon.className = 'course-dialog__tool-icon';
            icon.innerHTML = tool.icon;
            const name = document.createElement('span');
            name.textContent = tool.name;
            item.append(icon, name);
            return item;
        }));
        document.getElementById('courseDialogNote').textContent = course.note;
        courseDialogScroll.scrollTop = 0;
        courseDialog.showModal();
    });
});

courseDialog.querySelector('.course-dialog__close').addEventListener('click', () => courseDialog.close());
courseDialog.addEventListener('click', event => {
    if (event.target === courseDialog) courseDialog.close();
});
courseDialog.addEventListener('close', () => courseTrigger?.focus({ preventScroll: true }));
