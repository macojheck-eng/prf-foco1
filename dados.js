const materiaisEstudo = [
    {
        id: "mat_1",
        materia: "Legislação de Trânsito",
        titulo: "1. Sistema Nacional de Trânsito (SNT) e Competências da PRF (Art. 20 CTB)",
        conteudo: "A PRF integra o SNT como órgão executivo rodoviário e de fiscalização da União. Compete à PRF, no âmbito das rodovias e estradas federais: realizar o patrulhamento ostensivo, aplicar e arrecadar multas por infrações de trânsito, efetuar levantamento dos locais de sinistros (acidentes) de trânsito, realizar perícia administrativa nos locais de acidentes e recolher animais soltos na pista.",
        bizu: "💡 PEGADINHA CEBRASPE: A PRF NÃO julga recursos de multas por ela aplicadas! Quem julga o recurso em 1ª instância é a JARI (Junta Administrativa de Recursos de Infrações) que funciona junto ao órgão."
    },
    {
        id: "mat_2",
        materia: "Legislação de Trânsito",
        titulo: "2. Crimes de Trânsito (Arts. 302 a 312-B do CTB)",
        conteudo: "Homicídio culposo na direção de veículo (Art. 302): detenção de 2 a 4 anos. Se o agente estiver sob influência de álcool ou substância psicoativa: RECLUSÃO de 5 a 8 anos (não cabe fiança pelo delegado). Embriaguez ao volante (Art. 306): crime de perigo abstrato — consuma-se com concentração ≥ 6 dg/L de sangue ou ≥ 0,3 mg/L de ar alveolar, ou sinais notórios de alteração psicomotora.",
        bizu: "💡 BIZU DE PROVA: Nos crimes de homicídio culposo (Art. 302) e lesão corporal culposa (Art. 303) na direção de veículo, NÃO se impõe prisão em flagrante nem se exige fiança se o condutor prestar pronto e integral socorro à vítima (Art. 301 CTB)."
    },
    {
        id: "mat_3",
        materia: "Legislação de Trânsito",
        titulo: "3. Medidas Administrativas vs. Penalidades (Arts. 256 e 269 CTB)",
        conteudo: "Penalidades (aplicadas pela autoridade de trânsito após processo): Advertência por escrito, Multa, Suspensão do direito de dirigir, Cassação da CNH, Cassação da PPD e Frequência obrigatória em curso de reciclagem. Medidas Administrativas (aplicadas pelo agente na abordagem, começam com R ou T): Retenção do veículo, Remoção do veículo, Recolhimento da CNH/PPD/CRV/CRLV, Transbordo do excesso de carga, Realização de teste de alcoolemia.",
        bizu: "💡 MNEMÔNICO: Medidas Administrativas começam com R ou T (Retenção, Remoção, Recolhimento, Transbordo, Teste). Advertência e Suspensão são PENALIDADES."
    },
    {
        id: "mat_4",
        materia: "Legislação de Trânsito",
        titulo: "4. Resoluções do CONTRAN mais cobradas na PRF",
        conteudo: "Resolução 432/2013 (Alcoolemia): margem de erro do etilômetro é descontada (medição de 0,04 mg/L zera e não gera infração administrativa; a partir de 0,05 mg/L já é infração gravíssima; a partir de 0,34 mg/L configura crime do Art. 306). Resolução 918/2022: regras de notificação de autuação (prazo máximo de 30 dias para expedição). Resolução 993/2023: limites de peso e dimensões de veículos (largura máxima: 2,60m; altura máxima: 4,40m).",
        bizu: "💡 ATENÇÃO: Recusar-se a fazer o teste do bafômetro (Art. 165-A) gera infração autônoma gravíssima (multa 10x + suspensão de 12 meses), mesmo sem sinais de embriaguez!"
    },
    {
        id: "mat_5",
        materia: "Língua Portuguesa",
        titulo: "1. Conectivos, Reescrita e Sintaxe (Base Cebraspe)",
        conteudo: "O Cebraspe avalia se a troca de conjunções altera o sentido ou a gramática. Concessivas (embora, conquanto, posto que, ainda que, mesmo que) exigem verbo no subjuntivo. Explicativas/Causais (visto que, já que, uma vez que, porquanto). Adversativas (contudo, todavia, entretanto, no entanto, porém).",
        bizu: "💡 PEGADINHA CLÁSSICA: 'Posto que' tem sentido CONCESSIVO (equivale a 'embora'), e NÃO causal! Já 'porquanto' tem sentido CAUSAL/EXPLICATIVO (equivale a 'porque')."
    },
    {
        id: "mat_6",
        materia: "Língua Portuguesa",
        titulo: "2. Crase e Colocação Pronominal",
        conteudo: "Ocorre crase na fusão da preposição 'a' com o artigo definido 'a' ou pronome demonstrativo 'aquele(a)'. Crase facultativa: antes de pronome possessivo feminino singular ('à minha viatura'), antes de nome próprio feminino ('à Maria') e após a preposição 'até' ('até à fronteira'). Próclise obrigatória com palavras atrativas: negação (não, nunca), pronomes relativos (que, onde), advérbios sem vírgula e conjunções subordinativas.",
        bizu: "💡 REGRA DE OURO: Nunca use crase antes de verbo, palavra masculina, pronomes pessoais/indefinidos e expressões com palavras repetidas (dia a dia, frente a frente)."
    },
    {
        id: "mat_7",
        materia: "RLM e Física",
        titulo: "1. Tabelas-Verdade e Negação de Proposições (RLM)",
        conteudo: "Negação do 'E' (P ∧ Q): nega tudo e troca por 'OU' (~P ∨ ~Q). Negação do 'OU' (P ∨ Q): nega tudo e troca por 'E' (~P ∧ ~Q). Negação do 'SE... ENTÃO' (P → Q): mantém a primeira E nega a segunda (P ∧ ~Q — regra do MANÉ). Equivalência do 'SE... ENTÃO': contrapositiva (~Q → ~P) ou regra do NEYMAR (~P ∨ Q).",
        bizu: "💡 BIZU: A condicional (P → Q) só é FALSA quando a primeira parte for Verdadeira e a segunda for Falsa (Vera Fischer = Falsa)."
    },
    {
        id: "mat_8",
        materia: "RLM e Física",
        titulo: "2. Cinemática, Dinâmica e Colisões (Física na PRF)",
        conteudo: "Conversão de velocidade: km/h para m/s divide por 3,6 (ex: 72 km/h = 20 m/s; 108 km/h = 30 m/s). Equação de Torricelli (usada para calcular distância de frenagem sem tempo): V² = V0² + 2·a·ΔS. Quantidade de Movimento (Q = m·v) conserva-se em qualquer colisão isolada (elástica ou inelástica).",
        bizu: "💡 APLICAÇÃO PRÁTICA: A força de atrito durante uma freada brusca com rodas travadas é Fat = μ · N (onde N = m·g em pista plana). A aceleração de frenagem vale a = -μ·g, ou seja, independe da massa do veículo!"
    },
    {
        id: "mat_9",
        materia: "Informática",
        titulo: "Segurança da Informação, Malwares e Redes",
        conteudo: "Phishing: técnica de engenharia social para enganar o usuário e roubar credenciais via links/e-mails falsos. Ransomware: sequestra dados por meio de criptografia e exige resgate. Firewall: atua como barreira controlando o tráfego de rede com base em regras de portas e IPs.",
        bizu: "💡 DIFERENÇA IMPORTANTE: Vírus precisa de um arquivo hospedeiro e execução pelo usuário para se propagar. Worm propaga-se automaticamente pela rede explorando vulnerabilidades, sem precisar de hospedeiro."
    },
    {
        id: "mat_10",
        materia: "Ética e Geopolítica",
        titulo: "Decreto 1.171/94 (Ética) e Geopolítica das Rodovias",
        conteudo: "Ética: A Comissão de Ética só pode aplicar a pena de CENSURA (fundamentada em parecer assinado por todos os integrantes). Geopolítica: A malha rodoviária brasileira concentra mais de 60% do transporte de cargas do país. Destaque para o Arco Norte (escoamento de grãos via BR-163 e BR-364) e faixas de fronteira (150 km de largura).",
        bizu: "💡 BIZU DE ÉTICA: Para o servidor público, cortesia, boa vontade e cuidado são deveres éticos, e deixar o cidadão esperando em longas filas constitui grave dano moral ao usuário."
    },
    {
        id: "mat_11",
        materia: "Língua Estrangeira",
        titulo: "Estratégia de Leitura e Falsos Cognatos (Inglês/Espanhol)",
        conteudo: "No Cebraspe, as questões de Inglês ou Espanhol são 100% interpretação de textos jornalísticos ou policiais. Atenção aos falsos cognatos em Inglês: 'actually' (na verdade), 'pretend' (fingir), 'policy' (política/diretriz). Em Espanhol: 'esposas' (algemas), 'apellido' (sobrenome), 'borracho' (embriagado).",
        bizu: "💡 DICA DE PROVA: Leia primeiro o item do Cebraspe, localize as palavras-chave no texto e verifique se a assertiva não extrapola o sentido original."
    },
    {
        id: "mat_12",
        materia: "Direito Constitucional",
        titulo: "Art. 5º (Direitos Fundamentais) e Art. 144 (Segurança Pública)",
        conteudo: "Inviolabilidade domiciliar (Art. 5º, XI): a casa é asilo inviolável, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro (a qualquer hora), ou, durante o dia, por determinação judicial. Art. 144: A PRF destina-se ao patrulhamento ostensivo das rodovias federais.",
        bizu: "💡 JURISPRUDÊNCIA STF: Em crimes permanentes (tráfico de drogas ou posse ilegal de arma dentro de casa), o flagrante se prolonga no tempo, mas a entrada forçada sem mandado exige fundadas razões devidamente justificadas."
    },
    {
        id: "mat_13",
        materia: "Direito Administrativo",
        titulo: "Poderes Administrativos, Atos e Improbidade (Lei 8.429/92)",
        conteudo: "Poder de Polícia: atividade do Estado que limita ou disciplina direito, interesse ou liberdade em prol do interesse público. Atributos: Discricionariedade, Autoexecutoriedade e Coercibilidade (DAC). Improbidade Administrativa: após a Lei 14.230/2021, EXIGE-SE DOLO específico em todas as modalidades (não existe mais improbidade culposa).",
        bizu: "💡 BIZU DE PROVA: A multa de trânsito possui autoexecutoriedade para ser LAVRADA pelo agente, mas NÃO possui autoexecutoriedade para ser COBRADA à força (exige execução fiscal judicial)."
    },
    {
        id: "mat_14",
        materia: "Direito Penal",
        titulo: "Crimes contra a Administração Pública (Peculato, Concussão, Corrupção)",
        conteudo: "Peculato (Art. 312 CP): apropriar-se o funcionário público de dinheiro, valor ou bem móvel de que tem a posse em razão do cargo, ou desviá-lo. Concussão (Art. 316 CP): EXIGIR vantagem indevida. Corrupção Passiva (Art. 317 CP): SOLICITAR, RECEBER ou ACEITAR promessa de vantagem indevida.",
        bizu: "💡 DIFERENÇA CHAVE: Concussão = EXIGIR (crime formal, consuma-se com a mera exigência). Corrupção Passiva = SOLICITAR / RECEBER / ACEITAR PROMESSA."
    },
    {
        id: "mat_15",
        materia: "Direito Processual Penal",
        titulo: "Inquérito Policial e Prisão em Flagrante (Arts. 301 a 310 CPP)",
        conteudo: "Qualquer do povo PODE e as autoridades policiais e seus agentes DEVEM prender quem quer que seja encontrado em flagrante delito (Art. 301 CPP). Após a prisão em flagrante, o preso deve ser apresentado ao juiz em até 24 horas para Audiência de Custódia (Art. 310 CPP).",
        bizu: "💡 BIZU DE PROVA: O Inquérito Policial é inquisitório, sigiloso, escrito, dispensável e indisponível (o delegado não pode mandar arquivar autos de inquérito - Art. 17 CPP)."
    },
    {
        id: "mat_16",
        materia: "Legislação Especial",
        titulo: "Lei de Drogas, Desarmamento e Abuso de Autoridade (13.869/19)",
        conteudo: "Lei de Drogas: o tráfico privilegiado (Art. 33, § 4º — primário, bons antecedentes, sem dedicação ao crime) NÃO é crime hediondo. Abuso de Autoridade: exige finalidade específica de prejudicar outrem, beneficiar a si/terceiro ou agir por mero capricho.",
        bizu: "💡 ATENÇÃO NA LEI DE ABUSO: A divergência na interpretação de lei ou na avaliação de fatos e provas NÃO configura abuso de autoridade (vedação ao crime de hermenêutica)."
    },
    {
        id: "mat_17",
        materia: "Direitos Humanos",
        titulo: "Pacto de San José e Uso da Força (Lei 13.060/14)",
        conteudo: "Pacto de San José: proíbe prisão civil por dívida, salvo obrigação alimentícia (SV 25 STF). Uso da Força: agentes devem priorizar instrumentos de menor potencial ofensivo sempre que não colocar em risco a integridade física dos policiais.",
        bizu: "💡 PROIBIÇÃO ABSOLUTA: É vedado o uso de arma de fogo contra pessoa em fuga que esteja desarmada ou que não represente risco imediato de morte ou lesão grave."
    }
];

const bancoQuestoes = [
    {
        id: 1,
        materia: "Legislação de Trânsito",
        banca: "Cebraspe - PRF (Adaptada)",
        enunciado: "O condutor que, na direção de veículo automotor, praticar homicídio culposo sob a influência de álcool não poderá obter fiança arbitrada pela autoridade policial, respondendo por crime punido com reclusão.",
        gabarito: "C",
        comentario: "CERTO. Conforme o Art. 302, § 3º do CTB, se o agente conduz veículo automotor sob influência de álcool ou substância psicoativa, a pena é de reclusão de 5 a 8 anos, o que impede o arbitramento de fiança pelo delegado de polícia."
    },
    {
        id: 2,
        materia: "Legislação de Trânsito",
        banca: "Cebraspe - PRF 2021",
        enunciado: "A advertência por escrito e a suspensão do direito de dirigir constituem medidas administrativas que podem ser aplicadas diretamente pelo agente da autoridade de trânsito no momento da abordagem.",
        gabarito: "E",
        comentario: "ERRADO. Advertência por escrito e suspensão do direito de dirigir são PENALIDADES (Art. 256 do CTB), aplicadas pela autoridade de trânsito após o devido processo legal, e não medidas administrativas imediatas."
    },
    {
        id: 3,
        materia: "Legislação de Trânsito",
        banca: "Cebraspe - PRF (Adaptada)",
        enunciado: "De acordo com as resoluções do CONTRAN sobre fiscalização de alcoolemia, a recusa do condutor em submeter-se ao teste do etilômetro configura infração administrativa gravíssima, ainda que o agente não constate sinais de alteração da capacidade psicomotora.",
        gabarito: "C",
        comentario: "CERTO. O Art. 165-A do CTB tipifica a mera recusa como infração autônoma gravíssima, com multa multiplicada por 10 e suspensão do direito de dirigir por 12 meses."
    },
    {
        id: 4,
        materia: "Língua Portuguesa",
        banca: "Cebraspe - PRF 2021",
        enunciado: "No período 'Os policiais mantiveram a barreira na rodovia, porquanto havia risco iminente de deslizamento', a conjunção 'porquanto' pode ser substituída por 'embora' sem alteração do sentido original.",
        gabarito: "E",
        comentario: "ERRADO. 'Porquanto' possui valor causal/explicativo (equivale a 'porque', 'visto que'), enquanto 'embora' possui valor concessivo. A troca alteraria completamente o sentido do período."
    },
    {
        id: 5,
        materia: "RLM e Física",
        banca: "Cebraspe - PRF (Adaptada)",
        enunciado: "A negação lógica da proposição 'Se o condutor está embriagado, então ele será autuado' é equivalente a 'O condutor está embriagado e não será autuado'.",
        gabarito: "C",
        comentario: "CERTO. A negação de uma condicional (P → Q) faz-se mantendo a primeira proposição (P) e negando a segunda (~Q), ligadas pelo conectivo 'E' (regra do MANÉ)."
    },
    {
        id: 6,
        materia: "RLM e Física",
        banca: "Cebraspe - PRF (Adaptada)",
        enunciado: "Em uma pista horizontal e seca, dois veículos idênticos trafegam com velocidades de 50 km/h e 100 km/h, respectivamente. Caso ambos acionem os freios simultaneamente com a mesma desaceleração constante, a distância percorrida pelo segundo veículo até parar será o dobro da distância percorrida pelo primeiro.",
        gabarito: "E",
        comentario: "ERRADO. Pela Equação de Torricelli (V² = V0² + 2·a·ΔS), a distância de frenagem é proporcional ao QUADRADO da velocidade inicial. Como a velocidade dobrou (2x), a distância de frenagem será 4 vezes maior (2² = 4)."
    },
    {
        id: 7,
        materia: "Informática",
        banca: "Cebraspe - PRF 2021",
        enunciado: "Diferentemente dos vírus de computador, os worms não necessitam de um arquivo hospedeiro para se propagar e conseguem se replicar automaticamente através de redes explorando vulnerabilidades nos sistemas.",
        gabarito: "C",
        comentario: "CERTO. Distinção clássica cobrada pelo Cebraspe entre vírus (precisa de hospedeiro e execução pelo usuário) e worm (autônomo na rede)."
    },
    {
        id: 8,
        materia: "Ética e Geopolítica",
        banca: "Cebraspe - PRF (Adaptada)",
        enunciado: "Conforme o Código de Ética Profissional do Servidor Público Civil do Poder Executivo Federal (Decreto n.º 1.171/1994), a pena aplicável ao servidor público pela Comissão de Ética é a de advertência ou suspensão de até 30 dias.",
        gabarito: "E",
        comentario: "ERRADO. A única penalidade aplicável pela Comissão de Ética prevista no Decreto 1.171/1994 é a CENSURA, fundamentada em parecer assinado por todos os seus integrantes."
    },
    {
        id: 9,
        materia: "Direito Constitucional",
        banca: "Cebraspe - PRF 2021",
        enunciado: "A casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, hipóteses em que o ingresso poderá ocorrer a qualquer hora do dia ou da noite.",
        gabarito: "C",
        comentario: "CERTO. Literalidade do Art. 5º, inciso XI, da Constituição Federal. Apenas o cumprimento de determinação judicial fica restrito ao período do dia."
    },
    {
        id: 10,
        materia: "Direito Administrativo",
        banca: "Cebraspe - PRF (Adaptada)",
        enunciado: "De acordo com a Lei de Improbidade Administrativa atualizada, configura ato de improbidade que causa prejuízo ao erário a ação ou omissão culposa do agente público que enseje perda patrimonial.",
        gabarito: "E",
        comentario: "ERRADO. Após a reforma promovida pela Lei 14.230/2021, não existe mais ato de improbidade administrativa na modalidade culposa; exige-se a comprovação de DOLO específico."
    },
    {
        id: 11,
        materia: "Direito Penal",
        banca: "Cebraspe - PRF (Adaptada)",
        enunciado: "O policial rodoviário federal que, em razão da função, exige de um motorista determinada quantia em dinheiro para não lavrar auto de infração pratica o crime de corrupção passiva.",
        gabarito: "E",
        comentario: "ERRADO. O verbo 'EXIGIR' caracteriza o crime de CONCUSSÃO (Art. 316 do Código Penal). A corrupção passiva (Art. 317) ocorre quando o funcionário solicita, recebe ou aceita promessa de vantagem indevida."
    },
    {
        id: 12,
        materia: "Direito Processual Penal",
        banca: "Cebraspe - PRF (Adaptada)",
        enunciado: "Qualquer pessoa do povo tem o dever jurídico de prender quem quer que seja encontrado em flagrante delito, sob pena de responsabilização criminal por prevaricação.",
        gabarito: "E",
        comentario: "ERRADO. Conforme o Art. 301 do CPP, qualquer do povo PODE (flagrante facultativo) prender quem esteja em flagrante delito; apenas as autoridades policiais e seus agentes DEVEM (flagrante obrigatório)."
    },
    {
        id: 13,
        materia: "Legislação Especial",
        banca: "Cebraspe - PRF 2021",
        enunciado: "Conforme a Lei de Abuso de Autoridade (Lei n.º 13.869/2019), a divergência na interpretação de lei ou na avaliação de fatos e provas não configura abuso de autoridade.",
        gabarito: "C",
        comentario: "CERTO. Previsão expressa no Art. 1º, § 2º da Lei 13.869/2019, que protege a independência funcional e afasta o chamado crime de hermenêutica."
    },
    {
        id: 14,
        materia: "Direitos Humanos",
        banca: "Cebraspe - PRF 2021",
        enunciado: "É legítimo o uso de arma de fogo por agente de segurança pública contra pessoa em fuga que esteja desarmada, desde que ela tenha acabado de praticar infração penal grave contra o patrimônio.",
        gabarito: "E",
        comentario: "ERRADO. A Lei 13.060/2014 (Art. 2º, parágrafo único, I) proíbe expressamente o uso de arma de fogo contra pessoa em fuga que esteja desarmada ou que não represente risco imediato de morte ou de lesão grave."
    }
];
