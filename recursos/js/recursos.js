/*
 * Para publicar um recurso, edite o item correspondente abaixo e adicione href.
 * Caminhos de arquivos locais são relativos a recursos/index.html.
 * Enquanto href estiver ausente, o card aparece como "Em preparação".
 */
const places = {
    forja: {
        name: 'Forja',
        description: 'Produções do estúdio e ferramentas indicadas para criar, adaptar e experimentar.',
        items: [
            { type: 'Produção do estúdio', title: 'Modelos 3D', description: 'Arquivos .blend de personagens, objetos e cenas para explorar e adaptar.', icon: '◈' },
            { type: 'Produção do estúdio', title: 'Texturas e materiais', description: 'Superfícies, shaders e materiais para experimentar em projetos 3D.', icon: '▧' },
            { type: 'Ferramentas indicadas', title: 'Brushes', description: 'Pincéis para escultura, pintura e acabamento digital.', icon: '✳' },
            { type: 'Produção do estúdio', title: 'Códigos e templates', description: 'Bases de código e modelos prontos para começar novos experimentos.', icon: '</>' },
            { type: 'Produção do estúdio', title: 'Projetos DIY e maker', description: 'Protótipos que misturam criação digital, eletrônica e fabricação.', icon: '⚙' },
            { type: 'Produção do estúdio', title: 'Loja do estúdio', description: 'Produtos autorais e criações do estúdio reunidos no Mercado Livre.', icon: '✦' }
        ]
    },
    sabio: {
        name: 'Sábio da Floresta',
        description: 'Recomendações e respostas para escolher, configurar e usar suas ferramentas.',
        items: [
            { type: 'Recomendações e dúvidas', title: 'Guia de PCs', description: 'Orientações para escolher peças e montar uma máquina para criar.', icon: '▣' },
            { type: 'Recomendações e dúvidas', title: 'Impressoras 3D', description: 'Comparações, cuidados e caminhos para começar a imprimir.', icon: '⬡' },
            { type: 'Recomendações e dúvidas', title: 'Periféricos', description: 'Mesas digitalizadoras, monitores e outros equipamentos de trabalho.', icon: '⌘' },
            { type: 'Recomendações e dúvidas', title: 'Softwares', description: 'Programas indicados para arte, jogos, edição e produção.', icon: '◈' },
            { type: 'Recomendações e dúvidas', title: 'Configurações', description: 'Ajustes para deixar ferramentas e projetos prontos para uso.', icon: '☷' },
            { type: 'Recomendações e dúvidas', title: 'Add-ons', description: 'Extensões e utilitários que podem ajudar no fluxo de trabalho.', icon: '✳' },
            { type: 'Recomendações e dúvidas', title: 'Dúvidas frequentes', description: 'Respostas curtas para problemas e escolhas comuns.', icon: '?' }
        ]
    },
    observatorio: {
        name: 'Observatório',
        description: 'Referências para estudar arte, narrativa, movimento e design em outras obras.',
        items: [
            { type: 'Referências para estudo', title: 'Filmes', description: 'Obras para observar composição, luz, ritmo e construção de mundos.', icon: '▶' },
            { type: 'Referências para estudo', title: 'Séries', description: 'Histórias e universos para estudar linguagem visual e narrativa.', icon: '▣' },
            { type: 'Referências para estudo', title: 'Jogos', description: 'Experiências para investigar arte, mecânicas e interação.', icon: '◇' },
            { type: 'Referências para estudo', title: 'Animações', description: 'Referências de movimento, atuação e direção de arte.', icon: '◌' },
            { type: 'Referências para estudo', title: 'Animes', description: 'Estudos de estilo, cenas, personagens e linguagem visual.', icon: '✦' },
            { type: 'Referências para estudo', title: 'Tier lists', description: 'Listas para comparar obras e conversar sobre escolhas criativas.', icon: '★' }
        ]
    },
    alquimia: {
        name: 'Torre do Alquimista',
        description: 'Guias de estudo para aprender técnicas e acompanhar processos do começo ao fim.',
        items: [
            { type: 'Guia de estudo', title: 'Documentos', description: 'Apostilas, PDFs e materiais para consultar durante a prática.', icon: '▤' },
            { type: 'Guia de estudo', title: 'Tutoriais', description: 'Passos guiados para aprender uma técnica ou resolver uma tarefa.', icon: '✎' },
            { type: 'Guia de estudo', title: 'Cursos', description: 'Cursos do estúdio e formações indicadas para estudar com mais profundidade.', icon: '✦', href: '../aprender/index.html', action: 'Ver cursos →' },
            { type: 'Guia de estudo', title: 'Livros', description: 'Leituras para ampliar repertório e fundamentar os estudos.', icon: '▣' },
            { type: 'Guia de estudo', title: 'Vídeos de processos', description: 'Gravações e bastidores para acompanhar como as ideias ganham forma.', icon: '▶', href: 'https://youtube.com/@estudiopequenocavaleiro', action: 'Ver vídeos →' }
        ]
    },
    praca: {
        name: 'Praça',
        description: 'Atividades e encontros para participar, criar junto e conhecer outras pessoas.',
        items: [
            { type: 'Interatividade', title: 'Desafios', description: 'Propostas criativas para praticar e compartilhar resultados.', icon: '✦' },
            { type: 'Interatividade', title: 'Eventos', description: 'Encontros, oficinas e atividades para acompanhar ou participar.', icon: '◎' },
            { type: 'Interatividade', title: 'Game Jams', description: 'Criação de jogos em equipe dentro de um prazo e um tema.', icon: '◇' },
            { type: 'Interatividade', title: 'Exposições', description: 'Mostras e espaços para conhecer trabalhos e processos.', icon: '▣' },
            { type: 'Interatividade', title: 'Oportunidades', description: 'Chamadas, colaborações e caminhos para fazer parte.', icon: '⌁' },
            { type: 'Interatividade', title: 'Comunidades', description: 'Lugares para trocar ideias e encontrar outros criadores.', icon: '☷', href: 'https://discord.gg/XewHVRmMsZ', action: 'Entrar no Discord →' }
        ]
    }
};

// Os subfiltros já podem ser testados; os arquivos serão associados a eles depois.
const filterGroups = {
    'Modelos 3D': ['Modelagem', 'Escultura', 'Animação', 'Impressão 3D'],
    'Texturas e materiais': ['Todos', 'Metal', 'Madeira', 'Pedra', 'Tecido'],
    'Brushes': ['Escultura', 'Pintura', 'Detalhes'],
    'Códigos e templates': ['Godot', 'Web', 'Arduino', 'Python'],
    'Projetos DIY e maker': ['Eletrônica', 'Impressão 3D', 'Protótipos'],
    'Loja do estúdio': ['Produtos autorais'],
    'Guia de PCs': ['Montagem', 'Peças', 'Orçamento', 'Manutenção'],
    'Impressoras 3D': ['Guia para começar', 'FDM', 'Resina', 'Manutenção', 'Materiais'],
    'Periféricos': ['Mesas digitalizadoras', 'Monitores', 'Áudio', 'Acessórios'],
    'Softwares': ['3D', 'Jogos', 'Arte', 'Edição', 'Código'],
    'Configurações': ['Blender', 'Godot', 'Impressão 3D', 'Sistema'],
    'Add-ons': ['Blender', 'Godot', 'Produtividade'],
    'Dúvidas frequentes': ['Equipamentos', 'Programas', 'Processos'],
    'Filmes': ['Animação 3D', 'CGI com atores'],
    'Séries': ['Seleção do estúdio'],
    'Jogos': ['Arte', 'Mecânicas', 'Narrativa', 'Interface'],
    'Animações': ['Movimento', 'Personagens', 'Cenários'],
    'Animes': ['Seleção do estúdio'],
    'Tier lists': ['Filmes', 'Séries', 'Jogos', 'Animes'],
    'Documentos': ['Apostilas', 'Resumos', 'Guias rápidos'],
    'Tutoriais': ['3D', 'Jogos', 'Programação', 'Maker'],
    'Cursos': ['Online', 'Presenciais', 'Experiências'],
    'Livros': ['Arte', 'Design', 'Tecnologia'],
    'Vídeos de processos': ['Modelagem', 'Animação', 'Jogos', 'Bastidores'],
    'Desafios': ['3D', 'Desenho', 'Código'],
    'Eventos': ['Feiras e mostras', 'Oficinas', 'Encontros', 'Palestras'],
    'Game Jams': ['Próximas', 'Em andamento', 'Projetos concluídos'],
    'Exposições': ['Digitais', 'Presenciais', 'Galerias'],
    'Oportunidades': ['Editais', 'Parcerias', 'Trabalhos'],
    'Comunidades': ['Grupos', 'Discord', 'Colaborações']
};

// Adicione href a cada item quando o arquivo ou a página estiver pronto.
// Caminhos locais partem de recursos/index.html.
const resourceEntries = {
    'Animes': {
        'Seleção do estúdio': [
            { title: 'Chainsaw Man', note: '3D integrado, câmera e ação', seriesId: 'chainsaw' },
            { title: 'Jujutsu Kaisen', note: 'Cenários 3D e cenas de luta', seriesId: 'jujutsu' },
            { title: 'Demon Slayer', note: 'Cenários 3D, cor e efeitos', seriesId: 'demonslayer' },
            { title: 'Frieren e a Jornada para o Além', note: 'Composição e emoção', seriesId: 'frieren' },
            { title: 'Solo Leveling', note: 'Ação e efeitos', seriesId: 'solo' },
            { title: 'Cowboy Bebop', note: 'Cinema, cor e ritmo', seriesId: 'bebop' },
            { title: 'Vinland Saga', note: 'Atuação e narrativa', seriesId: 'vinland' },
            { title: 'My Hero Academia', note: 'Poses e ação', seriesId: 'myhero' },
            { title: 'Lazarus', note: 'Coreografia e câmera', seriesId: 'lazarus' },
            { title: 'Castlevania', note: 'Sombras e ação', seriesId: 'castlevania' },
            { title: 'Cyberpunk: Edgerunners', note: 'Cor e design de mundo', seriesId: 'edgerunners' },
            { title: 'Gachiakuta', note: 'Textura e silhueta', seriesId: 'gachiakuta' },
            { title: 'Dororo', note: 'Atmosfera e emoção', seriesId: 'dororo' },
            { title: "Hell's Paradise", note: 'Cor e contraste', seriesId: 'hellsparadise' }
        ]
    },
    'Jogos': {
        Arte: [{ title: 'Hogwarts Legacy', note: 'VFX, criaturas e ambientes', seriesId: 'hogwarts' }]
    },
    'Filmes': {
        'Animação 3D': [
            { title: 'Homem-Aranha no Aranhaverso', note: 'Estilo e linguagem visual', seriesId: 'spider1' },
            { title: 'Gato de Botas 2: O Último Pedido', note: 'Ação e estilização', seriesId: 'puss' },
            { title: 'Ron Bugado', note: 'Comédia e relação entre personagens', seriesId: 'ron' },
            { title: 'A Família Mitchell e a Revolta das Máquinas', note: 'Comédia e linguagem visual', seriesId: 'mitchells' },
            { title: 'Viva – A Vida é uma Festa', note: 'Cor e construção de mundos', seriesId: 'coco' },
            { title: 'Os Incríveis', note: 'Áreas do cinema em conjunto', seriesId: 'incredibles' },
            { title: 'Toy Story', note: 'Marco da animação 3D', seriesId: 'toy' },
            { title: 'WALL-E', note: 'Narrativa visual', seriesId: 'walle' },
            { title: 'Monstros S.A.', note: 'Formas e personagens', seriesId: 'monsters' },
            { title: 'Shrek', note: 'Comédia e expressão', seriesId: 'shrek' },
            { title: 'Uma Aventura LEGO', note: 'Materiais e movimento', seriesId: 'lego' },
            { title: 'Kung Fu Panda', note: 'Coreografia e câmera', seriesId: 'kungfu' },
            { title: 'Operação Big Hero', note: 'Personagens e cidade', seriesId: 'bighero' },
            { title: 'A Lenda dos Guardiões', note: 'Voo, penas e fotografia', seriesId: 'guardians' },
            { title: 'Rango', note: 'Atuação filmada como referência', seriesId: 'rango' }
        ]
    },
    'Séries': {
        'Seleção do estúdio': [
            { title: 'Love, Death & Robots', note: 'Animação e narrativa curta', seriesId: 'love' },
            { title: 'Secret Level', note: 'Cinemáticas e universos de jogos', seriesId: 'secret' },
            { title: 'Arcane', note: 'Arte estilizada e atuação', seriesId: 'arcane' }
        ]
    },
    'Softwares': {
        '3D': [{ title: 'Blender', href: 'https://www.blender.org/' }],
        Jogos: [{ title: 'Godot', href: 'https://godotengine.org/' }],
        Arte: [{ title: 'Krita', href: 'https://krita.org/' }],
        'Edição': [{ title: 'GIMP', href: 'https://www.gimp.org/' }],
        'Código': [
            { title: 'Visual Studio Code', href: 'https://code.visualstudio.com/download', note: 'Editor de código' },
            { title: 'Arduino IDE', href: 'https://www.arduino.cc/en/software', note: 'Programação de placas Arduino' }
        ]
    },
    'Brushes': {
        Escultura: [
            { title: 'Orb Brush Pack', href: 'https://orb.artstation.com/projects/9kwVo?album_id=800665', note: 'Pacote original para ZBrush · Michael Vicente' }
        ]
    },
    'Add-ons': {
        Blender: [{ title: 'RetopoFlow', href: 'https://github.com/CGCookie/retopoflow', note: 'Retopologia' }]
    },
    'Eventos': {
        'Feiras e mostras': [
            { title: 'PUCPR Game Show', href: 'https://blogs.pucpr.br/jogosdigitais/pucpr-show/' },
            { title: 'Maker Faire Curitiba', href: 'https://www.makerfairecuritiba.com.br/' }
        ]
    },
    'Comunidades': {
        Grupos: [{ title: 'Comunidade do estúdio no app', href: 'https://aster-luna-8787d.web.app/' }],
        Discord: [{ title: 'Discord do estúdio', href: 'https://discord.gg/XewHVRmMsZ' }]
    },
    'Tutoriais': {
        '3D': [
            { title: 'Escultura digital com o mouse', href: 'https://www.youtube.com/watch?v=y43gmJWIulE', note: 'YouTube' }
        ]
    },
    'Cursos': {
        Online: [
            { title: 'Cursos do estúdio', href: '../aprender/index.html' },
            { title: 'Animação da Sony', href: 'https://www.yellowbrick.co/sony', note: 'Em inglês' },
            { title: 'Criação de robôs para iniciantes', href: 'https://www.cgboost.com/courses/blender-robot-creation-for-beginners', note: 'Em inglês' },
            { title: 'Blender para iniciantes', href: 'https://www.cgboost.com/courses/free-blender-beginners-course', note: 'Em inglês' },
            { title: 'Escultura para iniciantes', href: 'https://www.cgboost.com/courses/blender-sculpting-for-beginners', note: 'Em inglês' },
            { title: 'Game Design', href: 'https://www.eucapacito.com.br/cursos/game-design/' }
        ]
    },
    'Modelos 3D': {
        Modelagem: [
            { title: 'Modelo 01' },
            { title: 'Modelo 02' },
            { title: 'Modelo 03' }
        ]
    },
    'Guia de PCs': {
        Montagem: [
            { title: 'Laboratório do PC', href: 'ferramentas/laboratorio-do-pc/index.html' }
        ]
    },
    'Impressoras 3D': {
        'Guia para começar': [
            { title: 'Como escolher a primeira impressora 3D', href: '../conteudo/artigos/primeira-impressora-3d/index.html', note: 'Artigo do estúdio' }
        ],
        FDM: [
            { title: 'Creality Sparkx I7', href: 'https://meli.la/16uJwcA', note: 'Aberta', affiliate: true },
            { title: 'Creality Sparkx I7 Combo Multicolor', href: 'https://meli.la/2oB9DPR', note: 'Aberta · multicolor', affiliate: true },
            { title: 'Creality K2 FDM', href: 'https://meli.la/1AdTer4', note: 'Fechada', affiliate: true },
            { title: 'Creality K2 Combo FDM', href: 'https://meli.la/2nrvDDL', note: 'Fechada · multicolor', affiliate: true }
        ],
        Materiais: [
            { title: 'Filamento PLA Creality Ender 1 kg', href: 'https://meli.la/1bLfgGN', note: 'PLA · custo-benefício', affiliate: true },
            { title: 'Filamento PLA 3D Fila 1 kg', href: 'https://meli.la/271HS3C', note: 'PLA · custo-benefício', affiliate: true },
            { title: 'Resina Standart 3D Fila 1 kg', href: 'https://meli.la/13JKGTv', note: 'SLA, DLP e LCD/MSLA', affiliate: true }
        ]
    }
};

const carousel = document.getElementById('resource-carousel');
const title = document.getElementById('resource-title');
const description = document.getElementById('resource-description');
const kicker = document.getElementById('resource-kicker');
const mapGuide = document.querySelector('.map-guide');
const mapGuideDetails = document.querySelector('.map-guide__details');
const mapStage = document.querySelector('.map-stage');
const filterPanel = document.querySelector('.filter-panel');
const filterTitle = document.getElementById('filter-title');
const filterDescription = document.getElementById('filter-description');
const filterOptions = document.getElementById('filter-options');
const filterResult = document.getElementById('filter-result');
const selectedFilterTitle = document.getElementById('selected-filter-title');
const previous = document.getElementById('previous-card');
const next = document.getElementById('next-card');
const placeButtons = [...document.querySelectorAll('[data-category]')];
const seriesDialog = document.getElementById('series-dialog');
const seriesData = {
    love: { title: 'Love, Death & Robots', category: 'Antologia de animação', lead: 'Episódios curtos com estilos e técnicas diferentes. Uma referência rica para comparar soluções visuais.', score: '4,5', criteria: [['Direção de arte','5'],['Animação e técnica','5'],['Fotografia e composição','4'],['Valor para estudo','4']], study: ['Compare luz e materiais em dois episódios com estilos distintos.','Observe como cada curta apresenta um mundo e um conflito em poucos minutos.','Analise silhuetas, movimento e enquadramento nas cenas sem diálogo.'], exercise: 'Escolha um quadro e recrie apenas a iluminação com formas simples em 3D.' },
    secret: { title: 'Secret Level', category: 'Antologia inspirada em jogos', lead: 'Universos de jogos adaptados em narrativas curtas para estudar personagens, cenários e escala.', score: '4,0', criteria: [['Direção de arte','4'],['Animação e técnica','5'],['Fotografia e composição','4'],['Valor para estudo','3']], study: ['Observe como o design dos jogos é adaptado para uma linguagem cinematográfica.','Estude materiais, efeitos e peso dos personagens nas sequências de ação.','Compare a escala de cenários e criaturas com a posição da câmera.'], exercise: 'Faça três thumbnails de câmera para apresentar um personagem e seu ambiente.' },
    arcane: { title: 'Arcane', category: 'Animação estilizada', lead: 'Uma referência para estudar cor, atuação, cenários e a combinação de animação 3D com acabamento pictórico.', score: '5,0', criteria: [['Direção de arte','5'],['Animação e técnica','5'],['Fotografia e composição','5'],['Valor para estudo','5']], study: ['Compare as paletas e a arquitetura de Piltover e Zaun.','Observe expressões faciais e gestos discretos durante os diálogos.','Investigue como pintura, efeitos 2D e volumes 3D convivem no mesmo quadro.'], exercise: 'Crie duas versões de uma mesma cena, mudando somente cor e iluminação.' }
};
Object.assign(seriesData, {
    spider1: { title: 'Homem-Aranha no Aranhaverso', category: 'Filme · animação 3D estilizada', lead: 'Uma referência para estudar linguagem de quadrinhos aplicada à animação.', study: ['Observe a mistura de volumes 3D, linhas e texturas gráficas.','Compare poses e enquadramentos que lembram painéis de HQ.','Repare como ritmo e cor acompanham a evolução do protagonista.'], exercise: 'Transforme um render simples em um quadro de HQ usando cor, contornos e composição.' },
    ron: { title: 'Ron Bugado', category: 'Filme · animação 3D', lead: 'Uma comédia para observar timing, atuação e a amizade entre personagens com formas e movimentos contrastantes.', study: ['Observe como pausas e reações constroem as piadas.','Compare os movimentos de Ron com os dos outros robôs.','Analise como a relação entre Ron e Barney muda ao longo das cenas.'], exercise: 'Planeje uma gag curta em três poses e uma pausa, sem usar diálogo.' },
    mitchells: { title: 'A Família Mitchell e a Revolta das Máquinas', category: 'Filme · animação 3D estilizada', lead: 'Comédia familiar que combina atuação expressiva, ritmo de montagem e intervenções gráficas.', study: ['Observe a diferença de timing entre piadas visuais e diálogos.','Analise como desenhos e elementos gráficos mostram o ponto de vista de Katie.','Compare silhuetas, poses e expressões dos membros da família.'], exercise: 'Crie um storyboard de quatro quadros para uma cena familiar com uma piada visual.' },
    puss: { title: 'Gato de Botas 2: O Último Pedido', category: 'Filme · animação 3D estilizada', lead: 'Ação, atuação e aparência pictórica trabalhando juntas.', study: ['Observe como a velocidade da animação muda nas lutas.','Compare cenas de ação com momentos íntimos.','Analise silhueta e linguagem corporal dos antagonistas.'], exercise: 'Faça três poses chave que contem uma pequena ação sem diálogo.' },
    coco: { title: 'Viva – A Vida é uma Festa', category: 'Filme · animação 3D', lead: 'Uma boa referência para cor, cenários e narrativa emocional.', study: ['Observe como as cores diferenciam espaços e momentos.','Estude a densidade e a profundidade da cidade dos mortos.','Analise como objetos carregam informação da história.'], exercise: 'Monte um cenário que revele algo sobre um personagem sem mostrar seu rosto.' },
    incredibles: { title: 'Os Incríveis', category: 'Filme · animação 3D', lead: 'Referência que o estúdio usa em aula para relacionar direção, roteiro, design, animação, som e montagem.', study: ['Escolha uma sequência e identifique as áreas de cinema envolvidas.','Observe o design de personagens e cenários com inspiração retrô.','Analise como câmera e montagem tornam clara uma cena de ação.'], exercise: 'Desmonte uma sequência em roteiro, storyboard, arte, animação, luz, som e edição.' },
    toy: { title: 'Toy Story', category: 'Filme · animação 3D', lead: 'Um marco para estudar como limitações técnicas podem orientar escolhas visuais.', study: ['Observe materiais e superfícies dos brinquedos.','Compare a escala dos objetos com a visão dos personagens.','Analise o uso de poses e expressões para contar a história.'], exercise: 'Crie um objeto cotidiano como personagem, definindo material, escala e personalidade.' },
    walle: { title: 'WALL-E', category: 'Filme · animação 3D', lead: 'Narrativa visual, atuação física e construção de atmosfera.', study: ['Observe o quanto os personagens comunicam sem fala.','Analise enquadramento e som nas cenas da Terra.','Compare superfícies desgastadas e ambientes limpos.'], exercise: 'Conte uma ação curta com um robô sem usar diálogo.' },
    monsters: { title: 'Monstros S.A.', category: 'Filme · animação 3D', lead: 'Design de personagens com formas, pelos e expressões muito diferentes.', study: ['Compare as silhuetas de Mike e Sulley.','Observe como materiais e cores definem personalidades.','Analise a organização visual da fábrica e do mundo dos monstros.'], exercise: 'Desenhe dois personagens com silhuetas contrastantes para o mesmo universo.' },
    shrek: { title: 'Shrek', category: 'Filme · animação 3D', lead: 'Comédia, atuação e contraste entre fantasia tradicional e paródia.', study: ['Observe timing de reação e expressão facial.','Compare a direção de arte dos espaços de cada personagem.','Analise como enquadramento ajuda a construir piadas.'], exercise: 'Faça um storyboard de quatro quadros para uma gag visual.' },
    lego: { title: 'Uma Aventura LEGO', category: 'Filme · animação 3D', lead: 'Um estudo de linguagem visual construída a partir de regras de material e movimento.', study: ['Observe como peças e superfícies mantêm aparência de brinquedo.','Analise limites de articulação e movimento.','Compare efeitos simulados com peças físicas.'], exercise: 'Anime um objeto rígido respeitando suas limitações de encaixe.' },
    kungfu: { title: 'Kung Fu Panda', category: 'Filme · animação 3D', lead: 'Coreografia clara, contraste de personagens e câmera de ação.', study: ['Observe a leitura das silhuetas durante as lutas.','Analise como a câmera acompanha a coreografia.','Compare peso e ritmo dos movimentos de Po e dos outros mestres.'], exercise: 'Planeje cinco poses chave para uma luta com movimentos fáceis de ler.' },
    bighero: { title: 'Operação Big Hero', category: 'Filme · animação 3D', lead: 'Design de personagens, cidade e relação emocional entre humano e robô.', study: ['Observe como formas simples tornam Baymax expressivo.','Analise a mistura de referências arquitetônicas da cidade.','Compare a atuação do robô em cenas cômicas e emocionais.'], exercise: 'Crie três expressões para um personagem com rosto quase imóvel.' },
    guardians: { title: 'A Lenda dos Guardiões', category: 'Filme · animação 3D', lead: 'Uma referência rica para estudar criaturas, voo, fotografia e ambientes fantásticos.', study: ['Observe como silhuetas, olhos e plumagem distinguem as espécies de coruja.', 'Analise as poses das asas e o peso do corpo durante decolagens, curvas e pousos.', 'Compare luz, névoa e enquadramento nas sequências de voo e combate.'], exercise: 'Planeje três poses de voo e ilumine uma delas para destacar a silhueta e as penas.' },
    rango: { title: 'Rango', category: 'Filme · animação 3D', lead: 'Os atores interpretaram cenas juntos, que foram filmadas como referência para os animadores. Um estudo raro de atuação aplicada à animação.', study: ['Compare gestos, pausas e reações dos personagens durante os diálogos.', 'Observe como a atuação filmada foi traduzida para corpos e rostos não humanos.', 'Analise materiais, poeira e iluminação do faroeste.'], exercise: 'Grave uma conversa curta entre duas pessoas e use o vídeo como referência para animar três poses e uma reação.' }
});
seriesData.hogwarts = {
    title: 'Hogwarts Legacy', category: 'Jogo · arte, VFX e criaturas',
    lead: 'Um mundo explorável que reúne arquitetura, criaturas mágicas e efeitos de feitiços com identidades visuais claras.',
    score: '4,5',
    criteria: [['Direção de arte', '5'], ['Efeitos visuais', '5'], ['Criaturas e animação', '4'], ['Valor para estudo', '4']],
    study: ['Compare a linguagem visual de Hogwarts, Hogsmeade e da Floresta Proibida.', 'Observe como cor, forma e duração diferenciam os feitiços durante o combate.', 'Analise silhueta, movimento e materiais das criaturas mágicas.'],
    exercise: 'Crie três versões de um mesmo efeito mágico, cada uma com cor, forma e ritmo próprios.',
};
// Avaliações sugeridas para estudo. A nota geral é a média dos quatro critérios.
const filmRatings = {
    spider1: [5, 5, 5, 5],
    puss: [5, 5, 4, 4],
    ron: [4, 4, 4, 4],
    mitchells: [5, 5, 4, 4],
    coco: [5, 5, 5, 5],
    incredibles: [5, 5, 5, 5],
    toy: [4, 5, 4, 5],
    walle: [5, 5, 5, 5],
    monsters: [5, 5, 4, 4],
    shrek: [4, 4, 4, 4],
    lego: [5, 5, 4, 4],
    kungfu: [5, 5, 4, 4],
    bighero: [4, 4, 4, 4],
    guardians: [5, 5, 5, 5],
    rango: [5, 5, 5, 5]
};
const filmRatingLabels = ['Direção de arte', 'Animação e técnica', 'Linguagem cinematográfica', 'Valor para estudo'];
Object.entries(filmRatings).forEach(([id, ratings]) => {
    const film = seriesData[id];
    film.criteria = filmRatingLabels.map((label, index) => [label, String(ratings[index])]);
    film.score = (ratings.reduce((total, value) => total + value, 0) / ratings.length).toFixed(1).replace('.', ',');
});
const cgiFilms = [
    { id: 'electric', title: 'The Electric State', focus: 'Robôs integrados às cenas', lead: 'Robôs digitais com presença convincente em ambientes reais.', study: ['Observe contato, sombra e luz dos robôs em cada ambiente.', 'Compare textura e desgaste dos robôs com os objetos reais ao redor.'], exercise: 'Insira um robô simples em uma fotografia, acertando escala, sombra e cor.', source: 'https://www.ilm.com/vfx/the-electric-state/' },
    { id: 'creator', title: 'A Resistência (The Creator)', focus: 'Mundo e efeitos integrados', lead: 'Ficção científica em que elementos digitais parecem pertencer às locações.', study: ['Observe como arquitetura real e tecnologia fictícia compartilham luz e perspectiva.', 'Analise a presença dos personagens digitais nas cenas externas.'], exercise: 'Adicione um elemento futurista a uma foto de locação sem alterar a identidade do lugar.', source: 'https://www.lucasfilm.com/news/the-creator-interview/' },
    { id: 'avatar', title: 'Avatar', focus: 'Personagens e mundo digital', lead: 'Referência de atuação capturada e integração entre atores e ambientes digitais.', study: ['Observe olhos, pele e microexpressões dos personagens.', 'Analise como luz e cor conectam personagens e ambiente.'], exercise: 'Compare uma atuação filmada com a mesma pose recriada em um personagem 3D.' },
    { id: 'pirates', title: 'Piratas do Caribe: O Baú da Morte', focus: 'Davy Jones e atuação digital', lead: 'Davy Jones é um estudo de personagem digital que atua ao lado de atores reais.', study: ['Observe a expressão facial durante os diálogos.', 'Analise o movimento dos tentáculos e a resposta à luz do set.'], exercise: 'Anime uma expressão sutil em um rosto estilizado e teste seu material sob duas luzes.', source: 'https://www.ilm.com/vfx/pirates-of-the-caribbean-dead-mans-chest-2/' },
    { id: 'ironman', title: 'Homem de Ferro', focus: 'Armadura e materiais', lead: 'Um bom estudo da combinação de figurino físico e armadura digital.', study: ['Compare reflexos e materiais da armadura em ambientes diferentes.', 'Observe peso e articulação ao caminhar e voar.'], exercise: 'Renderize uma peça metálica sobre uma foto e iguale seus reflexos ao cenário.' },
    { id: 'tron', title: 'Tron: O Legado', focus: 'Luz e direção de arte', lead: 'Um universo visual coeso que também permite discutir os limites do duplo digital.', study: ['Observe a lógica das linhas luminosas em roupas e cenários.', 'Compare o duplo digital com a atuação dos atores nas mesmas cenas.'], exercise: 'Crie um material emissivo sem perder volume e leitura da forma.' },
    { id: 'strange', title: 'Doutor Estranho (2016)', focus: 'Cenários em transformação', lead: 'Magia, distorção espacial e inversão do tempo em cenas que mantêm os atores como referência visual.', study: ['Observe como a cidade se dobra sem perder a leitura do espaço e da ação.', 'Analise luz, escala e reação dos atores diante dos efeitos de magia.', 'Compare a destruição com a reconstrução em tempo reverso.'], exercise: 'Planeje uma transformação de cenário em três quadros, preservando a posição do personagem.', source: 'https://www.ilm.com/vfx/dr-strange/' },
    { id: 'jurassic', title: 'Jurassic Park', focus: 'CGI e animatrônicos', lead: 'Referência histórica de criaturas digitais combinadas com efeitos físicos.', study: ['Compare planos de dinossauros digitais e animatrônicos.', 'Observe contato com chão, sombras, água e reação dos atores.'], exercise: 'Insira uma criatura simples em uma foto e ajuste escala, sombra e cor.', source: 'https://www.ilm.com/vfx/jurassic-park/' },
    { id: 'apes', title: 'Planeta dos Macacos: A Guerra', focus: 'Captura de atuação', lead: 'Atuação digital e pelo em condições de luz e clima variados.', study: ['Observe emoções transmitidas por gestos e microexpressões.', 'Analise como neve, umidade e luz interagem com o pelo.'], exercise: 'Anime uma mudança de emoção usando somente olhar e postura.', source: 'https://www.wetafx.co.nz/articles/masters-of-war' },
    { id: 't2', title: 'O Exterminador do Futuro 2', focus: 'Transformação digital', lead: 'Um marco para estudar a mistura de efeitos práticos e transformação digital.', study: ['Observe como o metal líquido muda de forma.', 'Compare os efeitos digitais com as interações físicas em cena.'], exercise: 'Planeje uma transformação curta com início e fim visualmente claros.' },
    { id: 'playerone', title: 'Jogador Nº 1', focus: 'Mundos virtuais', lead: 'Ação com personagens e ambientes digitais em grande escala.', study: ['Observe como a câmera orienta o olhar em cenas densas.', 'Compare leitura de silhueta e movimento nos espaços virtuais.'], exercise: 'Faça um storyboard de ação com três planos que mantenham a localização clara.' },
    { id: 'alita', title: 'Alita: Anjo de Combate', focus: 'Personagem digital', lead: 'Uma protagonista digital em cenas com atores e cenários reais.', study: ['Observe rosto e olhos nas cenas de diálogo.', 'Analise contato físico e peso nas cenas de ação.'], exercise: 'Teste expressão, material de pele e luz em um close de personagem 3D.' },
    { id: 'transformers', title: 'Transformers', focus: 'Rigging e animação mecânica', lead: 'Robôs complexos com transformações, peso e interação com o ambiente.', study: ['Observe como as partes mecânicas se articulam.', 'Analise peso, impacto e leitura das silhuetas nas lutas.'], exercise: 'Crie um rig simples que transforme um objeto mantendo partes reconhecíveis.', source: 'https://www.ilm.com/vfx/transformers/' },
    { id: 'vanhelsing', title: 'Van Helsing', focus: 'Criaturas e metamorfose', lead: 'Criaturas digitais e transformações que dão uma boa aula sobre os efeitos de sua época.', study: ['Observe a passagem entre ator e criatura digital.', 'Compare pelo, tecido e movimento nas cenas noturnas.'], exercise: 'Desenhe quatro poses intermediárias para uma transformação de criatura.', source: 'https://www.awn.com/news/ilm-shows-vfx-magic-van-helsing-dvd' },
    { id: 'f1', title: 'F1: O Filme', focus: 'Efeitos visuais discretos', lead: 'Uma referência para efeitos que ampliam a filmagem de corridas sem chamar atenção para si.', study: ['Observe carros, pistas e multidões nas sequências de corrida.', 'Analise a continuidade de luz e câmera entre imagens de origens diferentes.'], exercise: 'Combine dois planos de uma mesma ação preservando direção de movimento e luz.', source: 'https://www.framestore.com/work/f1' },
    { id: 'lotr', title: 'O Senhor dos Anéis: As Duas Torres', focus: 'Gollum e escala', lead: 'Personagem digital e efeitos de escala integrados à aventura filmada.', study: ['Observe a atuação de Gollum nas conversas com personagens reais.', 'Analise escala e profundidade nas cenas com criaturas e exércitos.'], exercise: 'Insira um personagem digital em uma conversa e planeje olhares e marcas de posição.' }
];
const cgiRatings = { electric: [5, 5, 4, 4], creator: [5, 5, 4, 4], avatar: [5, 5, 5, 5], pirates: [4, 5, 5, 4], ironman: [4, 4, 4, 4], tron: [5, 4, 4, 5], strange: [5, 5, 4, 4], jurassic: [4, 4, 4, 4], apes: [5, 5, 5, 5], t2: [4, 5, 5, 5], playerone: [5, 5, 4, 4], alita: [5, 5, 5, 5], transformers: [4, 5, 4, 5], vanhelsing: [4, 4, 4, 4], f1: [4, 4, 4, 4], lotr: [5, 5, 4, 4] };
resourceEntries['Filmes']['CGI com atores'] = cgiFilms.map(film => ({ title: film.title, note: film.focus, seriesId: film.id }));
cgiFilms.forEach(film => {
    const ratings = cgiRatings[film.id];
    seriesData[film.id] = {
        title: film.title, category: 'Filme · CGI com atores', lead: film.lead, study: film.study,
        exercise: film.exercise, makingOf: film.source, makingOfLabel: 'Bastidores e efeitos ↗',
        criteria: ['Direção de arte', 'Integração visual', 'Animação e técnica', 'Valor para estudo'].map((label, index) => [label, String(ratings[index])]),
        score: (ratings.reduce((total, value) => total + value, 0) / ratings.length).toFixed(1).replace('.', ',')
    };
});
const animeWorks = [
    { id: 'chainsaw', title: 'Chainsaw Man', lead: 'Estudo da convivência entre desenho, cenários 3D e câmera dinâmica.', study: ['Observe como os cenários 3D sustentam movimentos de câmera.', 'Compare a textura dos elementos digitais com o desenho dos personagens.', 'Analise peso, pausa e impacto nas lutas.'], exercise: 'Monte um cenário 3D simples e teste dois ângulos para uma ação desenhada.', source: 'https://fullfrontal.moe/mappa-benjamin-faure/' },
    { id: 'jujutsu', title: 'Jujutsu Kaisen', lead: 'Ação expressiva com cenários, veículos e multidões que também usam 3D.', study: ['Observe o deslocamento da câmera pelos cenários.', 'Compare efeitos digitais e animação desenhada nas lutas.', 'Analise poses chave antes de cada impacto.'], exercise: 'Faça um animatic de três planos para uma luta curta com geografia clara.', source: 'https://cgworld.jp/special-feature/mousecomputer-202310-monstersegg.html' },
    { id: 'demonslayer', title: 'Demon Slayer', lead: 'Cor, composição e efeitos combinados a cenários digitais em cenas de ação.', study: ['Observe como o cenário 3D acompanha a câmera sem perder o estilo.', 'Analise a cor e o desenho dos efeitos de respiração.', 'Compare momentos silenciosos e explosões de ação.'], exercise: 'Crie uma sequência de três quadros com uma paleta de cores para cada momento.', source: 'https://www.crunchyroll.com/news/features/2019/5/6/the-digital-arenas-of-demon-slayers-battles' },
    { id: 'frieren', title: 'Frieren e a Jornada para o Além', lead: 'Composição delicada, ritmo e emoção expressa por pequenas mudanças.', study: ['Observe espaço vazio e escala nas paisagens.', 'Analise gestos e pausas em cenas de conversa.'], exercise: 'Faça três enquadramentos que transmitam passagem do tempo sem diálogo.' },
    { id: 'solo', title: 'Solo Leveling', lead: 'Ação, efeitos e progressão visual do protagonista.', study: ['Observe a leitura das silhuetas durante os combates.', 'Compare cor, sombra e efeitos entre ameaças diferentes.', 'Nos trechos que parecem usar 3D, observe como os personagens se integram ao desenho.'], exercise: 'Planeje uma entrada de personagem com três poses e uma mudança de luz.' },
    { id: 'bebop', title: 'Cowboy Bebop', lead: 'Enquadramento, ritmo de montagem, cor e atmosfera cinematográfica.', study: ['Observe como música e montagem criam ritmo.', 'Compare composição e paleta entre cenas de ação e solidão.'], exercise: 'Monte um storyboard de quatro planos com uma mudança de ritmo.' },
    { id: 'vinland', title: 'Vinland Saga', lead: 'Atuação, paisagem e contraste entre violência e introspecção.', study: ['Observe expressões contidas e linguagem corporal.', 'Analise a escala dos personagens nos ambientes.'], exercise: 'Desenhe uma cena de conflito usando apenas distância entre personagens.' },
    { id: 'myhero', title: 'My Hero Academia', lead: 'Poses marcantes, poderes legíveis e energia nas cenas de ação.', study: ['Observe silhuetas antes do movimento.', 'Analise como cor e efeitos diferenciam os poderes.'], exercise: 'Crie três poses chave para um herói com um poder visualmente reconhecível.' },
    { id: 'lazarus', title: 'Lazarus', lead: 'Coreografia de ação e movimentação de câmera.', study: ['Observe a continuidade espacial durante perseguições.', 'Analise a transição entre gestos naturais e movimentos intensos.'], exercise: 'Planeje uma perseguição curta em quatro planos mantendo a direção do movimento.' },
    { id: 'castlevania', title: 'Castlevania', lead: 'Animação inspirada em anime com contraste forte, atmosfera sombria e combate.', study: ['Observe a leitura das figuras contra cenários escuros.', 'Analise poses e timing nas cenas de luta.'], exercise: 'Crie uma composição noturna com silhueta clara e uma única cor de destaque.' },
    { id: 'edgerunners', title: 'Cyberpunk: Edgerunners', lead: 'Cor intensa, cenários urbanos e contraste entre energia e drama.', study: ['Compare paletas em momentos de euforia e perda.', 'Observe como a cidade ocupa o quadro ao redor dos personagens.'], exercise: 'Desenhe duas versões da mesma rua com emoções opostas.' },
    { id: 'gachiakuta', title: 'Gachiakuta', lead: 'Texturas gráficas, desenho de personagens e ambientes de sucata.', study: ['Observe silhuetas e materiais dos objetos.', 'Analise como textura e cor comunicam o mundo da história.'], exercise: 'Crie um personagem a partir de objetos descartados com silhueta reconhecível.' },
    { id: 'dororo', title: 'Dororo', lead: 'Atmosfera, ação e emoção com economia de elementos visuais.', study: ['Observe o uso de espaços vazios e neblina.', 'Analise expressões e gestos em cenas sem fala.'], exercise: 'Conte uma mudança emocional em três quadros com poucas cores.' },
    { id: 'hellsparadise', title: "Hell's Paradise", lead: 'Contraste entre beleza natural, ameaça e violência.', study: ['Compare cor e forma dos ambientes com o perigo presente.', 'Observe a clareza das poses em cenas de ação.'], exercise: 'Crie um ambiente atraente com um detalhe visual que indique ameaça.' }
];
const animeRatings = { chainsaw: [5, 5, 4, 5], jujutsu: [5, 5, 4, 5], demonslayer: [5, 5, 5, 5], frieren: [5, 5, 5, 5], solo: [4, 5, 4, 4], bebop: [5, 5, 5, 5], vinland: [5, 5, 5, 5], myhero: [4, 5, 4, 4], lazarus: [5, 5, 4, 4], castlevania: [5, 4, 4, 5], edgerunners: [5, 5, 5, 5], gachiakuta: [5, 4, 4, 4], dororo: [4, 4, 5, 4], hellsparadise: [5, 4, 4, 4] };
animeWorks.forEach(work => {
    const ratings = animeRatings[work.id];
    seriesData[work.id] = {
        title: work.title, category: work.id === 'castlevania' ? 'Animação · linguagem anime' : 'Anime · arte e animação',
        lead: work.lead, study: work.study, exercise: work.exercise,
        makingOf: work.source, makingOfLabel: 'Referência de produção ↗',
        criteria: ['Direção de arte', 'Animação e movimento', 'Composição e narrativa', 'Valor para estudo'].map((label, index) => [label, String(ratings[index])]),
        score: (ratings.reduce((total, value) => total + value, 0) / ratings.length).toFixed(1).replace('.', ',')
    };
});
// Os trailers do YouTube usam o ID do vídeo. Para outros canais, use a URL completa.
const observatoryMedia = {
    love: {
        trailer: 'wUFwunMKa4E',
        watch: 'https://www.netflix.com/br/title/80174608',
        video: 'YzKa8LFiktk', videoLabel: 'Animação com Tim Miller',
    },
    secret: {
        trailer: 'SvY9Uq7I30Y',
        watch: 'https://www.primevideo.com/-/pt/detail/0IT5QD04WG06AKTABIYKVOTHYM',
        video: '-Qo7v0FIH9I', videoLabel: 'Bastidores de Mega Man',
        production: {
            label: 'Como a Blur produziu Unreal Tournament em tempo real',
            url: 'https://www.youtube.com/watch?v=Cf5pbyUMWyU'
        },
    },
    arcane: {
        trailer: 'fXmAurh012s',
        watch: 'https://www.netflix.com/br/title/81435684',
        video: 'Qd1rOtu4SMI', videoLabel: 'Como a Fortiche animou Arcane',
        production: {
            label: 'Teste de animação de 2015',
            url: 'https://www.youtube.com/watch?v=RHElv9Kk9gY'
        },
    },
    hogwarts: {
        trailer: '6H9ONlVdLhs',
        trailerLabel: 'Trailer de lançamento',
        watch: 'https://www.hogwartslegacy.com/',
        video: 'flYyW_KAXeI', videoLabel: 'Bastidores do jogo',
        production: {
            label: 'Personagens e captura de movimento',
            url: 'https://www.youtube.com/watch?v=cWv1Ft77_wo'
        },
    },
    spider1: {
        trailer: 'SS6ABPkfmBE',
        watch: 'https://tv.apple.com/br/movie/homem-aranha-no-aranhaverso/umc.cmc.4a2ypxddplsdsahwxrc5fkz4x',
        video: 'MlVBMvKI2s4', videoLabel: 'Estilos de animação',
        production: {
            label: 'Do storyboard ao filme',
            url: 'https://www.youtube.com/watch?v=S_6Sg1X_EQs'
        },
    },
    puss: {
        trailer: 'qtHcEfpYIow',
        watch: 'https://tv.apple.com/br/movie/gato-de-botas-2--o-ultimo-pedido/umc.cmc.3ysvrfdjp7h6q8dt73t3bq23i',
        production: {
            label: 'Bastidores da história',
            url: 'https://www.youtube.com/watch?v=jCJ0znZa7oE'
        },
    },
    ron: {
        trailer: 'whjIYJemjHc',
        watch: 'https://www.disneyplus.com/pt-br/browse/entity-46e6268f-beb7-496c-86ef-9af4980d62c7',
        production: {
            label: 'Do storyboard à iluminação',
            url: 'https://www.youtube.com/watch?v=wIy1qQgnZZY'
        },
        production: {
            label: 'Do storyboard à cena final, parte 2',
            url: 'https://www.youtube.com/watch?v=EBwN9aR4o28'
        },
    },
    mitchells: {
        trailer: '_8kRAlYnmvU',
        watch: 'https://www.netflix.com/br/title/81399614',
        video: 'YJ42ruf2WQE', videoLabel: 'Como a equipe animou o filme',
    },
    coco: {
        trailer: 'Rvr68u6k5sI',
        watch: 'https://www.disneyplus.com/pt-br/browse/entity-ce1ccdca-f468-4960-b67c-026b01ba42ab',
        video: '0HGvKzn4mLM', videoLabel: 'Storyboard e cena final',
    },
    incredibles: {
        trailer: 'https://video.disney.com/watch/the-incredibles-trailer-4be10336187da49519ec4e85',
        watch: 'https://www.disneyplus.com/pt-br/browse/entity-850b6e92-07ea-4211-b3c3-cbbf1de045fa',
        production: {
            label: 'Personagens e cenários da Pixar',
            url: 'https://www.pixar.com/the-incredibles/'
        },
    },
    toy: {
        trailer: 'https://video.disney.com/watch/toy-story-trailer-4bd800172718893a6ac45c67',
        watch: 'https://www.disneyplus.com/pt-br/browse/entity-f6174ebf-cb92-453c-a52b-62bb3576e402',
        video: 'TZOCUtoygtc', videoLabel: 'Storyboard e cena final',
    },
    walle: {
        trailer: 'alIq_wG9FNk',
        watch: 'https://www.disneyplus.com/pt-br/browse/entity-280395a4-d5ef-4dd0-bd09-d91c31593d3d',
        video: 'lWEC_Zhb6gg', videoLabel: 'Storyboard e cena final',
    },
    monsters: {
        trailer: 'https://video.disney.com/watch/monsters-inc-trailer-54895ef274be2fbe3c75ea63',
        watch: 'https://www.disneyplus.com/pt-br/browse/entity-3c90b85f-ba5e-4351-be87-e625d5706952',
        video: 'Tfq-djVfQiw', videoLabel: 'Storyboard e cena final',
    },
    shrek: {
        trailer: 'ppDwfm6e498',
        watch: 'https://tv.apple.com/br/movie/shrek/umc.cmc.1xebq6b6acn6az49exa5ybl1c',
        production: {
            label: 'Criação dos personagens',
            url: 'https://www.youtube.com/watch?v=TPpgosXR9NA'
        },
    },
    lego: {
        trailer: 'kEj8d67PFAE',
        watch: 'https://www.hbomax.com/br/pt/movie/bb4aad30-222f-4159-a5b9-7cd4e29aa05d',
        video: 'VQA8kJLTJHs', videoLabel: 'Bastidores da animação',
    },
    kungfu: {
        trailer: 'siLm9q4WIjI',
        watch: 'https://tv.apple.com/br/movie/kung-fu-panda/umc.cmc.34elthhr2qybuu3emdzn4d2fr',
        video: 'zvY-EPgYB4Y', videoLabel: 'Cena de treinamento',
        production: {
            label: 'Como desenhar Po com a DreamWorks',
            url: 'https://www.youtube.com/watch?v=zgx83IB_Z1w'
        },
        production: {
            label: 'Como animar a luta de cada animal',
            url: 'https://www.cgw.com/Publications/CGW/2008/Volume-31-Issue-6-June-2008-/Stuffy-Fight.aspx'
        },
    },
    bighero: {
        trailer: 'Zx3xEc6-mU4',
        watch: 'https://www.disneyplus.com/pt-br/browse/entity-c29f81d8-8c51-4fe7-bb0c-13f099ad3e90',
        video: 'kqrdzavmjzA', videoLabel: 'Bastidores da Disney',
    },
    guardians: {
        trailer: 'ielf_whV754',
        watch: 'https://tv.apple.com/br/movie/a-lenda-dos-guardioes/umc.cmc.1u90aapjmoclfnj33jkrtgkz5',
        production: {
            label: 'Criação das corujas na Animal Logic',
            url: 'https://animallogic.com/portfolio/projects/lotg/'
        },
    },
    rango: {
        trailer: '_gQys92pTqM',
        watch: 'https://tv.apple.com/br/movie/rango/umc.cmc.6z42651b0p9ihuz2s8w3yrky5',
        video: 'g9KfjQxVtx4', videoLabel: 'Atuação do elenco nos bastidores',
    },
    electric: {
        trailer: 'MoRpoZCcwMw',
        watch: 'https://www.netflix.com/br/title/81601562',
        video: 'wNLbbahCHM4', videoLabel: 'Como filmaram com os robôs',
    },
    creator: {
        trailer: 'qhofqRs8ERg',
        watch: 'https://www.disneyplus.com/pt-br/browse/entity-1f7c85b7-8614-404e-aa58-5af8702c1c89',
        video: 'qqQvGNSEFSk', videoLabel: 'Efeitos visuais da ILM',
    },
    avatar: {
        trailer: '5PSNL1qE6VY',
        watch: 'https://www.disneyplus.com/pt-br/browse/entity-357d8505-b9bc-41e3-9f27-0414738df143',
        video: 'OJ1JzYPjcj0', videoLabel: 'Captura de atuação',
    },
    pirates: {
        trailer: 'SNA-Ezahmok',
        watch: 'https://www.disneyplus.com/pt-br/browse/entity-615a50ef-fde7-4474-8c31-27c136cf862d',
    },
    ironman: {
        trailer: '8ugaeA-nMTc',
        watch: 'https://www.disneyplus.com/pt-br/browse/entity-0c520152-b81f-4c20-9310-003debd1947e',
        production: {
            label: 'Armaduras físicas e digitais',
            url: 'https://www.fxguide.com/fxfeatured/iron_man_-_rock_solid/'
        },
    },
    tron: {
        trailer: 'P78pl1FUXfA',
        watch: 'https://www.disneyplus.com/pt-br/browse/entity-02819aad-f773-4070-8f5f-c6048f984919',
        video: 'bMkvkifvZBE', videoLabel: 'Criação da moto de luz',
    },
    strange: {
        trailer: 'YUfWrIcX4zw',
        watch: 'https://www.disneyplus.com/pt-br/browse/entity-43a741e8-2369-4577-9bec-ef94f4aaae0b',
        video: '7GQjuLqVabM', videoLabel: 'Efeitos visuais da ILM',
    },
    jurassic: {
        trailer: '_jKEqDKpJLw',
        watch: 'https://tv.apple.com/br/movie/jurassic-park/umc.cmc.3bp8rj8ab9otj4ug279xhib2f',
        video: 'B4J9TBlFxAg', videoLabel: 'Ensaio com o T. rex animatrônico',
    },
    apes: {
        trailer: 'QzgWDG4QviU',
        watch: 'https://www.disneyplus.com/pt-br/browse/entity-5a4ea809-3032-453f-a1b7-78b38ebaa8d4',
        production: {
            label: 'Animação facial de Bad Ape',
            url: 'https://www.youtube.com/watch?v=0QliCSM6qKo'
        },
    },
    t2: {
        trailer: 'BuBD2s2NmEM',
        trailerLabel: 'Trailer da edição 3D',
        watch: 'https://tv.apple.com/br/movie/o-exterminador-do-futuro-2-o-julgamento-final/umc.cmc.1zt8xklrl4a6zim4n4iq2qyp2',
        video: 'Rkr3Nchh6oo', videoLabel: 'Efeitos práticos do T-1000',
    },
    playerone: {
        trailer: 'q_1OJNcTld0',
        watch: 'https://www.hbomax.com/br/pt/movie/09d36d79-eff3-4c2d-9300-bbd8ab11eaa5',
        production: {
            label: 'Como a ILM criou o OASIS',
            url: 'https://www.youtube.com/watch?v=KqVhbpBR8Lw'
        },
    },
    alita: {
        trailer: 'kLp9sjjoPqo',
        watch: 'https://www.disneyplus.com/pt-br/browse/entity-6b1c5a9b-3ca7-4d0f-be11-43b11ff08ee5',
        video: 'hOMuRopLgxg', videoLabel: 'Bastidores com a Wētā',
    },
    transformers: {
        trailer: 'CbX_SIz_9fk',
        watch: 'https://tv.apple.com/br/movie/transformers/umc.cmc.3fcj93vxd6o4wdku85sawi7in',
    },
    vanhelsing: {
        trailer: '7pBmXkyycWE',
        watch: 'https://tv.apple.com/br/movie/van-helsing-o-cacador-de-monstros/umc.cmc.34gvuujapq42s7wb1xfn9l870',
    },
    f1: {
        trailer: 'KsBNOAAXiCY',
        watch: 'https://tv.apple.com/br/movie/f1---o-filme/umc.cmc.3t6dvnnr87zwd4wmvpdx5came',
        video: '0mqyZjIGkew', videoLabel: 'Locações e cenários',
    },
    lotr: {
        trailer: 'WGAuIniKeEU',
        watch: 'https://www.hbomax.com/br/pt/movie/91054a4b-b3cd-44d9-b6d5-564a6ec01da1',
        production: {
            label: 'Animação de Gollum e efeitos da Wētā',
            url: 'https://www.youtube.com/watch?v=hB7HdWD7TBY'
        },
    },
    chainsaw: {
        trailer: 'Cb9F59uvA_0',
        watch: 'https://www.crunchyroll.com/pt-br/series/GVDHX8QNW/chainsaw-man',
    },
    jujutsu: {
        trailer: 'pkKu9hLT-t8',
        watch: 'https://www.crunchyroll.com/pt-br/series/GRDV0019R/jujutsu-kaisen',
        production: {
            label: 'Cenários 3D de Jujutsu Kaisen 0 (japonês)',
            url: 'https://cgworld.jp/article/202203-jujutsukaisen.html'
        },
    },
    demonslayer: {
        trailer: 't6MXHczeEqc',
        watch: 'https://www.crunchyroll.com/pt-br/series/GY5P48XEY/demon-slayer-kimetsu-no-yaiba',
        production: {
            label: 'Animação de Castelo Infinito com a ufotable',
            url: 'https://www.youtube.com/watch?v=FLB_sLTgbPk'
        },
    },
    frieren: {
        trailer: 'Iwr1aLEDpe4',
        watch: 'https://www.crunchyroll.com/pt-br/series/GG5H5XQX4/frieren-beyond-journeys-end',
        production: {
            label: 'Galeria de arte conceitual e cenários (japonês)',
            url: 'https://frieren-anime.jp/special/gallery/'
        },
    },
    solo: {
        trailer: '1ZrcPyhO54c',
        watch: 'https://www.crunchyroll.com/pt-br/series/GDKHZEJ0K/solo-leveling',
        production: {
            label: 'Visita ao estúdio A-1 Pictures',
            url: 'https://www.youtube.com/watch?v=yXKNwSGqcnc'
        },
    },
    bebop: {
        trailer: 'gY5nDXOtv_o',
        watch: 'https://www.crunchyroll.com/pt-br/series/GYVNXMVP6/cowboy-bebop',
        production: {
            label: 'Desenhos iniciais dos personagens',
            url: 'https://animationobsessive.substack.com/p/designing-the-characters-of-cowboy'
        },
    },
    vinland: {
        trailer: 'Ph50sNkApVM',
        trailerLabel: 'Trailer da 2ª temporada',
        watch: 'https://www.netflix.com/br/title/81249833',
        production: {
            label: 'Etapas de animação da WIT Studio (japonês)',
            url: 'https://www.youtube.com/watch?v=aerSAKRmeEs'
        },
    },
    myhero: {
        trailer: '3Ec6aZjaZfI',
        trailerLabel: 'Trailer da 4ª temporada',
        watch: 'https://www.crunchyroll.com/pt-br/series/G6NQ5DWZ6/my-hero-academia',
        production: {
            label: 'Composição digital da cena (japonês)',
            url: 'https://www.youtube.com/watch?v=ZLacXWVcpck'
        },
    },
    lazarus: {
        trailer: 'ZttXZK5k_8Y',
        watch: 'https://www.hbomax.com/br/pt/show/7479ef42-c1ac-4473-854e-5a5c35894e35',
        production: {
            label: 'Bastidores do Adult Swim',
            url: 'https://www.youtube.com/watch?v=umZDHIf6wgI'
        },
    },
    castlevania: {
        trailer: 'dNbT1vKXtXQ',
        trailerLabel: 'Teaser',
        watch: 'https://www.netflix.com/br/title/80095241',
        production: {
            label: 'Como o estúdio Powerhouse anima suas séries',
            url: 'https://www.youtube.com/watch?v=dO0dCVJB0nk'
        },
    },
    edgerunners: {
        trailer: 'OiR_lMNlJko',
        watch: 'https://www.netflix.com/br/title/81054853',
        production: {
            label: 'Do jogo ao anime com a CD Projekt Red',
            url: 'https://www.youtube.com/watch?v=ZL6buziNRWI'
        },
    },
    gachiakuta: {
        trailer: 'Df_9Dbkog2c',
        watch: 'https://www.crunchyroll.com/pt-br/series/GP5HJ84P7/gachiakuta',
        video: 'mQQF81ubINM', videoLabel: 'Entrevista com os criadores',
    },
    dororo: {
        trailer: 'YgHPBwLu0BA',
        watch: 'https://www.primevideo.com/-/pt/detail/0LONKPM6NF995K99X4MTNFMY2Z',
        production: {
            label: 'Conversa sobre o design de Hyakkimaru (japonês)',
            url: 'https://webnewtype.com/report/staff/179854.html'
        },
    },
    hellsparadise: {
        trailer: 'Rh3ZgIGjiRk',
        watch: 'https://www.crunchyroll.com/pt-br/series/GJ0H7Q5ZJ/hells-paradise',
        production: {
            label: 'Making of do primeiro episódio (japonês)',
            url: 'https://www.youtube.com/watch?v=EgycIUrsYhs'
        },
    },
};

const catalogLabels = {
    'www.netflix.com': 'Netflix',
    'www.disneyplus.com': 'Disney+',
    'www.primevideo.com': 'Prime Video',
    'www.crunchyroll.com': 'Crunchyroll',
    'www.hbomax.com': 'HBO Max',
    'tv.apple.com': 'Apple TV',
    'www.hogwartslegacy.com': 'Página oficial do jogo'
};

function showMedia(id) {
    const links = observatoryMedia[id];
    const data = seriesData[id];
    const media = seriesDialog.querySelector('.series-dialog__media');
    const image = document.getElementById('series-dialog-image');
    const actions = media.querySelector('div');
    actions.replaceChildren();
    image.hidden = true;
    image.removeAttribute('src');

    function addLink(label, url) {
        if (!url) return;
        const link = document.createElement('a');
        link.href = url;
        link.textContent = `${label} ↗`;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        actions.append(link);
    }

    if (links?.trailer) {
        const youtube = !links.trailer.startsWith('https://');
        if (youtube) {
            image.src = `https://img.youtube.com/vi/${links.trailer}/hqdefault.jpg`;
            image.alt = `Prévia de ${data.title}`;
            image.hidden = false;
        }
        addLink(links.trailerLabel || 'Trailer', youtube ? `https://www.youtube.com/watch?v=${links.trailer}` : links.trailer);
    }
    if (links?.video) addLink(links.videoLabel, `https://www.youtube.com/watch?v=${links.video}`);
    if (links?.production) addLink(links.production.label, links.production.url);
    addLink(data.makingOfLabel?.replace(/ ↗$/, '') || 'Bastidores da produção', data.makingOf);
    if (links?.watch) addLink(catalogLabels[new URL(links.watch).hostname], links.watch);
    media.hidden = !actions.childElementCount;
}

document.getElementById('series-dialog-image').addEventListener('error', event => {
    event.target.hidden = true;
});

let seriesPreviousFocus;

function openSeries(id) {
    const data = seriesData[id];
    if (!data) return;
    seriesPreviousFocus = document.activeElement;
    document.getElementById('series-dialog-category').textContent = data.category;
    document.getElementById('series-dialog-title').textContent = data.title;
    document.getElementById('series-dialog-lead').textContent = data.lead;
    const rating = seriesDialog.querySelector('.series-dialog__rating');
    rating.hidden = !data.score;
    const isStudyRating = Object.hasOwn(filmRatings, id) || Object.hasOwn(cgiRatings, id) || Object.hasOwn(animeRatings, id) || data.category.startsWith('Jogo');
    document.getElementById('series-dialog-rating-label').textContent = isStudyRating ? 'Relevância para estudo · sugestão' : 'Avaliação geral do estúdio · exemplo';
    document.getElementById('series-dialog-rating-note').textContent = isStudyRating
        ? 'Esta nota indica a relevância da obra para estudar as áreas abaixo, não sua qualidade geral. O estúdio pode ajustar os critérios e valores.'
        : 'Notas ilustrativas para testar o formato. O estúdio definirá as avaliações finais.';
    if (data.score) {
        document.getElementById('series-dialog-score').textContent = `${data.score}/5`;
        document.getElementById('series-dialog-stars').style.setProperty('--score', `${Number(data.score.replace(',', '.')) * 20}%`);
    }
    const criteria = document.getElementById('series-dialog-criteria');
    criteria.replaceChildren(...(data.criteria || []).map(([name, score]) => {
        const row = document.createElement('li');
        const label = document.createElement('span');
        const value = document.createElement('strong');
        label.textContent = name;
        value.textContent = `${score}/5`;
        row.append(label, value);
        return row;
    }));
    const study = document.getElementById('series-dialog-study');
    study.replaceChildren(...data.study.map(point => {
        const li = document.createElement('li');
        li.textContent = point;
        return li;
    }));
    document.getElementById('series-dialog-exercise').textContent = data.exercise;
    showMedia(id);
    seriesDialog.querySelectorAll('details').forEach(details => { details.open = false; });
    seriesDialog.showModal();
}

document.getElementById('series-dialog-close').addEventListener('click', () => seriesDialog.close());
seriesDialog.addEventListener('click', event => { if (event.target === seriesDialog) seriesDialog.close(); });
seriesDialog.addEventListener('close', () => seriesPreviousFocus?.focus({ preventScroll: true }));

function makeCard(item) {
    const card = document.createElement('button');
    card.className = 'resource-card';
    card.type = 'button';
    card.setAttribute('aria-controls', 'filter-options');
    card.setAttribute('aria-pressed', 'false');
    card.addEventListener('click', () => selectResource(item, card));

    const top = document.createElement('span');
    top.className = 'resource-card__top';
    const icon = document.createElement('span');
    icon.className = 'resource-card__icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = item.icon;
    const status = document.createElement('span');
    status.className = 'resource-card__status';
    const hasLinkedEntry = Object.values(resourceEntries[item.title] || {})
        .some(entries => entries.some(entry => entry.href || entry.seriesId));
    status.textContent = item.href || hasLinkedEntry ? 'Disponível' : 'Em preparação';
    top.append(icon, status);

    const type = document.createElement('span');
    type.className = 'resource-card__type';
    type.textContent = item.type;
    const heading = document.createElement('span');
    heading.className = 'resource-card__title';
    heading.textContent = item.title;
    const copy = document.createElement('span');
    copy.className = 'resource-card__description';
    copy.textContent = item.description;

    const action = document.createElement('span');
    action.className = 'resource-card__action';
    action.textContent = 'Explorar categorias →';

    card.append(top, type, heading, copy, action);
    return card;
}

function selectResource(item, card, reveal = true) {
    carousel.querySelectorAll('.resource-card').forEach(button => {
        const active = button === card;
        button.classList.toggle('is-selected', active);
        button.setAttribute('aria-pressed', String(active));
    });
    filterTitle.textContent = item.title;
    filterDescription.textContent = item.description;
    const filters = filterGroups[item.title] || [];
    const buttons = filters.map(label => {
        const button = document.createElement('button');
        button.className = 'filter-chip';
        button.type = 'button';
        button.textContent = label;
        button.setAttribute('aria-pressed', 'false');
        button.addEventListener('click', () => selectFilter(item, label));
        return button;
    });
    filterOptions.replaceChildren(...buttons);
    if (filters.length) selectFilter(item, filters[0]);
    if (!reveal) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (window.matchMedia('(max-width: 750px)').matches) {
        filterPanel.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    } else {
        const filterTop = filterPanel.getBoundingClientRect().top - mapGuideDetails.getBoundingClientRect().top + mapGuideDetails.scrollTop - 16;
        mapGuideDetails.scrollTo({ top: filterTop, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
}

function selectFilter(item, label) {
    filterOptions.querySelectorAll('.filter-chip').forEach(button => {
        const active = button.textContent === label;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
    });
    selectedFilterTitle.textContent = label;
    if (item.title === 'Filmes') {
        filterDescription.textContent = label === 'Animação 3D'
            ? 'Filmes para observar animação, direção de arte e narrativa visual. As notas indicam a relevância de cada obra para estudar essas áreas, não sua qualidade geral como filme.'
            : 'Filmes para estudar efeitos visuais e a integração de CGI com atores e cenários reais. As notas indicam a relevância de cada obra para esse estudo, não sua qualidade geral como filme.';
    }
    if (item.title === 'Jogos' && label === 'Arte') {
        filterDescription.textContent = 'Jogos para observar ambientes, efeitos visuais, personagens e criaturas. As notas indicam relevância para estudo, não a qualidade geral do jogo.';
    }
    if (item.title === 'Animes') {
        filterDescription.textContent = 'Obras para estudar desenho, cor, movimento, composição e emoção. Em algumas, o 3D também é um ponto de observação. As notas indicam relevância para estudo, não a qualidade geral da obra.';
    }
    filterResult.scrollTop = 0;
    const categoryEntries = resourceEntries[item.title] || {};
    const entries = item.title === 'Texturas e materiais' && label === 'Todos'
        ? Object.values(categoryEntries).flat()
        : categoryEntries[label] || (item.href ? [{ title: item.action || item.title, href: item.href }] : []);
    if (!entries.length) {
        const empty = document.createElement('p');
        empty.className = 'resource-index__empty';
        empty.textContent = 'Os itens desta subcategoria aparecerão aqui.';
        filterResult.replaceChildren(empty);
        return;
    }
    const list = document.createElement('ol');
    list.className = 'resource-index__list';
    entries.forEach(entry => {
        const row = document.createElement('li');
        const content = document.createElement(entry.seriesId ? 'button' : entry.href ? 'a' : 'span');
        content.className = 'resource-index__item';
        if (entry.seriesId) {
            content.type = 'button';
            content.addEventListener('click', () => openSeries(entry.seriesId));
        }
        if (entry.href) {
            content.href = entry.href;
            if (/^https?:\/\//.test(entry.href)) {
                content.target = '_blank';
                content.rel = entry.affiliate ? 'sponsored noopener noreferrer' : 'noopener noreferrer';
            }
        }
        const name = document.createElement('strong');
        name.textContent = entry.title;
        const state = document.createElement('small');
        state.textContent = entry.href || entry.seriesId ? [entry.note, 'Abrir →'].filter(Boolean).join(' · ') : 'Em preparação';
        content.append(name, state);
        row.append(content);
        list.append(row);
    });
    if (entries.some(entry => entry.affiliate)) {
        const disclosure = document.createElement('p');
        disclosure.className = 'resource-index__disclosure';
        disclosure.textContent = 'Links de afiliado do Mercado Livre: o estúdio pode receber uma comissão se você comprar por eles, sem custo adicional para você. Confira as condições no anúncio.';
        filterResult.replaceChildren(disclosure, list);
    } else {
        filterResult.replaceChildren(list);
    }
}

function updateControls() {
    previous.disabled = carousel.scrollLeft <= 2;
    next.disabled = carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 2;
}

function selectPlace(key) {
    const place = places[key];
    if (!place) return;

    title.textContent = place.name;
    description.textContent = place.description;
    kicker.textContent = `Lugar selecionado · ${place.items.length} tipos de recurso`;
    carousel.setAttribute('aria-label', `Recursos: ${place.name}`);
    carousel.replaceChildren(...place.items.map(makeCard));
    carousel.scrollLeft = 0;
    selectResource(place.items[0], carousel.firstElementChild, false);
    mapGuideDetails.scrollTop = 0;

    placeButtons.forEach(button => {
        const active = button.dataset.category === key;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
    });
    requestAnimationFrame(updateControls);
}

function scrollCards(direction) {
    const firstCard = carousel.firstElementChild;
    if (!firstCard) return;
    const gap = parseFloat(getComputedStyle(carousel).columnGap) || 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    carousel.scrollBy({ left: direction * (firstCard.getBoundingClientRect().width + gap), behavior: reducedMotion ? 'auto' : 'smooth' });
}

placeButtons.forEach(button => button.addEventListener('click', () => selectPlace(button.dataset.category)));
previous.addEventListener('click', () => scrollCards(-1));
next.addEventListener('click', () => scrollCards(1));
carousel.addEventListener('scroll', updateControls, { passive: true });
window.addEventListener('resize', updateControls);
new ResizeObserver(() => {
    mapGuide.style.height = `${mapStage.getBoundingClientRect().height}px`;
}).observe(mapStage);

selectPlace('forja');
