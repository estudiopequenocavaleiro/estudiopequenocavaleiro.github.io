/* Temas da vitrine. As imagens permanecem nas apresentações de cada área. */
const projects = [
    { title: 'ARTE', description: 'Criamos imagens, personagens e objetos em 3D para apresentar ideias, construir identidades e explorar mundos. Da primeira forma ao acabamento final, cada escolha visual responde ao propósito do projeto.', image: 'images/otimizadas/Modelagem_G.jpg', thumbnail: 'images/otimizadas/Modelagem_P.jpg' },
    { title: 'CINEMA', description: 'Damos movimento e atmosfera a personagens e cenas. Rigging, animação e efeitos visuais ajudam a transformar uma ideia em uma experiência que pode ser vista e sentida.', image: 'images/otimizadas/Rig_G.jpg', thumbnail: 'images/otimizadas/Rig_P.jpg' },
    { title: 'IMPRESSÃO 3D', description: 'Levamos ideias para fora da tela. Modelamos, testamos e produzimos peças físicas considerando tamanho, material, finalidade e acabamento.', image: 'images/otimizadas/3DPrint_G.jpg', thumbnail: 'images/otimizadas/3DPrint_P.jpg' },
    { title: 'GAMES', description: 'Unimos arte, regras e programação para criar experiências interativas. Podemos participar de uma etapa da produção ou desenvolver um jogo desde o protótipo.', image: 'images/otimizadas/Games_G.jpg', thumbnail: 'images/otimizadas/Games_P.jpg' },
    { title: 'TECNOLOGIA', description: 'Desenvolvemos sites, ferramentas digitais e experimentos maker que aproximam pessoas, processos e tecnologia. Cada solução começa pelo problema que precisa resolver.', image: 'images/otimizadas/Programacao_G.jpg', thumbnail: 'images/otimizadas/Programacao_P.jpg' },
    { title: 'EDUCAÇÃO', description: 'Compartilhamos processos de criação em cursos, mentorias, encontros e treinamentos feitos para diferentes públicos e objetivos.', image: 'images/otimizadas/Ensino_G.jpg', thumbnail: 'images/otimizadas/Ensino_P.jpg' }
];

function service(title, summary, text, related = ['Projeto 001', 'Projeto 002']) {
    return { title, summary, text, related };
}

/* A segunda camada apresenta serviços; a janela mostra detalhes e projetos relacionados. */
const worksByTheme = [
    [
        service('Modelagem', 'Personagens, objetos e cenários criados para o uso e a linguagem visual de cada projeto.', [
            'Podemos partir de um desenho, uma referência ou uma necessidade concreta para construir o modelo em 3D. Forma, proporção e nível de detalhe mudam conforme o destino da peça.',
            'A entrega pode ser preparada para apresentação, animação, jogos ou fabricação, de acordo com o escopo combinado.'
        ]),
        service('Escultura', 'Exploração de formas orgânicas e detalhes para personagens, criaturas e objetos.', [
            'A escultura digital permite experimentar expressão, silhueta e superfície com liberdade. Ela pode servir a uma imagem final, a um modelo de jogo ou a uma peça para impressão.',
            'Definimos o acabamento e a preparação técnica pensando no uso que virá depois.'
        ]),
        service('Textura', 'Materiais e superfícies que ajudam a contar a história de cada criação.', [
            'Cor, desgaste, relevo e acabamento dão contexto ao modelo. Podemos seguir uma direção estilizada ou buscar uma aparência mais próxima do real.',
            'A textura é planejada para funcionar no ambiente de destino, seja uma imagem, animação ou jogo.'
        ]),
        service('Render', 'Imagens finais que apresentam o projeto com luz, composição e intenção.', [
            'O render reúne modelo, material, iluminação e câmera para comunicar o que importa. Pode mostrar um produto, construir uma cena ou registrar uma etapa do processo.',
            'Escolhemos enquadramentos e formatos conforme a apresentação desejada.'
        ])
    ],
    [
        service('Rigging', 'Estruturas e controles para preparar personagens e objetos para a animação.', [
            'Um rig bem pensado facilita movimentos expressivos e ajustes durante a produção. Planejamos controles de acordo com o tipo de personagem e com as ações que ele precisa realizar.',
            'A preparação pode atender a uma cena curta, a ciclos de animação ou a um fluxo de jogo.'
        ]),
        service('Animação', 'Movimento, ritmo e atuação para comunicar ações e emoções.', [
            'Do gesto mais simples a uma pequena sequência, a animação dá vida a personagens e ideias. Trabalhamos a leitura da ação e o ritmo da cena antes de refinar detalhes.',
            'O resultado pode ser usado em vídeos, apresentações, jogos e experiências interativas.'
        ]),
        service('VFX', 'Efeitos visuais para ampliar a atmosfera e a narrativa de uma cena.', [
            'Luz, partículas, composição e outros efeitos podem reforçar uma ação ou integrar elementos diferentes em uma imagem.',
            'A solução visual é escolhida pelo que a história precisa mostrar, considerando o formato e a escala da produção.'
        ])
    ],
    [
        service('Modelagem para impressão', 'Arquivos 3D criados ou ajustados para se tornarem peças físicas.', [
            'Uma peça impressa precisa funcionar fora da tela. Consideramos medidas, espessura, encaixes e orientação de impressão desde a modelagem.',
            'Também podemos avaliar arquivos existentes e indicar ajustes antes de produzir.'
        ]),
        service('Impressão', 'Produção de objetos personalizados, peças e pequenos lotes.', [
            'Definimos material, escala, acabamento e viabilidade conforme a finalidade da peça. O orçamento considera o modelo, o tempo de máquina e as etapas posteriores.',
            'A impressão pode atender a objetos de apresentação, componentes e criações autorais.'
        ]),
        service('Prototipagem', 'Testes físicos para avaliar forma, uso e encaixe antes da versão final.', [
            'Um protótipo ajuda a perceber o que uma imagem digital não mostra: proporção na mão, resistência, montagem e pontos de melhoria.',
            'Podemos produzir versões sucessivas e usar o resultado de cada teste para orientar a próxima decisão.'
        ])
    ],
    [
        service('Arte para jogos', 'Personagens, cenários, objetos e interfaces pensados para experiências interativas.', [
            'A arte de um jogo precisa ser expressiva e funcionar dentro das limitações e possibilidades do projeto. Criamos uma linguagem visual coerente com as mecânicas e com o público.',
            'Os arquivos podem ser preparados para integração no motor do jogo.'
        ]),
        service('Programação', 'Mecânicas, sistemas e interações que fazem o jogo responder ao jogador.', [
            'Partimos da experiência desejada e construímos sistemas que possam ser testados cedo. Protótipos ajudam a descobrir o que funciona antes de ampliar a produção.',
            'A implementação pode cobrir uma mecânica específica ou compor uma experiência maior.'
        ]),
        service('Desenvolvimento de games', 'Criação de jogos que conectam conceito, arte, regras e tecnologia.', [
            'Um jogo completo pede decisões em várias frentes. Organizamos o trabalho desde a ideia e o protótipo até a produção e os testes.',
            'O escopo pode variar de uma experiência curta a um projeto desenvolvido com parceiros.'
        ])
    ],
    [
        service('Dev web', 'Sites e experiências para apresentar, organizar ou experimentar uma ideia online.', [
            'Planejamos a navegação a partir do que o visitante precisa encontrar e fazer. O visual e a implementação acompanham a identidade e o conteúdo do projeto.',
            'Podemos criar páginas de apresentação, portfólios e experiências interativas para navegador.'
        ]),
        service('Ferramentas digitais', 'Aplicações criadas para tornar apresentações e decisões técnicas mais claras.', [
            'O Contracena nasceu das aulas e demonstrações do estúdio. Ele permite organizar programas, monitores e imagens em cenas e escolher o que o público vê enquanto você continua trabalhando no seu ambiente. A janela de apresentação pode ir para outra tela ou ser compartilhada em uma aula online.',
            'Durante a apresentação, você pode destacar o cursor, desenhar, usar um foco de luz e congelar ou ocultar a imagem. O aplicativo está disponível para Windows, com instalador e versão portátil no GitHub.',
            'Para quem está planejando um computador, o Laboratório do PC ajuda a comparar peças, revisar a montagem e gerar uma lista de compras em PDF. Você também o encontra em Recursos, com o Sábio da Floresta.'
        ], [
            { name: 'Contracena', description: 'Apresente aulas e demonstrações com cenas, destaques e controle do que o público vê.', action: 'Baixar no GitHub', href: 'https://github.com/estudiopequenocavaleiro/contracena/releases' },
            { name: 'Laboratório do PC', description: 'Monte uma configuração, confira as escolhas e gere sua lista de compras.', action: 'Abrir ferramenta', href: '../recursos/ferramentas/laboratorio-do-pc/index.html' }
        ]),
        service('Projetos maker', 'Protótipos que combinam software, eletrônica e objetos físicos.', [
            'Projetos maker permitem testar relações entre o mundo digital e o físico. Podemos estudar uma interação, montar um protótipo e observar como as pessoas o utilizam.',
            'O formato pode ser uma instalação, ferramenta, demonstração ou experiência de aprendizagem.'
        ])
    ],
    [
        service('Cursos', 'Percursos de aprendizagem para desenvolver habilidades em criação digital.', [
            'Organizamos os conteúdos em uma sequência que permita praticar, errar e avançar. O formato pode ser online ou presencial, conforme o assunto e o público.',
            'Os cursos do estúdio podem combinar modelagem, animação, jogos, impressão 3D e outras áreas.'
        ]),
        service('Mentorias', 'Acompanhamento individual para uma habilidade ou projeto em desenvolvimento.', [
            'A mentoria pode começar por uma dúvida, um portfólio ou uma ideia que precisa sair do papel. Identificamos prioridades e combinamos prática com retorno sobre as escolhas.',
            'Foco, frequência e formato são definidos conforme o momento de cada pessoa.'
        ]),
        service('Workshops', 'Encontros práticos para experimentar uma técnica ou processo.', [
            'Em um workshop, a proposta é colocar a mão na massa em um tempo concentrado. O conteúdo pode ser adaptado ao repertório e ao objetivo do grupo.',
            'Ao final, os participantes levam um exercício, protótipo ou caminho claro para continuar.'
        ], [
            { name: 'Modelagem 3D', href: 'workshops/modelagem-3d.html' },
            { name: 'Escultura digital', href: 'workshops/escultura-digital.html' },
            { name: 'Animação 3D', href: 'workshops/animacao-3d.html' },
            { name: 'Impressão 3D', href: 'workshops/impressao-3d.html' },
            { name: 'VFX com Blender', href: 'workshops/vfx-blender.html' },
            { name: 'Desenvolvimento de jogos com Godot', href: 'workshops/game-dev-godot.html' }
        ]),
        service('Palestras', 'Conversas sobre criação, tecnologia, processo e aprendizagem.', [
            'Compartilhamos experiências de projetos, ferramentas e escolhas de produção em encontros para escolas, comunidades e eventos.',
            'A abordagem pode ser introdutória ou aprofundar um tema específico, sempre com espaço para perguntas.'
        ], ['PUC Game Show', 'Maker Faire']),
        service('Treinamentos empresariais', 'Formação prática construída em torno dos desafios de uma equipe.', [
            'Um treinamento útil começa pelo trabalho que as pessoas precisam realizar. Podemos planejar exercícios, ferramentas e acompanhamento para um processo específico.',
            'Também estudamos simuladores como apoio à aprendizagem. Cada proposta depende do desafio e do escopo definidos com a empresa.'
        ]),
        service('Materiais didáticos', 'Guias e recursos para apoiar o estudo dentro e fora das aulas.', [
            'Materiais didáticos ajudam a organizar conceitos, oferecer referências e apoiar a prática no ritmo de cada aluno.',
            'Podem assumir a forma de textos, atividades, vídeos e páginas interativas, conforme o objetivo de aprendizagem.'
        ], ['Guia para artistas iniciantes', 'Projeto 002'])
    ]
];
