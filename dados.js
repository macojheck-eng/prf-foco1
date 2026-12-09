/* =========================================================
   DADOS DO APP — PRF Rumo à Posse
   Observação: o conteúdo é material de apoio. Antes da prova,
   confira sempre a legislação atualizada e o edital vigente.
========================================================= */

// Ordem em que as matérias aparecem nos filtros e no painel.
const ordemMaterias = [
    "Língua Portuguesa",
    "Língua Estrangeira",
    "RLM e Física",
    "Informática",
    "Ética e Geopolítica",
    "Legislação de Trânsito",
    "Direito Constitucional",
    "Direito Administrativo",
    "Direito Penal",
    "Direito Processual Penal",
    "Legislação Especial",
    "Direitos Humanos"
];

const materiaisEstudo = [
    /* ---------------- LEGISLAÇÃO DE TRÂNSITO ---------------- */
    {
        id: "mat_1",
        materia: "Legislação de Trânsito",
        titulo: "1. Sistema Nacional de Trânsito (SNT) e competências da PRF (Art. 20 CTB)",
        conteudo: "A PRF integra o SNT como órgão executivo rodoviário da União. No âmbito das rodovias e estradas federais, compete à PRF, entre outras atribuições:\n• realizar o patrulhamento ostensivo e operações de segurança pública;\n• aplicar e arrecadar as multas por infrações de trânsito e adotar as medidas administrativas cabíveis;\n• efetuar o levantamento dos locais de acidentes (sinistros) e realizar perícias;\n• recolher animais soltos nas faixas de domínio da via.",
        bizu: "💡 PEGADINHA CEBRASPE: A PRF NÃO julga recursos das multas que aplica! Quem julga o recurso em 1ª instância é a JARI (Junta Administrativa de Recursos de Infrações), que funciona junto ao órgão. O CETRAN/CONTRAN atuam em instâncias superiores."
    },
    {
        id: "mat_2",
        materia: "Legislação de Trânsito",
        titulo: "2. Crimes de trânsito (Arts. 302 a 312 do CTB)",
        conteudo: "• Homicídio culposo na direção de veículo (Art. 302): detenção de 2 a 4 anos. Se o agente estiver com a capacidade psicomotora alterada por álcool ou substância psicoativa que determine dependência (§ 3º): RECLUSÃO de 5 a 8 anos (não cabe fiança arbitrada pelo delegado).\n• Embriaguez ao volante (Art. 306): crime de perigo abstrato, pena de detenção de 6 meses a 3 anos. Configura-se com concentração ≥ 6 dg/L de sangue ou ≥ 0,3 mg/L de ar alveolar, ou sinais de alteração da capacidade psicomotora.\n• Art. 305: afastar-se do local do acidente para fugir à responsabilidade penal ou civil.\n• Art. 309: dirigir sem PPD/CNH, GERANDO PERIGO DE DANO.",
        bizu: "💡 BIZU DE PROVA: Nos crimes de homicídio culposo (Art. 302) e lesão corporal culposa (Art. 303) na direção de veículo, NÃO se impõe prisão em flagrante nem se exige fiança se o condutor prestar pronto e integral socorro à vítima (Art. 301). Dirigir sem habilitação SEM gerar perigo de dano é só infração administrativa (Art. 162)."
    },
    {
        id: "mat_3",
        materia: "Legislação de Trânsito",
        titulo: "3. Medidas administrativas x Penalidades (Arts. 256 e 269 CTB)",
        conteudo: "Penalidades (aplicadas pela autoridade de trânsito após processo): advertência por escrito, multa, suspensão do direito de dirigir, apreensão do veículo, cassação da CNH, cassação da PPD e frequência obrigatória em curso de reciclagem.\n\nMedidas administrativas (adotadas pelo agente na abordagem): retenção do veículo, remoção do veículo, recolhimento da CNH/PPD/CRV/CRLV, transbordo do excesso de carga, realização de teste de alcoolemia ou perícia, recolhimento de animais, entre outras do Art. 269.",
        bizu: "💡 MNEMÔNICO: Medidas administrativas costumam começar com R ou T (Retenção, Remoção, Recolhimento, Transbordo, Teste). Advertência, suspensão e APREENSÃO do veículo são PENALIDADES; REMOÇÃO é medida administrativa."
    },
    {
        id: "mat_4",
        materia: "Legislação de Trânsito",
        titulo: "4. Alcoolemia e Resoluções do CONTRAN mais cobradas",
        conteudo: "• Res. 432/2013 (alcoolemia): do valor medido pelo etilômetro é descontada a margem de erro do aparelho (tabela do Anexo I). Uma medição de 0,04 mg/L é desconsiderada; a partir de 0,05 mg/L já há infração administrativa (Art. 165, gravíssima); a partir de 0,34 mg/L medido configura-se o crime do Art. 306.\n• Art. 281 do CTB: o auto de infração é arquivado se a notificação da autuação não for expedida no prazo máximo de 30 dias.\n• Res. 210/2006 (dimensões): largura máxima de 2,60 m e altura máxima de 4,40 m. Os limites de peso constam da Res. 258/2007.",
        bizu: "💡 ATENÇÃO: Recusar o teste do bafômetro (Art. 165-A) gera infração autônoma gravíssima (multa multiplicada por 10 + suspensão do direito de dirigir por 12 meses), mesmo sem sinais de embriaguez. Mas a recusa, por si só, NÃO é crime."
    },
    {
        id: "mat_27",
        materia: "Legislação de Trânsito",
        titulo: "5. Pontuação, suspensão e cassação da CNH (Arts. 259, 261 e 263)",
        conteudo: "Pontos por natureza da infração (Art. 259): leve = 3; média = 4; grave = 5; gravíssima = 7.\n\nSuspensão por acúmulo de pontos em 12 meses (Art. 261): 20 pontos se houver 2 ou mais infrações gravíssimas; 30 pontos se houver 1 gravíssima; 40 pontos se não houver nenhuma gravíssima. Prazo da suspensão: de 1 a 12 meses; na reincidência em 12 meses, de 2 a 24 meses.\n\nCassação da CNH (Art. 263): dirigir durante a suspensão ou reincidir em 12 meses em infrações como as dos Arts. 165 e 165-A. Nova habilitação só após 2 anos.",
        bizu: "💡 BIZU: Pontos 3-4-5-7 (leve, média, grave, gravíssima). O limite de pontos CAI conforme aumentam as gravíssimas: 40 → 30 → 20."
    },
    {
        id: "mat_28",
        materia: "Legislação de Trânsito",
        titulo: "6. Habilitação: PPD, categorias e validade da CNH",
        conteudo: "• Idade mínima para habilitar-se: 18 anos.\n• A Permissão para Dirigir (PPD) vale 1 ano. Ao final, o condutor obtém a CNH se não tiver cometido infração grave ou gravíssima nem for reincidente em infração média.\n• Categorias (Art. 143): A (2 ou 3 rodas); B (PBT até 3.500 kg e até 8 lugares, excluído o motorista); C (PBT acima de 3.500 kg); D (mais de 8 lugares, excluído o motorista); E (combinação de veículos com unidade acoplada de 6.000 kg ou mais de PBT, ou lotação acima de 8 lugares).\n• Validade da CNH: 10 anos (menos de 50 anos); 5 anos (de 50 a 69 anos); 3 anos (70 anos ou mais).\n• Condutores das categorias C, D e E: exame toxicológico na habilitação/renovação e a cada 2 anos e 6 meses.",
        bizu: "💡 BIZU: Validade 10-5-3 (menos de 50 / de 50 a 69 / 70+). PPD = 1 ano, e NÃO é renovável: ou vira CNH ou o processo recomeça."
    },
    {
        id: "mat_29",
        materia: "Legislação de Trânsito",
        titulo: "7. Velocidades máximas e excesso de velocidade (Arts. 61 e 218)",
        conteudo: "Sem sinalização regulamentadora:\n• Vias urbanas: trânsito rápido 80 km/h; arterial 60 km/h; coletora 40 km/h; local 30 km/h.\n• Rodovias: automóveis, camionetas e motocicletas a 110 km/h em pista dupla e 100 km/h em pista simples. Estradas: 60 km/h. Os limites dos demais veículos estão no Art. 61.\n\nExcesso de velocidade (Art. 218), em relação ao limite da via:\n• até 20% acima: infração média;\n• mais de 20% até 50% acima: infração grave;\n• mais de 50% acima: infração gravíssima, com multa 3x e suspensão do direito de dirigir.",
        bizu: "💡 BIZU: Urbanas 80-60-40-30 (rápida, arterial, coletora, local). Excesso: 20% = média, 50% = grave, acima de 50% = gravíssima + suspensão."
    },
    {
        id: "mat_30",
        materia: "Legislação de Trânsito",
        titulo: "8. Sinalização: ordem de prevalência (Arts. 87 a 89)",
        conteudo: "Tipos de sinalização: vertical, horizontal, dispositivos auxiliares, luminosa (semáforos), sonora (apito) e gestos dos agentes e dos condutores.\n\nOrdem de prevalência (Art. 89): 1º) ordens do agente de trânsito; 2º) indicações do semáforo; 3º) indicações dos sinais (placas e marcas viárias); 4º) normas gerais de circulação.\n\nVeículos de socorro, fiscalização e operação de trânsito, em serviço de urgência e com alarme sonoro e luz vermelha intermitente, têm prioridade de passagem e livre circulação, estacionamento e parada (Art. 29, VII).",
        bizu: "💡 BIZU: O AGENTE manda mais que o SEMÁFORO, que manda mais que a PLACA, que manda mais que a REGRA GERAL."
    },

    /* ---------------- LÍNGUA PORTUGUESA ---------------- */
    {
        id: "mat_5",
        materia: "Língua Portuguesa",
        titulo: "1. Conectivos, reescrita e sintaxe (base Cebraspe)",
        conteudo: "O Cebraspe avalia se a troca de conjunções altera o sentido ou a correção gramatical.\n• Concessivas: embora, conquanto, ainda que, mesmo que, posto que (a maioria exige verbo no subjuntivo).\n• Explicativas/causais: visto que, já que, uma vez que, porquanto, pois (posposto).\n• Adversativas: contudo, todavia, entretanto, no entanto, porém.\n• Conclusivas: logo, portanto, por conseguinte, pois (anteposto ao verbo).",
        bizu: "💡 PEGADINHA CLÁSSICA: 'Posto que' tem sentido CONCESSIVO (equivale a 'embora'), e NÃO causal! Já 'porquanto' tem sentido CAUSAL/EXPLICATIVO (equivale a 'porque')."
    },
    {
        id: "mat_6",
        materia: "Língua Portuguesa",
        titulo: "2. Crase e colocação pronominal",
        conteudo: "Ocorre crase na fusão da preposição 'a' com o artigo definido 'a(s)' ou com os pronomes demonstrativos 'aquele(s)/aquela(s)/aquilo'.\nCrase facultativa: antes de pronome possessivo feminino singular ('à minha viatura'), antes de nome próprio feminino ('à Maria') e após a preposição 'até' ('até à fronteira').\nPróclise obrigatória com palavras atrativas: negação (não, nunca), pronomes relativos (que, onde), advérbios sem vírgula e conjunções subordinativas.",
        bizu: "💡 REGRA DE OURO: Nunca use crase antes de verbo, palavra masculina, pronomes pessoais/indefinidos e expressões com palavras repetidas (dia a dia, frente a frente)."
    },
    {
        id: "mat_18",
        materia: "Língua Portuguesa",
        titulo: "3. Concordância verbal e regência",
        conteudo: "• Haver no sentido de existir e fazer indicando tempo decorrido são IMPESSOAIS: ficam no singular ('Houve acidentes'; 'Faz dois anos').\n• 'Vendem-se casas': o 'se' é partícula apassivadora e o verbo concorda com o sujeito paciente.\n• 'Precisa-se de motoristas': o 'se' é índice de indeterminação do sujeito (verbo transitivo indireto) e o verbo fica no singular.\n• 'Mais de um' leva verbo no singular; 'um dos que' leva o verbo no plural.\n• Regência: assistir (ver) exige 'a'; obedecer e desobedecer exigem 'a'; preferir x a y; aspirar (almejar) exige 'a'; implicar (acarretar) não exige preposição.",
        bizu: "💡 BIZU: 'Houveram' e 'Fazem dois anos' são erros clássicos. Se o verbo é impessoal, não há sujeito para pedir plural."
    },
    {
        id: "mat_19",
        materia: "Língua Portuguesa",
        titulo: "4. Pontuação e interpretação (extrapolação)",
        conteudo: "• Usa-se a vírgula para isolar aposto, vocativo, adjunto adverbial deslocado e oração adjetiva explicativa.\n• NÃO se separa por vírgula sujeito e verbo, nem verbo e complemento.\n• Oração adjetiva explicativa (com vírgulas) generaliza; a restritiva (sem vírgulas) delimita. Retirar as vírgulas altera o sentido.\n• Nas questões de interpretação, desconfie de assertivas que extrapolam o texto: sempre, nunca, apenas, somente, todos, nenhum.",
        bizu: "💡 DICA: Item que acrescenta informação que o texto não traz (extrapolação) ou inverte a relação lógica entre as ideias costuma ser ERRADO, mesmo parecendo coerente com o bom senso."
    },

    /* ---------------- LÍNGUA ESTRANGEIRA ---------------- */
    {
        id: "mat_11",
        materia: "Língua Estrangeira",
        titulo: "Estratégia de leitura e falsos cognatos (Inglês/Espanhol)",
        conteudo: "As questões de língua estrangeira são essencialmente de interpretação de textos jornalísticos ou policiais. Atenção aos falsos cognatos:\n• Inglês: 'actually' (na verdade), 'pretend' (fingir), 'policy' (política/diretriz), 'push' (empurrar), 'attend' (comparecer), 'eventually' (por fim).\n• Espanhol: 'esposas' (algemas), 'apellido' (sobrenome), 'borracho' (embriagado), 'exquisito' (delicioso), 'rato' (momento).",
        bizu: "💡 DICA DE PROVA: Leia primeiro o item do Cebraspe, localize as palavras-chave no texto e verifique se a assertiva não extrapola o sentido original."
    },

    /* ---------------- RLM E FÍSICA ---------------- */
    {
        id: "mat_7",
        materia: "RLM e Física",
        titulo: "1. Tabelas-verdade e negação de proposições",
        conteudo: "• Negação do 'E' (P ∧ Q): nega tudo e troca por 'OU' (~P ∨ ~Q).\n• Negação do 'OU' (P ∨ Q): nega tudo e troca por 'E' (~P ∧ ~Q).\n• Negação do 'SE... ENTÃO' (P → Q): mantém a primeira E nega a segunda (P ∧ ~Q): regra do MANÉ.\n• Equivalências do 'SE... ENTÃO': contrapositiva (~Q → ~P) ou regra do NEYMAR (~P ∨ Q).",
        bizu: "💡 BIZU: A condicional (P → Q) só é FALSA quando a primeira parte for Verdadeira e a segunda for Falsa (V → F = F)."
    },
    {
        id: "mat_20",
        materia: "RLM e Física",
        titulo: "2. Quantificadores e bicondicional",
        conteudo: "Negação de proposições com quantificadores:\n• 'Todo A é B' → 'Algum A não é B'.\n• 'Nenhum A é B' → 'Algum A é B'.\n• 'Algum A é B' → 'Nenhum A é B'.\n• 'Algum A não é B' → 'Todo A é B'.\n\nBicondicional (P ↔ Q): verdadeira quando P e Q têm o mesmo valor lógico. Sua negação equivale ao 'OU exclusivo': (P ∧ ~Q) ∨ (~P ∧ Q).",
        bizu: "💡 PEGADINHA: A negação de 'Todo' NÃO é 'Nenhum'. É 'Pelo menos um não...'. 'Todo' e 'Nenhum' são contrários, não contraditórios."
    },
    {
        id: "mat_21",
        materia: "RLM e Física",
        titulo: "3. Análise combinatória e probabilidade",
        conteudo: "• Princípio multiplicativo: etapas independentes multiplicam-se.\n• Permutação simples: n!. Arranjo (a ordem importa): A(n,p) = n!/(n−p)!. Combinação (a ordem NÃO importa): C(n,p) = n!/[p!·(n−p)!].\n• Probabilidade = casos favoráveis ÷ casos possíveis.\n• Eventos independentes: P(A e B) = P(A)·P(B). Eventos mutuamente exclusivos: P(A ou B) = P(A) + P(B).",
        bizu: "💡 BIZU: Pergunte-se 'trocar a ordem muda o resultado?'. Se mudar (fila, senha, pódio) é arranjo; se não mudar (comissão, patrulha) é combinação."
    },
    {
        id: "mat_8",
        materia: "RLM e Física",
        titulo: "4. Cinemática, dinâmica e colisões (Física na PRF)",
        conteudo: "• Conversão: km/h para m/s divide por 3,6 (72 km/h = 20 m/s; 108 km/h = 30 m/s).\n• Equação de Torricelli (distância de frenagem sem usar o tempo): V² = V0² + 2·a·ΔS.\n• Quantidade de movimento (Q = m·v) conserva-se em qualquer colisão em sistema isolado (elástica ou inelástica).",
        bizu: "💡 APLICAÇÃO PRÁTICA: A força de atrito numa freada com rodas travadas é Fat = μ·N (N = m·g em pista plana). A desaceleração vale a = μ·g, ou seja, independe da massa do veículo!"
    },
    {
        id: "mat_22",
        materia: "RLM e Física",
        titulo: "5. Energia cinética e tempo de reação",
        conteudo: "• Energia cinética: Ec = m·v²/2. Dobrar a velocidade QUADRUPLICA a energia cinética.\n• Distância de frenagem proporcional ao quadrado da velocidade (a partir de Torricelli): velocidade 2x → distância 4x; velocidade 3x → distância 9x.\n• Distância percorrida durante o tempo de reação do condutor: d = v · t_reação (movimento uniforme). A distância total de parada é a soma da distância de reação com a de frenagem.\n• Em colisões inelásticas há perda de energia cinética (transformada em deformação, calor, som), mas a quantidade de movimento se conserva.",
        bizu: "💡 BIZU: Energia cinética e distância de frenagem crescem com o QUADRADO da velocidade. O tempo de reação, porém, soma distância linearmente."
    },

    /* ---------------- INFORMÁTICA ---------------- */
    {
        id: "mat_9",
        materia: "Informática",
        titulo: "1. Segurança da informação, malwares e redes",
        conteudo: "• Phishing: técnica de engenharia social para enganar o usuário e roubar credenciais via links/e-mails falsos.\n• Ransomware: sequestra dados por meio de criptografia e exige resgate.\n• Firewall: barreira que controla o tráfego de rede com base em regras de portas, IPs e protocolos. NÃO é antivírus.\n• Trojan (cavalo de troia): programa aparentemente legítimo que traz uma função maliciosa oculta.",
        bizu: "💡 DIFERENÇA IMPORTANTE: Vírus precisa de um arquivo hospedeiro e da execução pelo usuário para se propagar. Worm propaga-se automaticamente pela rede explorando vulnerabilidades, sem precisar de hospedeiro."
    },
    {
        id: "mat_23",
        materia: "Informática",
        titulo: "2. Criptografia, assinatura digital e certificação",
        conteudo: "• Criptografia simétrica: uma única chave para cifrar e decifrar (rápida; desafio: distribuir a chave).\n• Criptografia assimétrica: par de chaves (pública e privada). Para CONFIDENCIALIDADE, cifra-se com a chave pública do destinatário; só ele decifra com a sua chave privada.\n• Assinatura digital: o remetente assina com a SUA chave privada e o receptor verifica com a chave pública do remetente. Garante integridade, autenticidade e não repúdio.\n• Hash (SHA, MD5): resumo de tamanho fixo usado para verificar integridade.\n• Certificado digital (ICP-Brasil) vincula uma chave pública a uma identidade.",
        bizu: "💡 PEGADINHA: Assinatura digital NÃO garante confidencialidade. Quem garante sigilo é a criptografia da mensagem."
    },
    {
        id: "mat_24",
        materia: "Informática",
        titulo: "3. Protocolos, portas e tipos de backup",
        conteudo: "Portas e protocolos comuns: HTTP 80; HTTPS 443; FTP 20/21; SSH 22; SMTP 25 (envio de e-mail); POP3 110 e IMAP 143 (recebimento); DNS 53.\n\nBackup:\n• Completo (normal): copia todos os dados selecionados.\n• Incremental: copia apenas o que mudou desde o último backup de QUALQUER tipo.\n• Diferencial: copia o que mudou desde o último backup COMPLETO e acumula alterações.",
        bizu: "💡 BIZU: A restauração com incremental exige o completo + todos os incrementais; com diferencial, exige o completo + o último diferencial."
    },

    /* ---------------- ÉTICA E GEOPOLÍTICA ---------------- */
    {
        id: "mat_10",
        materia: "Ética e Geopolítica",
        titulo: "1. Decreto 1.171/94: Comissão de Ética e geopolítica das rodovias",
        conteudo: "Ética: no Decreto 1.171/1994, a única penalidade que a Comissão de Ética pode aplicar é a CENSURA, fundamentada em parecer assinado por todos os integrantes.\n\nGeopolítica: a malha rodoviária concentra a maior parte do transporte de cargas do país (mais de 60%). Destaque para o Arco Norte (escoamento de grãos por rotas como a BR-163 e a BR-364) e para a faixa de fronteira (até 150 km de largura).",
        bizu: "💡 BIZU DE ÉTICA: Para o servidor público, cortesia, boa vontade e cuidado são deveres éticos; deixar o cidadão esperando em longas filas ou sem solução do que compete ao seu setor é grave dano moral ao usuário."
    },
    {
        id: "mat_25",
        materia: "Ética e Geopolítica",
        titulo: "2. Decreto 1.171/94: deveres e vedações do servidor",
        conteudo: "• O servidor não pode desprezar o elemento ético de sua conduta; a moralidade vai além da distinção entre legal e ilegal, justo e injusto.\n• Dever de probidade, de lealdade e de zelo, de tratar bem o usuário e de comunicar atos contrários à ética.\n• É vedado usar o cargo, a influência ou as facilidades da função para obter favorecimento para si ou para outrem.\n• É vedado pleitear, solicitar, provocar, sugerir ou receber ajuda financeira, gratificação, prêmio, comissão, doação ou vantagem de qualquer espécie para si ou para terceiros por causa do cargo.\n• Alterar ou deturpar o teor de documentos, ou fazer declaração falsa, também é conduta vedada.",
        bizu: "💡 BIZU: O desrespeito às regras do Decreto 1.171 NÃO impede, por si só, outras penas disciplinares: a Comissão aplica censura, mas o processo administrativo disciplinar segue a Lei 8.112."
    },
    {
        id: "mat_26",
        materia: "Ética e Geopolítica",
        titulo: "3. Fronteiras e numeração das rodovias federais",
        conteudo: "• O Brasil faz fronteira terrestre com 10 países: todos da América do Sul, exceto Chile e Equador.\n• Faixa de fronteira: faixa de até 150 km de largura ao longo das fronteiras terrestres (CF, Art. 20, § 2º), considerada fundamental para a defesa do território.\n• Numeração das BRs: radiais começam com 0 (partem de Brasília); longitudinais com 1 (norte-sul, como BR-101, BR-116, BR-153, BR-163); transversais com 2 (leste-oeste); diagonais com 3 (como BR-364 e BR-319); de ligação com 4.",
        bizu: "💡 BIZU: 0 = radial, 1 = longitudinal, 2 = transversal, 3 = diagonal, 4 = ligação. A BR-116 é a mais extensa do país e liga o Ceará ao Rio Grande do Sul."
    },

    /* ---------------- DIREITO CONSTITUCIONAL ---------------- */
    {
        id: "mat_12",
        materia: "Direito Constitucional",
        titulo: "1. Art. 5º (inviolabilidade domiciliar) e Art. 144 (segurança pública)",
        conteudo: "Inviolabilidade domiciliar (Art. 5º, XI): a casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro (a qualquer hora), ou, durante o DIA, por determinação judicial.\n\nArt. 144, § 2º: a PRF destina-se, na forma da lei, ao patrulhamento ostensivo das rodovias federais.",
        bizu: "💡 JURISPRUDÊNCIA STF: Em crimes permanentes (tráfico de drogas, posse ilegal de arma dentro de casa), o flagrante se prolonga no tempo, mas a entrada sem mandado exige fundadas razões, devidamente justificadas e posteriormente comprovadas."
    },
    {
        id: "mat_31",
        materia: "Direito Constitucional",
        titulo: "2. Art. 144: órgãos de segurança pública",
        conteudo: "Os órgãos do Art. 144 são: Polícia Federal, Polícia Rodoviária Federal, Polícia Ferroviária Federal, polícias civis, polícias militares e corpos de bombeiros militares, polícias penais federal, estaduais e distrital.\n\n• PRF e PF: órgãos permanentes, organizados e mantidos pela União e estruturados em carreira.\n• PF: apura infrações penais contra a ordem política e social ou em detrimento de bens, serviços e interesses da União; previne e reprime o tráfico de drogas, o contrabando e o descaminho; exerce as funções de polícia marítima, aérea e de fronteiras; e é a polícia JUDICIÁRIA da União (com exclusividade).\n• Polícias civis: polícia judiciária e apuração de infrações penais (exceto as militares) nos estados.\n• Polícias militares: policiamento ostensivo e preservação da ordem pública.\n• Guardas municipais: proteção de bens, serviços e instalações do município.",
        bizu: "💡 BIZU: PRF patrulha rodovias federais; PF é a única polícia judiciária da União; polícia civil é judiciária estadual; PM faz o policiamento ostensivo nos estados."
    },
    {
        id: "mat_32",
        materia: "Direito Constitucional",
        titulo: "3. Art. 5º: prisão, garantias do preso e algemas",
        conteudo: "• LXI: ninguém será preso senão em flagrante delito ou por ordem escrita e fundamentada de autoridade judiciária competente (salvo transgressão militar e crime propriamente militar).\n• LXII: a prisão e o local onde se encontre o preso serão comunicados imediatamente ao juiz competente e à família ou à pessoa indicada.\n• LXIII: o preso será informado de seus direitos, entre os quais o de permanecer calado, e terá assistência da família e de advogado.\n• LXIV: o preso tem direito à identificação dos responsáveis por sua prisão ou interrogatório policial.\n• LXV: a prisão ilegal será imediatamente relaxada pela autoridade judiciária.\n• LVII: ninguém será considerado culpado até o trânsito em julgado de sentença penal condenatória.\n• Súmula Vinculante 11: só é lícito o uso de algemas em caso de resistência, fundado receio de fuga ou perigo à integridade física própria ou alheia, com justificativa escrita da excepcionalidade.",
        bizu: "💡 BIZU: Quem RELAXA a prisão ilegal é o JUIZ. O uso de algemas sem justificativa por escrito pode gerar responsabilidade disciplinar, civil e penal do agente e a nulidade da prisão ou do ato processual."
    },

    /* ---------------- DIREITO ADMINISTRATIVO ---------------- */
    {
        id: "mat_13",
        materia: "Direito Administrativo",
        titulo: "1. Poder de polícia e improbidade administrativa (Lei 8.429/92)",
        conteudo: "Poder de polícia: atividade do Estado que limita ou disciplina direito, interesse ou liberdade em prol do interesse público. Atributos: Discricionariedade, Autoexecutoriedade e Coercibilidade (DAC).\n\nImprobidade administrativa: após a Lei 14.230/2021, EXIGE-SE DOLO específico em todas as modalidades (não existe mais improbidade culposa).",
        bizu: "💡 BIZU DE PROVA: A multa de trânsito tem autoexecutoriedade para ser LAVRADA pelo agente, mas NÃO para ser COBRADA à força (exige execução fiscal judicial)."
    },
    {
        id: "mat_33",
        materia: "Direito Administrativo",
        titulo: "2. Princípios (Art. 37 CF) e atos administrativos",
        conteudo: "• Princípios expressos (Art. 37, caput): Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência (LIMPE). A eficiência foi inserida pela EC 19/1998.\n• Requisitos do ato administrativo: Competência, Finalidade, Forma, Motivo e Objeto. Competência, finalidade e forma são sempre VINCULADOS; motivo e objeto podem ser discricionários (mérito administrativo).\n• Anulação: por ILEGALIDADE; feita pela Administração ou pelo Judiciário; efeitos retroativos (ex tunc).\n• Revogação: por conveniência e oportunidade; só pela Administração; efeitos não retroativos (ex nunc).\n• Teoria dos motivos determinantes: o motivo declarado vincula a validade do ato.",
        bizu: "💡 BIZU: ANULA = ILEGAL (Administração e Judiciário, efeito ex tunc). REVOGA = INCONVENIENTE (só a Administração, efeito ex nunc). Súmula 473 do STF."
    },
    {
        id: "mat_34",
        materia: "Direito Administrativo",
        titulo: "3. Lei 8.112/90: provimento, penalidades e prescrição",
        conteudo: "• Posse: 30 dias contados da publicação do ato de provimento. Exercício: 15 dias contados da posse.\n• Estágio probatório: 36 meses de efetivo exercício (estabilidade, CF Art. 41).\n• Penalidades: advertência, suspensão (até 90 dias), demissão, cassação de aposentadoria ou disponibilidade, destituição de cargo em comissão e destituição de função comissionada.\n• Demissão, entre outras hipóteses: crime contra a administração pública, improbidade, abandono de cargo (ausência intencional por mais de 30 dias consecutivos) e inassiduidade habitual (faltas por 60 dias, interpoladamente, durante 12 meses).\n• Prescrição da ação disciplinar: 5 anos (demissão, cassação, destituição); 2 anos (suspensão); 180 dias (advertência).",
        bizu: "💡 BIZU: Abandono de cargo = 30 dias CONSECUTIVOS. Inassiduidade habitual = 60 dias INTERPOLADOS em 12 meses. Prescrição 5 anos / 2 anos / 180 dias."
    },

    /* ---------------- DIREITO PENAL ---------------- */
    {
        id: "mat_14",
        materia: "Direito Penal",
        titulo: "1. Peculato, concussão e corrupção passiva",
        conteudo: "• Peculato (Art. 312 CP): apropriar-se o funcionário público de dinheiro, valor ou outro bem móvel, público ou particular, de que tem a posse em razão do cargo, ou desviá-lo em proveito próprio ou alheio.\n• Concussão (Art. 316 CP): EXIGIR, para si ou para outrem, direta ou indiretamente, vantagem indevida.\n• Corrupção passiva (Art. 317 CP): SOLICITAR ou RECEBER vantagem indevida, ou ACEITAR promessa de tal vantagem.\n• As penas dos três crimes são de reclusão de 2 a 12 anos, além de multa.",
        bizu: "💡 DIFERENÇA CHAVE: Concussão = EXIGIR (crime formal, consuma-se com a mera exigência). Corrupção passiva = SOLICITAR / RECEBER / ACEITAR PROMESSA."
    },
    {
        id: "mat_35",
        materia: "Direito Penal",
        titulo: "2. Teoria do crime e excludentes",
        conteudo: "• Crime (teoria tripartida): fato típico, ilícito (antijurídico) e culpável.\n• Excludentes de ilicitude (Art. 23): estado de necessidade, legítima defesa, estrito cumprimento de dever legal e exercício regular de direito. O excesso doloso ou culposo é punível.\n• Legítima defesa (Art. 25): repelir injusta agressão, atual ou iminente, a direito seu ou de outrem, usando moderadamente os meios necessários. Considera-se em legítima defesa o agente de segurança pública que repele agressão ou risco de agressão a vítima mantida refém.\n• Excludentes de culpabilidade: inimputabilidade (doença mental; menoridade, menores de 18 anos), erro de proibição inevitável, coação moral irresistível e obediência hierárquica a ordem não manifestamente ilegal.",
        bizu: "💡 BIZU: Estado de necessidade, legítima defesa, estrito cumprimento do dever legal e exercício regular de direito = ILICITUDE. Inimputabilidade e coação moral irresistível = CULPABILIDADE."
    },
    {
        id: "mat_36",
        materia: "Direito Penal",
        titulo: "3. Outros crimes contra a administração pública e contrabando/descaminho",
        conteudo: "• Prevaricação (Art. 319): retardar ou deixar de praticar, indevidamente, ato de ofício, ou praticá-lo contra disposição expressa de lei, para satisfazer interesse ou sentimento pessoal.\n• Corrupção ativa (Art. 333): oferecer ou prometer vantagem indevida a funcionário público; pode ser praticada por qualquer pessoa.\n• Desacato (Art. 331): desacatar funcionário público no exercício da função ou em razão dela. Resistência (Art. 329) e desobediência (Art. 330) também são crimes praticados por particulares contra a Administração.\n• Descaminho (Art. 334): iludir o pagamento de direito ou imposto devido pela entrada, saída ou consumo de mercadoria. Contrabando (Art. 334-A): importar ou exportar mercadoria proibida.\n• Facilitação de contrabando ou descaminho (Art. 318): crime praticado por funcionário público.",
        bizu: "💡 BIZU: No descaminho, a jurisprudência admite o princípio da insignificância em valores baixos (parâmetro de R$ 20 mil); no contrabando, em regra, ele NÃO se aplica. Corrupção ativa = particular; corrupção passiva = funcionário."
    },

    /* ---------------- DIREITO PROCESSUAL PENAL ---------------- */
    {
        id: "mat_15",
        materia: "Direito Processual Penal",
        titulo: "1. Inquérito policial e prisão em flagrante (Arts. 301 a 310 CPP)",
        conteudo: "Qualquer do povo PODE e as autoridades policiais e seus agentes DEVEM prender quem quer que seja encontrado em flagrante delito (Art. 301 CPP).\n\nApós a prisão em flagrante, o preso deve ser apresentado ao juiz em até 24 horas, na audiência de custódia. O juiz deve relaxar a prisão ilegal, converter o flagrante em preventiva ou conceder liberdade provisória (Art. 310 CPP).",
        bizu: "💡 BIZU DE PROVA: O inquérito policial é inquisitório, sigiloso, escrito, dispensável e indisponível (o delegado não pode arquivar o inquérito, Art. 17 CPP)."
    },
    {
        id: "mat_37",
        materia: "Direito Processual Penal",
        titulo: "2. Espécies de flagrante (Art. 302 CPP)",
        conteudo: "• Próprio (real): o agente está cometendo a infração ou acabou de cometê-la.\n• Impróprio (quase flagrante): é perseguido, logo após, em situação que faça presumir ser autor.\n• Presumido (ficto): é encontrado, logo depois, com instrumentos, armas, objetos ou papéis que façam presumir ser autor.\n• Esperado: a polícia aguarda a prática do crime, sem provocá-lo. É VÁLIDO.\n• Preparado (provocado): a polícia induz o agente a delinquir e impede a consumação. É crime impossível (Súmula 145 STF).\n• Prorrogado ou retardado (ação controlada): a polícia retarda a intervenção para colher mais provas, nos termos da lei.",
        bizu: "💡 BIZU: ESPERADO = polícia ESPERA (válido). PREPARADO = polícia PROVOCA (nulo, crime impossível)."
    },

    /* ---------------- LEGISLAÇÃO ESPECIAL ---------------- */
    {
        id: "mat_16",
        materia: "Legislação Especial",
        titulo: "1. Tráfico privilegiado e abuso de autoridade (Lei 13.869/19)",
        conteudo: "Lei de Drogas: o tráfico privilegiado (Art. 33, § 4º: réu primário, de bons antecedentes, que não se dedique a atividades criminosas nem integre organização criminosa) NÃO é crime hediondo.\n\nAbuso de autoridade: exige finalidade específica de prejudicar outrem, beneficiar a si ou a terceiro, ou agir por mero capricho ou satisfação pessoal.",
        bizu: "💡 ATENÇÃO NA LEI DE ABUSO: A divergência na interpretação de lei ou na avaliação de fatos e provas NÃO configura abuso de autoridade (afasta o 'crime de hermenêutica')."
    },
    {
        id: "mat_38",
        materia: "Legislação Especial",
        titulo: "2. Estatuto do Desarmamento (Lei 10.826/03): principais crimes",
        conteudo: "• Posse irregular de arma de fogo de uso permitido, em residência ou local de trabalho (Art. 12): detenção de 1 a 3 anos e multa.\n• Porte ilegal de arma de fogo de uso permitido (Art. 14): reclusão de 2 a 4 anos e multa.\n• Disparo de arma de fogo (Art. 15): reclusão de 2 a 4 anos e multa.\n• Posse ou porte ilegal de arma de uso restrito (Art. 16): reclusão de 3 a 6 anos e multa.\n• Comércio ilegal (Art. 17): reclusão de 6 a 12 anos. Tráfico internacional (Art. 18): reclusão de 8 a 16 anos.",
        bizu: "💡 BIZU: Posse = DENTRO de casa ou do local de trabalho (detenção). Porte = FORA (reclusão). São crimes de perigo abstrato: a jurisprudência admite o crime mesmo com a arma desmuniciada."
    },
    {
        id: "mat_39",
        materia: "Legislação Especial",
        titulo: "3. Lei de Drogas (Lei 11.343/06): uso e tráfico",
        conteudo: "• Uso pessoal (Art. 28): sem pena privativa de liberdade; penas de advertência, prestação de serviços à comunidade e medida educativa. Para a maconha, o STF (RE 635.659, 2024) fixou que o porte de até 40 g ou 6 plantas-fêmeas presume-se uso pessoal e é ilícito administrativo.\n• Tráfico (Art. 33, caput): reclusão de 5 a 15 anos e multa. É crime equiparado a hediondo.\n• Tráfico privilegiado (Art. 33, § 4º): causa de diminuição de pena de 1/6 a 2/3; não é hediondo.\n• Associação para o tráfico (Art. 35): reclusão de 3 a 10 anos.",
        bizu: "💡 BIZU: Para o tráfico privilegiado são requisitos CUMULATIVOS: primariedade, bons antecedentes, não se dedicar a atividades criminosas e não integrar organização criminosa."
    },

    /* ---------------- DIREITOS HUMANOS ---------------- */
    {
        id: "mat_17",
        materia: "Direitos Humanos",
        titulo: "1. Pacto de São José e uso da força (Lei 13.060/14)",
        conteudo: "Pacto de São José da Costa Rica: ninguém deve ser detido por dívidas, salvo por inadimplemento de obrigação alimentar. Por isso, a prisão civil do depositário infiel é ilícita (Súmula Vinculante 25 do STF).\n\nUso da força (Lei 13.060/2014): os órgãos de segurança pública deverão priorizar o uso de instrumentos de menor potencial ofensivo, sempre que isso não coloque em risco a integridade física ou psíquica dos policiais.",
        bizu: "💡 PROIBIÇÃO: Não é legítimo o uso de arma de fogo contra pessoa em fuga que esteja desarmada ou que não represente risco imediato de morte ou de lesão grave aos agentes ou a terceiros."
    },
    {
        id: "mat_40",
        materia: "Direitos Humanos",
        titulo: "2. Lei de Tortura (Lei 9.455/97)",
        conteudo: "• Tortura (Art. 1º): constranger alguém com violência ou grave ameaça, causando sofrimento físico ou mental, para obter informação, declaração ou confissão; para provocar ação ou omissão criminosa; ou em razão de discriminação racial ou religiosa. Pena: reclusão de 2 a 8 anos.\n• Tortura-castigo: submeter quem está sob sua guarda, poder ou autoridade a intenso sofrimento como forma de castigo pessoal ou medida de caráter preventivo.\n• Omissão diante da tortura (quando se tinha o dever de evitá-la): detenção de 1 a 4 anos.\n• A pena é aumentada de 1/6 a 1/3 se o crime é praticado por agente público (entre outros casos).\n• Efeitos: perda do cargo e interdição para seu exercício pelo dobro do prazo da pena; crime inafiançável e insuscetível de graça ou anistia; regime inicial fechado.",
        bizu: "💡 BIZU: Tortura é equiparada a crime hediondo. Pena-base 2 a 8 anos; se resultar morte, 8 a 16 anos. Pode ser cometida por qualquer pessoa, mas é aumentada se o autor é agente público."
    }
];

const BANCA = "Estilo Cebraspe";

const bancoQuestoes = [
    /* ---------------- LEGISLAÇÃO DE TRÂNSITO ---------------- */
    {
        id: 1,
        materia: "Legislação de Trânsito",
        banca: BANCA,
        enunciado: "O condutor que, na direção de veículo automotor, praticar homicídio culposo sob a influência de álcool não poderá obter fiança arbitrada pela autoridade policial, respondendo por crime punido com reclusão.",
        gabarito: "C",
        comentario: "CERTO. Conforme o Art. 302, § 3º do CTB, se o agente conduz veículo automotor sob influência de álcool ou substância psicoativa, a pena é de reclusão de 5 a 8 anos, o que impede o arbitramento de fiança pelo delegado de polícia."
    },
    {
        id: 2,
        materia: "Legislação de Trânsito",
        banca: BANCA,
        enunciado: "A advertência por escrito e a suspensão do direito de dirigir constituem medidas administrativas que podem ser aplicadas diretamente pelo agente da autoridade de trânsito no momento da abordagem.",
        gabarito: "E",
        comentario: "ERRADO. Advertência por escrito e suspensão do direito de dirigir são PENALIDADES (Art. 256 do CTB), aplicadas pela autoridade de trânsito após o devido processo legal, e não medidas administrativas imediatas."
    },
    {
        id: 3,
        materia: "Legislação de Trânsito",
        banca: BANCA,
        enunciado: "De acordo com as normas de fiscalização de alcoolemia, a recusa do condutor em submeter-se ao teste do etilômetro configura infração administrativa gravíssima, ainda que o agente não constate sinais de alteração da capacidade psicomotora.",
        gabarito: "C",
        comentario: "CERTO. O Art. 165-A do CTB tipifica a mera recusa como infração autônoma gravíssima, com multa multiplicada por 10 e suspensão do direito de dirigir por 12 meses."
    },
    {
        id: 15,
        materia: "Legislação de Trânsito",
        banca: BANCA,
        enunciado: "Na ausência de sinalização regulamentadora, a velocidade máxima permitida para automóveis em rodovias de pista dupla é de 110 km/h.",
        gabarito: "C",
        comentario: "CERTO. Conforme o Art. 61, § 1º, II do CTB, nas rodovias de pista dupla, automóveis, camionetas e motocicletas podem trafegar a até 110 km/h, quando não houver sinalização regulamentando a velocidade."
    },
    {
        id: 16,
        materia: "Legislação de Trânsito",
        banca: BANCA,
        enunciado: "Nas rodovias de pista simples, na ausência de sinalização regulamentadora, a velocidade máxima para automóveis é de 110 km/h, a mesma das rodovias de pista dupla.",
        gabarito: "E",
        comentario: "ERRADO. Em rodovias de pista simples, o limite para automóveis, camionetas e motocicletas é de 100 km/h. Os 110 km/h valem para as rodovias de pista dupla."
    },
    {
        id: 17,
        materia: "Legislação de Trânsito",
        banca: BANCA,
        enunciado: "Em vias urbanas sem sinalização de velocidade, a velocidade máxima da via local é de 40 km/h, a mesma da via coletora.",
        gabarito: "E",
        comentario: "ERRADO. Na ausência de sinalização, a via local tem limite de 30 km/h. A via coletora admite 40 km/h; a arterial, 60 km/h; e a via de trânsito rápido, 80 km/h (Art. 61, § 1º, I)."
    },
    {
        id: 18,
        materia: "Legislação de Trânsito",
        banca: BANCA,
        enunciado: "Transitar em velocidade superior à máxima permitida em mais de 50% constitui infração gravíssima, punida com multa de três vezes o valor e suspensão do direito de dirigir.",
        gabarito: "C",
        comentario: "CERTO. Art. 218, III do CTB: velocidade superior à máxima em mais de 50% é infração gravíssima, com multa 3x e suspensão do direito de dirigir. Até 20% é média; de 20% a 50% é grave."
    },
    {
        id: 19,
        materia: "Legislação de Trânsito",
        banca: BANCA,
        enunciado: "A infração de natureza média acarreta 5 pontos no prontuário do condutor, enquanto a de natureza grave acarreta 4 pontos.",
        gabarito: "E",
        comentario: "ERRADO. Art. 259 do CTB: leve = 3 pontos; média = 4 pontos; grave = 5 pontos; gravíssima = 7 pontos. Os valores do item estão invertidos."
    },
    {
        id: 20,
        materia: "Legislação de Trânsito",
        banca: BANCA,
        enunciado: "O condutor que, em 12 meses, atingir 40 pontos sem ter cometido nenhuma infração gravíssima terá o direito de dirigir suspenso.",
        gabarito: "C",
        comentario: "CERTO. Art. 261, § 1º do CTB: a suspensão ocorre ao atingir 20 pontos (com 2 ou mais gravíssimas), 30 pontos (com 1 gravíssima) ou 40 pontos (sem nenhuma gravíssima), no período de 12 meses."
    },
    {
        id: 21,
        materia: "Legislação de Trânsito",
        banca: BANCA,
        enunciado: "A CNH de um condutor com 65 anos de idade tem validade de 3 anos.",
        gabarito: "E",
        comentario: "ERRADO. A validade da CNH é de 10 anos (menos de 50 anos), 5 anos (de 50 a 69 anos) e 3 anos (70 anos ou mais). Aos 65 anos, o prazo é de 5 anos."
    },
    {
        id: 22,
        materia: "Legislação de Trânsito",
        banca: BANCA,
        enunciado: "A Permissão para Dirigir tem validade de um ano e, ao final desse período, o condutor obterá a CNH se não tiver cometido infração grave ou gravíssima nem for reincidente em infração média.",
        gabarito: "C",
        comentario: "CERTO. Art. 148, § 3º do CTB: a CNH é conferida ao término de 1 ano da PPD ao condutor que não tenha cometido infração de natureza grave ou gravíssima ou seja reincidente em infração média."
    },
    {
        id: 23,
        materia: "Legislação de Trânsito",
        banca: BANCA,
        enunciado: "Em caso de conflito entre as indicações de um semáforo e as ordens de um agente de trânsito, deve prevalecer a indicação do semáforo.",
        gabarito: "E",
        comentario: "ERRADO. Art. 89 do CTB: as ordens do agente de trânsito prevalecem sobre as indicações do semáforo, que prevalecem sobre os demais sinais, que prevalecem sobre as normas gerais de circulação."
    },
    {
        id: 24,
        materia: "Legislação de Trânsito",
        banca: BANCA,
        enunciado: "Compete à Polícia Rodoviária Federal julgar, em primeira instância, os recursos contra as multas por ela aplicadas nas rodovias federais.",
        gabarito: "E",
        comentario: "ERRADO. A PRF aplica e arrecada as multas (Art. 20 do CTB), mas o recurso é julgado pela JARI (Junta Administrativa de Recursos de Infrações), colegiado que funciona junto ao órgão executivo."
    },
    {
        id: 25,
        materia: "Legislação de Trânsito",
        banca: BANCA,
        enunciado: "A simples recusa do condutor em realizar o teste do etilômetro configura o crime de embriaguez ao volante, previsto no Art. 306 do CTB.",
        gabarito: "E",
        comentario: "ERRADO. A recusa é infração administrativa autônoma (Art. 165-A). O crime do Art. 306 exige a constatação da alteração da capacidade psicomotora por álcool ou substância psicoativa, e ninguém é obrigado a produzir prova contra si mesmo."
    },
    {
        id: 26,
        materia: "Legislação de Trânsito",
        banca: BANCA,
        enunciado: "A embriaguez ao volante pode ser comprovada por meios diversos do etilômetro e do exame de sangue, como prova testemunhal, vídeo e exame clínico, observado o direito à contraprova.",
        gabarito: "C",
        comentario: "CERTO. Art. 306, § 2º do CTB: a verificação poderá ser obtida por teste de alcoolemia, exame clínico, perícia, vídeo, prova testemunhal ou outros meios de prova em direito admitidos."
    },
    {
        id: 27,
        materia: "Legislação de Trânsito",
        banca: BANCA,
        enunciado: "O crime de embriaguez ao volante é punido com reclusão de 6 meses a 3 anos, multa e suspensão ou proibição de se obter a habilitação.",
        gabarito: "E",
        comentario: "ERRADO. A pena do Art. 306 do CTB é de DETENÇÃO de 6 meses a 3 anos, multa e suspensão ou proibição de se obter a permissão ou a habilitação para dirigir veículo automotor."
    },
    {
        id: 28,
        materia: "Legislação de Trânsito",
        banca: BANCA,
        enunciado: "O condutor que se afasta do local do acidente para fugir à responsabilidade penal ou civil só comete o crime do Art. 305 do CTB se do acidente tiver resultado vítima.",
        gabarito: "E",
        comentario: "ERRADO. O Art. 305 pune afastar-se do local do acidente para fugir à responsabilidade penal ou civil que lhe possa ser atribuída, independentemente de ter havido vítima."
    },
    {
        id: 29,
        materia: "Legislação de Trânsito",
        banca: BANCA,
        enunciado: "Dirigir veículo automotor sem habilitação configura, em qualquer hipótese, o crime previsto no Art. 309 do CTB.",
        gabarito: "E",
        comentario: "ERRADO. O crime do Art. 309 exige que a conduta GERE PERIGO DE DANO. Sem esse perigo concreto, dirigir sem habilitação é apenas infração administrativa (Art. 162)."
    },
    {
        id: 30,
        materia: "Legislação de Trânsito",
        banca: BANCA,
        enunciado: "A apreensão do veículo é penalidade prevista no CTB, ao passo que a remoção do veículo é medida administrativa.",
        gabarito: "C",
        comentario: "CERTO. A apreensão do veículo consta do rol de penalidades (Art. 256); a remoção do veículo é medida administrativa (Art. 269)."
    },
    {
        id: 31,
        materia: "Legislação de Trânsito",
        banca: BANCA,
        enunciado: "Ao condutor de veículo envolvido em acidente de trânsito com vítima que prestar pronto e integral socorro não se imporá prisão em flagrante nem se exigirá fiança.",
        gabarito: "C",
        comentario: "CERTO. Previsão literal do Art. 301 do CTB."
    },
    {
        id: 32,
        materia: "Legislação de Trânsito",
        banca: BANCA,
        enunciado: "A pena do homicídio culposo na direção de veículo automotor é aumentada de um terço à metade se o agente deixa de prestar socorro, quando possível fazê-lo sem risco pessoal, à vítima do acidente.",
        gabarito: "C",
        comentario: "CERTO. Art. 302, § 1º, III do CTB: a omissão de socorro é causa de aumento de pena de um terço à metade."
    },

    /* ---------------- LÍNGUA PORTUGUESA ---------------- */
    {
        id: 4,
        materia: "Língua Portuguesa",
        banca: BANCA,
        enunciado: "No período 'Os policiais mantiveram a barreira na rodovia, porquanto havia risco iminente de deslizamento', a conjunção 'porquanto' pode ser substituída por 'embora' sem alteração do sentido original.",
        gabarito: "E",
        comentario: "ERRADO. 'Porquanto' possui valor causal/explicativo (equivale a 'porque', 'visto que'), enquanto 'embora' possui valor concessivo. A troca alteraria completamente o sentido do período."
    },
    {
        id: 33,
        materia: "Língua Portuguesa",
        banca: BANCA,
        enunciado: "No período 'Embora a rodovia estivesse interditada, os motoristas seguiram viagem', a substituição de 'Embora' por 'Ainda que' preserva a correção gramatical e o sentido original.",
        gabarito: "C",
        comentario: "CERTO. Ambas as expressões são concessivas e pedem verbo no subjuntivo ('estivesse'), de modo que a troca não altera a correção nem o sentido."
    },
    {
        id: 34,
        materia: "Língua Portuguesa",
        banca: BANCA,
        enunciado: "No período 'Posto que haja risco de deslizamento, a pista permanecerá aberta', a expressão 'posto que' introduz uma relação de causa.",
        gabarito: "E",
        comentario: "ERRADO. 'Posto que' tem valor concessivo (equivale a 'embora'). A ideia é de contraste: apesar do risco, a pista continua aberta."
    },
    {
        id: 35,
        materia: "Língua Portuguesa",
        banca: BANCA,
        enunciado: "Na frase 'Houve vários acidentes na rodovia durante o feriado', o verbo está corretamente empregado no singular, pois 'haver', com sentido de 'ocorrer', é impessoal; a forma 'Houveram vários acidentes' seria inadequada.",
        gabarito: "C",
        comentario: "CERTO. O verbo haver, no sentido de existir ou ocorrer, é impessoal e fica na terceira pessoa do singular, ainda que o complemento esteja no plural."
    },
    {
        id: 36,
        materia: "Língua Portuguesa",
        banca: BANCA,
        enunciado: "Em 'Vendem-se veículos apreendidos', o pronome 'se' é partícula apassivadora e o verbo concorda com o sujeito 'veículos apreendidos'.",
        gabarito: "C",
        comentario: "CERTO. Com verbo transitivo direto, o 'se' apassiva a oração e o verbo concorda com o sujeito paciente ('Veículos apreendidos são vendidos')."
    },
    {
        id: 37,
        materia: "Língua Portuguesa",
        banca: BANCA,
        enunciado: "Segundo a norma-padrão, o enunciado 'Precisa-se de motoristas' deve ser reescrito como 'Precisam-se de motoristas'.",
        gabarito: "E",
        comentario: "ERRADO. Com verbo transitivo indireto ('precisar de'), o 'se' é índice de indeterminação do sujeito e o verbo permanece no singular: 'Precisa-se de motoristas'."
    },
    {
        id: 38,
        materia: "Língua Portuguesa",
        banca: BANCA,
        enunciado: "Está correto o emprego do acento indicativo de crase em 'Os policiais foram à pé até o local da ocorrência'.",
        gabarito: "E",
        comentario: "ERRADO. Não ocorre crase antes de palavra masculina: 'foram a pé'. O artigo feminino 'a' não está presente."
    },
    {
        id: 39,
        materia: "Língua Portuguesa",
        banca: BANCA,
        enunciado: "Na norma-padrão, está correta a colocação pronominal em 'Não vi-o na barreira ontem'.",
        gabarito: "E",
        comentario: "ERRADO. O advérbio de negação 'não' é palavra atrativa e exige próclise: 'Não o vi na barreira ontem'."
    },
    {
        id: 40,
        materia: "Língua Portuguesa",
        banca: BANCA,
        enunciado: "No trecho 'O agente, que estava de plantão, atendeu a ocorrência', a retirada das vírgulas transformaria a oração adjetiva de explicativa em restritiva, o que alteraria o sentido do trecho.",
        gabarito: "C",
        comentario: "CERTO. Com vírgulas, a oração apenas explica (há um único agente em foco). Sem vírgulas, ela restringe e sugere que há outros agentes que NÃO estavam de plantão."
    },
    {
        id: 41,
        materia: "Língua Portuguesa",
        banca: BANCA,
        enunciado: "Na frase 'Os policiais rodoviários federais, realizaram a apreensão', a vírgula após o sujeito está correta, pois marca a pausa da leitura.",
        gabarito: "E",
        comentario: "ERRADO. Não se separa o sujeito do verbo por vírgula. A vírgula só seria correta se houvesse um termo intercalado entre vírgulas."
    },

    /* ---------------- LÍNGUA ESTRANGEIRA ---------------- */
    {
        id: 99,
        materia: "Língua Estrangeira",
        banca: BANCA,
        enunciado: "Em espanhol, a palavra 'esposas' é um falso cognato e, em contexto policial, pode significar 'algemas', e não apenas 'cônjuges'.",
        gabarito: "C",
        comentario: "CERTO. Em espanhol, 'esposas' significa tanto 'esposas (cônjuges)' quanto 'algemas'; em textos policiais, o sentido de 'algemas' é comum."
    },
    {
        id: 100,
        materia: "Língua Estrangeira",
        banca: BANCA,
        enunciado: "Em inglês, o advérbio 'actually' equivale a 'atualmente' em português.",
        gabarito: "E",
        comentario: "ERRADO. 'Actually' é falso cognato e significa 'na verdade' ou 'de fato'. 'Atualmente' em inglês é 'currently' ou 'nowadays'."
    },

    /* ---------------- RLM E FÍSICA ---------------- */
    {
        id: 5,
        materia: "RLM e Física",
        banca: BANCA,
        enunciado: "A negação lógica da proposição 'Se o condutor está embriagado, então ele será autuado' é equivalente a 'O condutor está embriagado e não será autuado'.",
        gabarito: "C",
        comentario: "CERTO. A negação de uma condicional (P → Q) faz-se mantendo a primeira proposição (P) e negando a segunda (~Q), ligadas pelo conectivo 'E' (regra do MANÉ)."
    },
    {
        id: 6,
        materia: "RLM e Física",
        banca: BANCA,
        enunciado: "Em uma pista horizontal e seca, dois veículos idênticos trafegam com velocidades de 50 km/h e 100 km/h, respectivamente. Caso ambos acionem os freios simultaneamente com a mesma desaceleração constante, a distância percorrida pelo segundo veículo até parar será o dobro da distância percorrida pelo primeiro.",
        gabarito: "E",
        comentario: "ERRADO. Pela Equação de Torricelli (V² = V0² + 2·a·ΔS), a distância de frenagem é proporcional ao QUADRADO da velocidade inicial. Como a velocidade dobrou (2x), a distância de frenagem será 4 vezes maior (2² = 4)."
    },
    {
        id: 42,
        materia: "RLM e Física",
        banca: BANCA,
        enunciado: "A negação da proposição 'Todos os motoristas respeitam a sinalização' é 'Nenhum motorista respeita a sinalização'.",
        gabarito: "E",
        comentario: "ERRADO. A negação de 'Todo A é B' é 'Algum A não é B': 'Pelo menos um motorista não respeita a sinalização'. 'Nenhum' é a proposição contrária, não a negação."
    },
    {
        id: 43,
        materia: "RLM e Física",
        banca: BANCA,
        enunciado: "A proposição 'João é policial ou Maria é médica' só é falsa quando as duas proposições simples que a compõem forem falsas.",
        gabarito: "C",
        comentario: "CERTO. A disjunção (P ∨ Q) é verdadeira quando ao menos uma das partes é verdadeira; só é falsa se P e Q forem ambas falsas."
    },
    {
        id: 44,
        materia: "RLM e Física",
        banca: BANCA,
        enunciado: "A proposição 'Se chove, então a pista fica escorregadia' é logicamente equivalente a 'Se a pista não fica escorregadia, então não chove'.",
        gabarito: "C",
        comentario: "CERTO. A contrapositiva (~Q → ~P) é equivalente à condicional original (P → Q)."
    },
    {
        id: 45,
        materia: "RLM e Física",
        banca: BANCA,
        enunciado: "A negação da proposição 'O motorista freou e o carro parou' é 'O motorista não freou ou o carro não parou'.",
        gabarito: "C",
        comentario: "CERTO. Pela lei de De Morgan, a negação de (P ∧ Q) é (~P ∨ ~Q)."
    },
    {
        id: 46,
        materia: "RLM e Física",
        banca: BANCA,
        enunciado: "A velocidade de 72 km/h equivale a 20 m/s.",
        gabarito: "C",
        comentario: "CERTO. Para converter km/h em m/s, divide-se por 3,6: 72 ÷ 3,6 = 20 m/s."
    },
    {
        id: 47,
        materia: "RLM e Física",
        banca: BANCA,
        enunciado: "Um veículo a 108 km/h trafega com velocidade de 40 m/s.",
        gabarito: "E",
        comentario: "ERRADO. 108 ÷ 3,6 = 30 m/s."
    },
    {
        id: 48,
        materia: "RLM e Física",
        banca: BANCA,
        enunciado: "Se a velocidade de um veículo dobrar, sua energia cinética também dobrará.",
        gabarito: "E",
        comentario: "ERRADO. A energia cinética é Ec = m·v²/2. Ela é proporcional ao quadrado da velocidade: dobrando a velocidade, a energia cinética quadruplica."
    },
    {
        id: 49,
        materia: "RLM e Física",
        banca: BANCA,
        enunciado: "Um veículo a 20 m/s que freia com desaceleração constante de 5 m/s² para completamente após percorrer 40 metros.",
        gabarito: "C",
        comentario: "CERTO. Por Torricelli: 0 = 20² − 2·5·ΔS, logo ΔS = 400 ÷ 10 = 40 m."
    },
    {
        id: 50,
        materia: "RLM e Física",
        banca: BANCA,
        enunciado: "Em um lote de 10 veículos, dos quais 4 estão com a documentação irregular, a probabilidade de se escolher ao acaso um veículo irregular é de 40%.",
        gabarito: "C",
        comentario: "CERTO. Probabilidade = casos favoráveis ÷ casos possíveis = 4 ÷ 10 = 0,4 = 40%."
    },
    {
        id: 51,
        materia: "RLM e Física",
        banca: BANCA,
        enunciado: "O número de maneiras de se escolher 2 agentes entre 5 para compor uma patrulha, sem importar a ordem, é igual a 10.",
        gabarito: "C",
        comentario: "CERTO. Como a ordem não importa, é combinação: C(5,2) = 5!/(2!·3!) = 10."
    },
    {
        id: 52,
        materia: "RLM e Física",
        banca: BANCA,
        enunciado: "Em uma colisão perfeitamente inelástica entre dois veículos em sistema isolado, tanto a quantidade de movimento quanto a energia cinética total do sistema se conservam.",
        gabarito: "E",
        comentario: "ERRADO. Em qualquer colisão isolada a quantidade de movimento se conserva, mas na inelástica há perda de energia cinética (deformação, calor, som)."
    },

    /* ---------------- INFORMÁTICA ---------------- */
    {
        id: 7,
        materia: "Informática",
        banca: BANCA,
        enunciado: "Diferentemente dos vírus de computador, os worms não necessitam de um arquivo hospedeiro para se propagar e conseguem se replicar automaticamente através de redes explorando vulnerabilidades nos sistemas.",
        gabarito: "C",
        comentario: "CERTO. Distinção clássica cobrada pelo Cebraspe entre vírus (precisa de hospedeiro e execução pelo usuário) e worm (autônomo na rede)."
    },
    {
        id: 53,
        materia: "Informática",
        banca: BANCA,
        enunciado: "A assinatura digital de uma mensagem garante a confidencialidade do seu conteúdo, pois impede que terceiros a leiam.",
        gabarito: "E",
        comentario: "ERRADO. A assinatura digital garante integridade, autenticidade e não repúdio. A confidencialidade é obtida pela criptografia do conteúdo."
    },
    {
        id: 54,
        materia: "Informática",
        banca: BANCA,
        enunciado: "Ransomware é um tipo de malware que torna inacessíveis os dados da vítima, em geral por meio de criptografia, e exige pagamento para restabelecer o acesso.",
        gabarito: "C",
        comentario: "CERTO. Definição clássica de ransomware (sequestro de dados mediante resgate)."
    },
    {
        id: 55,
        materia: "Informática",
        banca: BANCA,
        enunciado: "Na criptografia assimétrica utiliza-se um par de chaves distintas, uma pública e outra privada, sendo que o que é cifrado com uma só pode ser decifrado com a outra.",
        gabarito: "C",
        comentario: "CERTO. Característica essencial da criptografia assimétrica, base do certificado digital e da assinatura digital."
    },
    {
        id: 56,
        materia: "Informática",
        banca: BANCA,
        enunciado: "O protocolo HTTPS utiliza, por padrão, a porta 80.",
        gabarito: "E",
        comentario: "ERRADO. O HTTPS usa por padrão a porta 443. A porta 80 é a do HTTP, sem criptografia."
    },
    {
        id: 57,
        materia: "Informática",
        banca: BANCA,
        enunciado: "O backup diferencial copia somente os arquivos alterados desde o último backup completo.",
        gabarito: "C",
        comentario: "CERTO. O diferencial acumula as alterações desde o último backup completo; o incremental copia as alterações desde o último backup de qualquer tipo."
    },
    {
        id: 58,
        materia: "Informática",
        banca: BANCA,
        enunciado: "O firewall é um dispositivo ou software capaz de remover vírus que já estejam instalados nos arquivos do computador.",
        gabarito: "E",
        comentario: "ERRADO. O firewall filtra o tráfego de rede segundo regras; a remoção de vírus é função do antivírus."
    },

    /* ---------------- ÉTICA E GEOPOLÍTICA ---------------- */
    {
        id: 8,
        materia: "Ética e Geopolítica",
        banca: BANCA,
        enunciado: "Conforme o Código de Ética Profissional do Servidor Público Civil do Poder Executivo Federal (Decreto n.º 1.171/1994), a pena aplicável ao servidor público pela Comissão de Ética é a de advertência ou suspensão de até 30 dias.",
        gabarito: "E",
        comentario: "ERRADO. A única penalidade aplicável pela Comissão de Ética prevista no Decreto 1.171/1994 é a CENSURA, fundamentada em parecer assinado por todos os seus integrantes."
    },
    {
        id: 59,
        materia: "Ética e Geopolítica",
        banca: BANCA,
        enunciado: "Segundo o Código de Ética do Servidor Público Civil, é admitido ao servidor aceitar presentes de usuários do serviço para agilizar o atendimento, desde que de valor simbólico.",
        gabarito: "E",
        comentario: "ERRADO. É vedado ao servidor solicitar, sugerir ou receber vantagem de qualquer espécie, para si ou para outrem, em razão do cargo, inclusive para influenciar o atendimento."
    },
    {
        id: 60,
        materia: "Ética e Geopolítica",
        banca: BANCA,
        enunciado: "O Brasil faz fronteira terrestre com todos os países da América do Sul, exceto Chile e Equador.",
        gabarito: "C",
        comentario: "CERTO. O Brasil tem fronteira terrestre com 10 países sul-americanos; Chile e Equador são os únicos que não fazem divisa com o território brasileiro."
    },
    {
        id: 61,
        materia: "Ética e Geopolítica",
        banca: BANCA,
        enunciado: "A faixa de fronteira, considerada fundamental para a defesa do território nacional, tem largura de até 100 km ao longo das fronteiras terrestres.",
        gabarito: "E",
        comentario: "ERRADO. Conforme o Art. 20, § 2º da CF, a faixa de fronteira tem até 150 km de largura."
    },
    {
        id: 62,
        materia: "Ética e Geopolítica",
        banca: BANCA,
        enunciado: "Na nomenclatura das rodovias federais, as radiais, que partem de Brasília, têm numeração iniciada pelo algarismo 1.",
        gabarito: "E",
        comentario: "ERRADO. As radiais iniciam com 0 (BR-0xx). As longitudinais iniciam com 1, as transversais com 2, as diagonais com 3 e as de ligação com 4."
    },

    /* ---------------- DIREITO CONSTITUCIONAL ---------------- */
    {
        id: 9,
        materia: "Direito Constitucional",
        banca: BANCA,
        enunciado: "A casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, hipóteses em que o ingresso poderá ocorrer a qualquer hora do dia ou da noite.",
        gabarito: "C",
        comentario: "CERTO. Literalidade do Art. 5º, inciso XI, da Constituição Federal. Apenas o cumprimento de determinação judicial fica restrito ao período do dia."
    },
    {
        id: 63,
        materia: "Direito Constitucional",
        banca: BANCA,
        enunciado: "A Polícia Rodoviária Federal é órgão permanente, organizado e mantido pela União e estruturado em carreira, destinando-se, na forma da lei, ao patrulhamento ostensivo das rodovias federais.",
        gabarito: "C",
        comentario: "CERTO. Art. 144, II e § 2º da Constituição Federal."
    },
    {
        id: 64,
        materia: "Direito Constitucional",
        banca: BANCA,
        enunciado: "Compete à Polícia Rodoviária Federal, com exclusividade, exercer as funções de polícia judiciária da União.",
        gabarito: "E",
        comentario: "ERRADO. Art. 144, § 1º, IV da CF: a Polícia Federal exerce, com exclusividade, as funções de polícia judiciária da União."
    },
    {
        id: 65,
        materia: "Direito Constitucional",
        banca: BANCA,
        enunciado: "Ninguém será preso senão em flagrante delito ou por ordem escrita e fundamentada de autoridade judiciária competente, ressalvados os casos de transgressão militar ou crime propriamente militar.",
        gabarito: "C",
        comentario: "CERTO. Literalidade do Art. 5º, LXI da Constituição Federal."
    },
    {
        id: 66,
        materia: "Direito Constitucional",
        banca: BANCA,
        enunciado: "Segundo a Súmula Vinculante 11 do STF, o uso de algemas só é lícito em caso de resistência, de fundado receio de fuga ou de perigo à integridade física própria ou alheia, devendo a excepcionalidade ser justificada por escrito.",
        gabarito: "C",
        comentario: "CERTO. É o teor da SV 11, cuja inobservância pode gerar responsabilidade disciplinar, civil e penal e a nulidade da prisão ou do ato processual."
    },

    /* ---------------- DIREITO ADMINISTRATIVO ---------------- */
    {
        id: 10,
        materia: "Direito Administrativo",
        banca: BANCA,
        enunciado: "De acordo com a Lei de Improbidade Administrativa atualizada, configura ato de improbidade que causa prejuízo ao erário a ação ou omissão culposa do agente público que enseje perda patrimonial.",
        gabarito: "E",
        comentario: "ERRADO. Após a reforma promovida pela Lei 14.230/2021, não existe mais ato de improbidade administrativa na modalidade culposa; exige-se a comprovação de DOLO específico."
    },
    {
        id: 68,
        materia: "Direito Administrativo",
        banca: BANCA,
        enunciado: "Discricionariedade, autoexecutoriedade e coercibilidade são atributos do poder de polícia, segundo a doutrina majoritária.",
        gabarito: "C",
        comentario: "CERTO. Atributos clássicos do poder de polícia (DAC)."
    },
    {
        id: 69,
        materia: "Direito Administrativo",
        banca: BANCA,
        enunciado: "A anulação de ato administrativo por ilegalidade pode ser realizada tanto pela própria Administração quanto pelo Poder Judiciário e, em regra, produz efeitos retroativos.",
        gabarito: "C",
        comentario: "CERTO. Súmula 473 do STF: a Administração pode anular seus próprios atos quando eivados de vícios que os tornam ilegais; o Judiciário também pode fazê-lo. Os efeitos são ex tunc."
    },
    {
        id: 70,
        materia: "Direito Administrativo",
        banca: BANCA,
        enunciado: "A revogação de ato administrativo fundada em razões de ilegalidade é competência do Poder Judiciário e produz efeitos retroativos.",
        gabarito: "E",
        comentario: "ERRADO. A revogação se funda em conveniência e oportunidade, é feita apenas pela Administração e tem efeitos ex nunc. A ilegalidade enseja ANULAÇÃO."
    },
    {
        id: 71,
        materia: "Direito Administrativo",
        banca: BANCA,
        enunciado: "Quanto aos requisitos do ato administrativo, competência, finalidade e forma são sempre vinculados, ao passo que motivo e objeto podem ser discricionários.",
        gabarito: "C",
        comentario: "CERTO. O mérito administrativo (conveniência e oportunidade) reside no motivo e no objeto do ato discricionário."
    },
    {
        id: 72,
        materia: "Direito Administrativo",
        banca: BANCA,
        enunciado: "Configura abandono de cargo, punível com demissão, a ausência intencional do servidor ao serviço por mais de trinta dias consecutivos.",
        gabarito: "C",
        comentario: "CERTO. Arts. 138 e 132, II da Lei 8.112/1990."
    },
    {
        id: 73,
        materia: "Direito Administrativo",
        banca: BANCA,
        enunciado: "A inassiduidade habitual caracteriza-se pela falta ao serviço, sem causa justificada, por sessenta dias, interpoladamente, durante o período de doze meses.",
        gabarito: "C",
        comentario: "CERTO. Art. 139 da Lei 8.112/1990."
    },
    {
        id: 74,
        materia: "Direito Administrativo",
        banca: BANCA,
        enunciado: "Segundo a Lei 8.112/1990, a posse em cargo público deve ocorrer no prazo de 15 dias contados da publicação do ato de provimento.",
        gabarito: "E",
        comentario: "ERRADO. O prazo para a posse é de 30 dias contados da publicação do ato de provimento. Os 15 dias são o prazo para entrar em exercício, contados da posse."
    },
    {
        id: 75,
        materia: "Direito Administrativo",
        banca: BANCA,
        enunciado: "A ação disciplinar prescreve em cinco anos quanto à pena de advertência.",
        gabarito: "E",
        comentario: "ERRADO. Art. 142 da Lei 8.112/1990: a prescrição é de 180 dias para a advertência, 2 anos para a suspensão e 5 anos para demissão, cassação de aposentadoria ou disponibilidade e destituição de cargo em comissão."
    },
    {
        id: 76,
        materia: "Direito Administrativo",
        banca: BANCA,
        enunciado: "O princípio da eficiência integra expressamente o caput do Art. 37 da Constituição Federal desde a promulgação do texto originário, em 1988.",
        gabarito: "E",
        comentario: "ERRADO. A eficiência foi incluída no caput do Art. 37 pela Emenda Constitucional 19/1998."
    },

    /* ---------------- DIREITO PENAL ---------------- */
    {
        id: 11,
        materia: "Direito Penal",
        banca: BANCA,
        enunciado: "O policial rodoviário federal que, em razão da função, exige de um motorista determinada quantia em dinheiro para não lavrar auto de infração pratica o crime de corrupção passiva.",
        gabarito: "E",
        comentario: "ERRADO. O verbo 'EXIGIR' caracteriza o crime de CONCUSSÃO (Art. 316 do Código Penal). A corrupção passiva (Art. 317) ocorre quando o funcionário solicita, recebe ou aceita promessa de vantagem indevida."
    },
    {
        id: 77,
        materia: "Direito Penal",
        banca: BANCA,
        enunciado: "A legítima defesa pressupõe agressão injusta, atual ou iminente, a direito próprio ou alheio, e o uso moderado dos meios necessários para repeli-la.",
        gabarito: "C",
        comentario: "CERTO. Art. 25 do Código Penal."
    },
    {
        id: 78,
        materia: "Direito Penal",
        banca: BANCA,
        enunciado: "O estado de necessidade é causa de exclusão da culpabilidade do agente.",
        gabarito: "E",
        comentario: "ERRADO. O estado de necessidade (Art. 23, I do CP) é causa de exclusão da ILICITUDE, assim como a legítima defesa, o estrito cumprimento de dever legal e o exercício regular de direito."
    },
    {
        id: 79,
        materia: "Direito Penal",
        banca: BANCA,
        enunciado: "São penalmente inimputáveis os menores de dezesseis anos.",
        gabarito: "E",
        comentario: "ERRADO. Art. 27 do CP e Art. 228 da CF: são penalmente inimputáveis os menores de 18 anos, sujeitos às normas da legislação especial (ECA)."
    },
    {
        id: 80,
        materia: "Direito Penal",
        banca: BANCA,
        enunciado: "Configura o crime de prevaricação o funcionário público que deixa de praticar, indevidamente, ato de ofício para satisfazer interesse ou sentimento pessoal.",
        gabarito: "C",
        comentario: "CERTO. Art. 319 do Código Penal. A finalidade de satisfazer interesse ou sentimento pessoal é o elemento subjetivo específico do crime."
    },
    {
        id: 81,
        materia: "Direito Penal",
        banca: BANCA,
        enunciado: "O crime de corrupção ativa só pode ser praticado por funcionário público.",
        gabarito: "E",
        comentario: "ERRADO. A corrupção ativa (Art. 333 do CP) consiste em oferecer ou prometer vantagem indevida a funcionário público e pode ser praticada por qualquer pessoa. Quem pratica a corrupção passiva é o funcionário."
    },
    {
        id: 82,
        materia: "Direito Penal",
        banca: BANCA,
        enunciado: "O crime de desacato consiste em desacatar funcionário público no exercício da função ou em razão dela, e é praticado por particular contra o funcionário.",
        gabarito: "C",
        comentario: "CERTO. Art. 331 do Código Penal. O sujeito passivo é o funcionário público ofendido no exercício da função ou em razão dela."
    },
    {
        id: 83,
        materia: "Direito Penal",
        banca: BANCA,
        enunciado: "Constitui contrabando importar ou exportar mercadoria proibida, ao passo que o descaminho consiste em iludir o pagamento de direito ou imposto devido pela entrada, saída ou consumo de mercadoria.",
        gabarito: "C",
        comentario: "CERTO. Arts. 334-A (contrabando) e 334 (descaminho) do Código Penal."
    },

    /* ---------------- DIREITO PROCESSUAL PENAL ---------------- */
    {
        id: 12,
        materia: "Direito Processual Penal",
        banca: BANCA,
        enunciado: "Qualquer pessoa do povo tem o dever jurídico de prender quem quer que seja encontrado em flagrante delito, sob pena de responsabilização criminal por prevaricação.",
        gabarito: "E",
        comentario: "ERRADO. Conforme o Art. 301 do CPP, qualquer do povo PODE (flagrante facultativo) prender quem esteja em flagrante delito; apenas as autoridades policiais e seus agentes DEVEM (flagrante obrigatório)."
    },
    {
        id: 84,
        materia: "Direito Processual Penal",
        banca: BANCA,
        enunciado: "Considera-se em flagrante delito quem é encontrado, logo depois da infração, com instrumentos, armas, objetos ou papéis que façam presumir ser ele o autor.",
        gabarito: "C",
        comentario: "CERTO. Art. 302, IV do CPP (flagrante presumido ou ficto)."
    },
    {
        id: 85,
        materia: "Direito Processual Penal",
        banca: BANCA,
        enunciado: "De acordo com a Súmula 145 do STF, não há crime quando a preparação do flagrante pela polícia torna impossível a sua consumação.",
        gabarito: "C",
        comentario: "CERTO. É o chamado flagrante preparado ou provocado, que configura crime impossível."
    },
    {
        id: 86,
        materia: "Direito Processual Penal",
        banca: BANCA,
        enunciado: "No flagrante esperado, a polícia provoca o agente a praticar o crime, razão pela qual a prisão é considerada nula.",
        gabarito: "E",
        comentario: "ERRADO. No flagrante ESPERADO a polícia apenas aguarda a prática do crime, sem provocá-lo, e a prisão é válida. A provocação caracteriza o flagrante PREPARADO."
    },
    {
        id: 87,
        materia: "Direito Processual Penal",
        banca: BANCA,
        enunciado: "Ao receber o auto de prisão em flagrante, o juiz deverá, fundamentadamente, relaxar a prisão ilegal, converter a prisão em flagrante em preventiva, quando presentes os requisitos legais, ou conceder liberdade provisória, com ou sem fiança.",
        gabarito: "C",
        comentario: "CERTO. Art. 310 do CPP."
    },
    {
        id: 88,
        materia: "Direito Processual Penal",
        banca: BANCA,
        enunciado: "O inquérito policial é dispensável para o oferecimento da denúncia quando o Ministério Público já dispõe de elementos suficientes sobre a materialidade e a autoria do crime.",
        gabarito: "C",
        comentario: "CERTO. O inquérito é procedimento administrativo informativo e dispensável (Art. 39, § 5º do CPP)."
    },
    {
        id: 89,
        materia: "Direito Processual Penal",
        banca: BANCA,
        enunciado: "A autoridade policial pode determinar o arquivamento do inquérito policial quando concluir pela insuficiência de provas.",
        gabarito: "E",
        comentario: "ERRADO. Art. 17 do CPP: a autoridade policial não poderá mandar arquivar autos de inquérito. O arquivamento é decidido pelo Ministério Público, com a respectiva comunicação e controle previstos em lei."
    },

    /* ---------------- LEGISLAÇÃO ESPECIAL ---------------- */
    {
        id: 13,
        materia: "Legislação Especial",
        banca: BANCA,
        enunciado: "Conforme a Lei de Abuso de Autoridade (Lei n.º 13.869/2019), a divergência na interpretação de lei ou na avaliação de fatos e provas não configura abuso de autoridade.",
        gabarito: "C",
        comentario: "CERTO. Previsão expressa no Art. 1º, § 2º da Lei 13.869/2019, que protege a independência funcional e afasta o chamado crime de hermenêutica."
    },
    {
        id: 90,
        materia: "Legislação Especial",
        banca: BANCA,
        enunciado: "O porte ilegal de arma de fogo de uso permitido é punido com detenção de 1 a 3 anos.",
        gabarito: "E",
        comentario: "ERRADO. O porte ilegal de arma de uso permitido (Art. 14 da Lei 10.826/2003) é punido com RECLUSÃO de 2 a 4 anos e multa. A detenção de 1 a 3 anos é a pena da posse irregular (Art. 12)."
    },
    {
        id: 91,
        materia: "Legislação Especial",
        banca: BANCA,
        enunciado: "Manter sob guarda, no interior de sua residência, arma de fogo de uso permitido sem autorização e em desacordo com determinação legal configura posse irregular, punida com detenção de 1 a 3 anos e multa.",
        gabarito: "C",
        comentario: "CERTO. Art. 12 da Lei 10.826/2003."
    },
    {
        id: 92,
        materia: "Legislação Especial",
        banca: BANCA,
        enunciado: "O tráfico privilegiado de drogas, previsto no Art. 33, § 4º da Lei de Drogas, é crime hediondo.",
        gabarito: "E",
        comentario: "ERRADO. Segundo o STF, o tráfico privilegiado não tem natureza hedionda nem equiparada, ao contrário do tráfico previsto no caput do Art. 33."
    },
    {
        id: 93,
        materia: "Legislação Especial",
        banca: BANCA,
        enunciado: "O crime de tráfico de drogas descrito no caput do Art. 33 da Lei 11.343/2006 é punido com reclusão de 5 a 15 anos e pagamento de multa.",
        gabarito: "C",
        comentario: "CERTO. É a pena prevista no preceito secundário do Art. 33, caput."
    },
    {
        id: 94,
        materia: "Legislação Especial",
        banca: BANCA,
        enunciado: "Os crimes de abuso de autoridade exigem a finalidade específica de prejudicar outrem, beneficiar a si mesmo ou a terceiro, ou agir por mero capricho ou satisfação pessoal.",
        gabarito: "C",
        comentario: "CERTO. Art. 1º, § 1º da Lei 13.869/2019."
    },

    /* ---------------- DIREITOS HUMANOS ---------------- */
    {
        id: 14,
        materia: "Direitos Humanos",
        banca: BANCA,
        enunciado: "É legítimo o uso de arma de fogo por agente de segurança pública contra pessoa em fuga que esteja desarmada, desde que ela tenha acabado de praticar infração penal grave contra o patrimônio.",
        gabarito: "E",
        comentario: "ERRADO. A Lei 13.060/2014 (Art. 2º, parágrafo único, I) proíbe expressamente o uso de arma de fogo contra pessoa em fuga que esteja desarmada ou que não represente risco imediato de morte ou de lesão grave."
    },
    {
        id: 67,
        materia: "Direitos Humanos",
        banca: BANCA,
        enunciado: "Segundo o entendimento do STF consolidado na Súmula Vinculante 25, é lícita a prisão civil do depositário infiel, qualquer que seja a modalidade do depósito.",
        gabarito: "E",
        comentario: "ERRADO. A SV 25 afirma justamente o contrário: é ILÍCITA a prisão civil de depositário infiel. A única prisão civil por dívida admitida é a do devedor de pensão alimentícia."
    },
    {
        id: 95,
        materia: "Direitos Humanos",
        banca: BANCA,
        enunciado: "De acordo com a Convenção Americana de Direitos Humanos (Pacto de São José da Costa Rica), ninguém deve ser detido por dívidas, ressalvado o inadimplemento de obrigação alimentar.",
        gabarito: "C",
        comentario: "CERTO. Art. 7º, item 7 da Convenção Americana sobre Direitos Humanos."
    },
    {
        id: 96,
        materia: "Direitos Humanos",
        banca: BANCA,
        enunciado: "O crime de tortura é inafiançável e insuscetível de graça ou anistia.",
        gabarito: "C",
        comentario: "CERTO. Art. 1º, § 6º da Lei 9.455/1997."
    },
    {
        id: 97,
        materia: "Direitos Humanos",
        banca: BANCA,
        enunciado: "Na Lei de Tortura, a pena é aumentada de metade a dois terços quando o crime é cometido por agente público.",
        gabarito: "E",
        comentario: "ERRADO. Art. 1º, § 4º, I da Lei 9.455/1997: a pena é aumentada de 1/6 a 1/3 quando o crime é cometido por agente público."
    },
    {
        id: 98,
        materia: "Direitos Humanos",
        banca: BANCA,
        enunciado: "Os órgãos de segurança pública devem priorizar a utilização de instrumentos de menor potencial ofensivo, desde que o seu uso não coloque em risco a integridade física ou psíquica dos policiais.",
        gabarito: "C",
        comentario: "CERTO. É a diretriz da Lei 13.060/2014 sobre o uso dos instrumentos de menor potencial ofensivo pelos agentes de segurança pública."
    }
];
