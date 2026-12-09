'use strict';

/* =========================================================
   ESTADO E ARMAZENAMENTO
========================================================= */
const CHAVES = {
    stats: 'prf_stats_v3',
    erros: 'prf_erros_v3',
    estudados: 'prf_estudados_v3'
};

function lerStorage(chave, padrao) {
    try {
        const bruto = localStorage.getItem(chave);
        if (bruto === null) return padrao;
        const valor = JSON.parse(bruto);
        return valor === null || valor === undefined ? padrao : valor;
    } catch (erro) {
        console.warn(`Não foi possível ler "${chave}" do armazenamento.`, erro);
        return padrao;
    }
}

function salvarStorage(chave, valor) {
    try {
        localStorage.setItem(chave, JSON.stringify(valor));
    } catch (erro) {
        console.warn(`Não foi possível salvar "${chave}" no armazenamento.`, erro);
    }
}

function normalizarStats(s) {
    const base = { total: 0, acertos: 0, erros: 0, porMateria: {} };
    if (!s || typeof s !== 'object') return base;
    return {
        total: Number(s.total) || 0,
        acertos: Number(s.acertos) || 0,
        erros: Number(s.erros) || 0,
        porMateria: s.porMateria && typeof s.porMateria === 'object' ? s.porMateria : {}
    };
}

function listaOuVazia(v) {
    return Array.isArray(v) ? v : [];
}

let estatisticas = normalizarStats(lerStorage(CHAVES.stats, null));
let cadernoErros = listaOuVazia(lerStorage(CHAVES.erros, []));
let topicosConcluidos = listaOuVazia(lerStorage(CHAVES.estudados, []));

let questoesFiltradas = [];
let indiceAtual = 0;
let segundos = 0;
let intervaloTimer = null;
let questaoRespondida = false;
let simuladoFinalizado = false;
let sessao = { acertos: 0, erros: 0, brancos: 0 };

/* =========================================================
   UTILITÁRIOS
========================================================= */
const $ = (id) => document.getElementById(id);

function escapar(texto) {
    return String(texto)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function normalizar(texto) {
    return String(texto).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function embaralhar(lista) {
    // Fisher-Yates: distribuição uniforme (o sort com Math.random é enviesado)
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

function formatarTempo(totalSegundos) {
    const min = String(Math.floor(totalSegundos / 60)).padStart(2, '0');
    const seg = String(totalSegundos % 60).padStart(2, '0');
    return `${min}:${seg}`;
}

function materiasDisponiveis() {
    const existentes = new Set([
        ...materiaisEstudo.map((m) => m.materia),
        ...bancoQuestoes.map((q) => q.materia)
    ]);
    const ordenadas = ordemMaterias.filter((m) => existentes.has(m));
    const extras = [...existentes].filter((m) => !ordemMaterias.includes(m));
    return [...ordenadas, ...extras];
}

/* =========================================================
   INICIALIZAÇÃO
========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    popularFiltros();
    limparCadernoDeErrosInvalidos();
    atualizarDashboard();
    renderizarMaterial();
    iniciarSimulado();
    renderizarCadernoErros();

    $('arquivo-backup').addEventListener('change', importarBackup);
});

function popularFiltros() {
    const materias = materiasDisponiveis();
    const opcoes = materias.map((m) => `<option value="${escapar(m)}">${escapar(m)}</option>`).join('');

    $('filtro-materia').innerHTML = `<option value="todas">Todas as matérias</option>${opcoes}`;
    $('simulado-materia').innerHTML = `
        <option value="todas">Simulado geral (todas)</option>
        <option value="__erros__">📕 Somente meus erros</option>
        ${opcoes}
    `;
}

function limparCadernoDeErrosInvalidos() {
    const idsValidos = new Set(bancoQuestoes.map((q) => q.id));
    const limpo = cadernoErros.filter((id) => idsValidos.has(id));
    if (limpo.length !== cadernoErros.length) {
        cadernoErros = limpo;
        salvarStorage(CHAVES.erros, cadernoErros);
    }
    const topicosValidos = new Set(materiaisEstudo.map((m) => m.id));
    const topicosLimpos = topicosConcluidos.filter((id) => topicosValidos.has(id));
    if (topicosLimpos.length !== topicosConcluidos.length) {
        topicosConcluidos = topicosLimpos;
        salvarStorage(CHAVES.estudados, topicosConcluidos);
    }
}

/* =========================================================
   ATALHOS DE TECLADO (simulado: C, E, B, Enter)
========================================================= */
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    // Não captura teclas enquanto a pessoa digita ou usa um select
    const alvo = e.target;
    if (alvo && ['INPUT', 'SELECT', 'TEXTAREA'].includes(alvo.tagName)) return;

    if (!$('simulado').classList.contains('ativa')) return;
    if (simuladoFinalizado || questoesFiltradas.length === 0) return;

    if (!questaoRespondida) {
        const tecla = e.key.toLowerCase();
        if (tecla === 'c') responder('C');
        else if (tecla === 'e') responder('E');
        else if (tecla === 'b') responder('B');
    } else if (e.key === 'Enter') {
        // preventDefault evita que o Enter também "clique" no botão focado
        // (o que pularia duas questões de uma vez)
        e.preventDefault();
        proximaQuestao();
    }
});

/* =========================================================
   NAVEGAÇÃO
========================================================= */
function mudarAba(abaId) {
    document.querySelectorAll('.aba').forEach((aba) => aba.classList.remove('ativa'));
    document.querySelectorAll('.nav-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.aba === abaId);
    });

    const aba = $(abaId);
    if (aba) aba.classList.add('ativa');

    if (abaId === 'simulado' && !simuladoFinalizado && questoesFiltradas.length > 0) {
        iniciarCronometro();
    } else {
        pararCronometro();
    }

    if (abaId === 'erros') renderizarCadernoErros();
    if (abaId === 'dashboard') atualizarDashboard();

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Mantida por compatibilidade com versões anteriores
function irParaAba(abaId) {
    mudarAba(abaId);
}

/* =========================================================
   DASHBOARD
========================================================= */
function atualizarDashboard() {
    $('stat-total').innerText = estatisticas.total;
    $('stat-acertos').innerText = estatisticas.acertos;
    $('stat-erros').innerText = estatisticas.erros;

    const taxa = estatisticas.total > 0
        ? Math.round((estatisticas.acertos / estatisticas.total) * 100)
        : 0;
    $('stat-taxa-acerto').innerText = `${taxa}% de precisão`;
    $('stat-liquida').innerText = estatisticas.acertos - estatisticas.erros;
    $('badge-erros').innerText = cadernoErros.length;

    const totalTopicos = materiaisEstudo.length;
    const concluidos = topicosConcluidos.length;
    const pct = totalTopicos > 0 ? Math.round((concluidos / totalTopicos) * 100) : 0;
    $('progresso-texto').innerText = `${concluidos}/${totalTopicos} tópicos (${pct}%)`;
    $('progresso-barra').style.width = `${pct}%`;

    renderizarDesempenhoPorMateria();
}

function renderizarDesempenhoPorMateria() {
    const container = $('desempenho-materias');
    const linhas = materiasDisponiveis().map((materia) => {
        const topicos = materiaisEstudo.filter((m) => m.materia === materia);
        const estudados = topicos.filter((m) => topicosConcluidos.includes(m.id)).length;
        const dados = estatisticas.porMateria[materia] || { acertos: 0, erros: 0 };
        const respondidas = dados.acertos + dados.erros;
        const precisao = respondidas > 0 ? Math.round((dados.acertos / respondidas) * 100) : null;
        const largura = precisao === null ? 0 : precisao;

        return `
            <div class="materia-row">
                <div class="materia-row-top">
                    <strong>${escapar(materia)}</strong>
                    <span class="materia-meta">
                        📚 ${estudados}/${topicos.length} estudados •
                        ${precisao === null ? 'sem questões respondidas' : `🎯 ${precisao}% (${dados.acertos}/${respondidas})`}
                    </span>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width: ${largura}%"></div></div>
            </div>
        `;
    });
    container.innerHTML = linhas.join('');
}

function zerarEstatisticas() {
    if (!confirm('Deseja realmente zerar seu histórico de questões, progresso de leitura e caderno de erros?')) return;

    estatisticas = normalizarStats(null);
    cadernoErros = [];
    topicosConcluidos = [];
    salvarStorage(CHAVES.stats, estatisticas);
    salvarStorage(CHAVES.erros, cadernoErros);
    salvarStorage(CHAVES.estudados, topicosConcluidos);

    atualizarDashboard();
    renderizarMaterial();
    renderizarCadernoErros();
    iniciarSimulado();
}

/* =========================================================
   BACKUP (exportar / importar progresso)
========================================================= */
function exportarBackup() {
    const backup = {
        versao: 3,
        exportadoEm: new Date().toISOString(),
        estatisticas,
        cadernoErros,
        topicosConcluidos
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `prf-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}

function importarBackup(evento) {
    const arquivo = evento.target.files && evento.target.files[0];
    evento.target.value = ''; // permite importar o mesmo arquivo de novo
    if (!arquivo) return;

    const leitor = new FileReader();
    leitor.onload = () => {
        try {
            const dados = JSON.parse(leitor.result);
            if (!dados || typeof dados !== 'object' || !dados.estatisticas) {
                throw new Error('Formato inválido');
            }
            if (!confirm('Importar este backup vai substituir seu progresso atual. Continuar?')) return;

            estatisticas = normalizarStats(dados.estatisticas);
            cadernoErros = listaOuVazia(dados.cadernoErros);
            topicosConcluidos = listaOuVazia(dados.topicosConcluidos);
            limparCadernoDeErrosInvalidos();

            salvarStorage(CHAVES.stats, estatisticas);
            salvarStorage(CHAVES.erros, cadernoErros);
            salvarStorage(CHAVES.estudados, topicosConcluidos);

            atualizarDashboard();
            renderizarMaterial();
            renderizarCadernoErros();
            iniciarSimulado();
            alert('Backup importado com sucesso!');
        } catch (erro) {
            alert('Não foi possível importar: o arquivo não é um backup válido.');
        }
    };
    leitor.readAsText(arquivo);
}

/* =========================================================
   MATERIAL DE ESTUDO
========================================================= */
function toggleConcluido(idMaterial) {
    if (topicosConcluidos.includes(idMaterial)) {
        topicosConcluidos = topicosConcluidos.filter((id) => id !== idMaterial);
    } else {
        topicosConcluidos.push(idMaterial);
    }
    salvarStorage(CHAVES.estudados, topicosConcluidos);
    atualizarDashboard();
    renderizarMaterial();
}

function renderizarMaterial() {
    const filtroMateria = $('filtro-materia').value;
    const filtroStatus = $('filtro-status').value;
    const termo = normalizar($('busca-material').value.trim());
    const container = $('lista-materiais');

    const filtrados = materiaisEstudo.filter((item) => {
        const estudado = topicosConcluidos.includes(item.id);
        const bateMateria = filtroMateria === 'todas' || item.materia === filtroMateria;
        const bateStatus = filtroStatus === 'todos' ||
            (filtroStatus === 'estudados' && estudado) ||
            (filtroStatus === 'pendentes' && !estudado);
        const bateBusca = !termo ||
            normalizar(item.titulo).includes(termo) ||
            normalizar(item.conteudo).includes(termo) ||
            normalizar(item.bizu).includes(termo);
        return bateMateria && bateStatus && bateBusca;
    });

    $('contagem-materiais').innerText =
        `${filtrados.length} de ${materiaisEstudo.length} tópicos exibidos`;

    if (filtrados.length === 0) {
        container.innerHTML = `<div class="panel-box"><p>Nenhum tópico encontrado para esse filtro.</p></div>`;
        return;
    }

    container.innerHTML = filtrados.map((item) => {
        const jaEstudou = topicosConcluidos.includes(item.id);
        return `
            <article class="material-card ${jaEstudou ? 'concluido' : ''}">
                <div class="material-card-top">
                    <span class="material-tag">${escapar(item.materia)}</span>
                    <button class="btn-check-estudo ${jaEstudou ? 'marcado' : ''}"
                            onclick="toggleConcluido('${escapar(item.id)}')">
                        ${jaEstudou ? '✅ Estudado' : '⚪ Marcar como estudado'}
                    </button>
                </div>
                <h3>${escapar(item.titulo)}</h3>
                <p class="material-conteudo">${escapar(item.conteudo)}</p>
                <div class="bizu-box">${escapar(item.bizu)}</div>
            </article>
        `;
    }).join('');
}

/* =========================================================
   SIMULADO (padrão Cebraspe: Certo / Errado / Em branco)
========================================================= */
function iniciarSimulado() {
    const materia = $('simulado-materia').value;

    if (materia === '__erros__') {
        questoesFiltradas = bancoQuestoes.filter((q) => cadernoErros.includes(q.id));
    } else if (materia === 'todas') {
        questoesFiltradas = [...bancoQuestoes];
    } else {
        questoesFiltradas = bancoQuestoes.filter((q) => q.materia === materia);
    }

    questoesFiltradas = embaralhar(questoesFiltradas);
    indiceAtual = 0;
    segundos = 0;
    simuladoFinalizado = false;
    sessao = { acertos: 0, erros: 0, brancos: 0 };

    pararCronometro();
    $('cronometro').innerText = formatarTempo(0);

    exibirQuestao();

    if ($('simulado').classList.contains('ativa') && questoesFiltradas.length > 0) {
        iniciarCronometro();
    }
}

function exibirQuestao() {
    const area = $('area-questao');
    const barra = $('simulado-barra');
    questaoRespondida = false;

    if (questoesFiltradas.length === 0) {
        const modoErros = $('simulado-materia').value === '__erros__';
        area.innerHTML = modoErros
            ? `<p>🎯 Seu Caderno de Erros está vazio. Nada para revisar por aqui!</p>`
            : `<p>Nenhuma questão cadastrada neste filtro.</p>`;
        barra.style.width = '0%';
        return;
    }

    if (indiceAtual >= questoesFiltradas.length) {
        finalizarSimulado();
        return;
    }

    barra.style.width = `${Math.round((indiceAtual / questoesFiltradas.length) * 100)}%`;

    const q = questoesFiltradas[indiceAtual];
    area.innerHTML = `
        <div class="questao-meta">
            <span class="questao-badge">${escapar(q.materia)} • ${escapar(q.banca)}</span>
            <span class="questao-contador">Item ${indiceAtual + 1} de ${questoesFiltradas.length}</span>
        </div>
        <p class="enunciado-texto">${escapar(q.enunciado)}</p>
        <div class="opcoes-grid">
            <button class="btn-opcao opt-certo" id="btn-c" onclick="responder('C')">✔️ CERTO</button>
            <button class="btn-opcao opt-errado" id="btn-e" onclick="responder('E')">❌ ERRADO</button>
            <button class="btn-opcao opt-branco" id="btn-b" onclick="responder('B')">⚪ EM BRANCO</button>
        </div>
        <div id="feedback-box" class="feedback-panel"></div>
    `;
}

function finalizarSimulado() {
    simuladoFinalizado = true;
    pararCronometro();
    $('simulado-barra').style.width = '100%';

    const liquida = sessao.acertos - sessao.erros;
    const respondidas = sessao.acertos + sessao.erros;
    const precisao = respondidas > 0 ? Math.round((sessao.acertos / respondidas) * 100) : 0;

    $('area-questao').innerHTML = `
        <div class="resultado-final">
            <div class="resultado-emoji">🏆</div>
            <h2>Caderno de questões finalizado!</h2>
            <p>Resultado desta sessão (tempo: ${formatarTempo(segundos)}).</p>
            <div class="resultado-grid">
                <div class="resultado-item"><span>Certos</span><strong class="text-green">${sessao.acertos}</strong></div>
                <div class="resultado-item"><span>Errados</span><strong class="text-red">${sessao.erros}</strong></div>
                <div class="resultado-item"><span>Em branco</span><strong>${sessao.brancos}</strong></div>
                <div class="resultado-item"><span>Nota líquida</span><strong class="text-yellow">${liquida}</strong></div>
                <div class="resultado-item"><span>Precisão</span><strong>${precisao}%</strong></div>
            </div>
            <div class="resultado-acoes">
                <button class="btn-primary" onclick="iniciarSimulado()">🔄 Refazer embaralhado</button>
                ${cadernoErros.length > 0
                    ? `<button class="btn-outline" onclick="treinarErros()">📕 Treinar meus erros (${cadernoErros.length})</button>`
                    : ''}
                <button class="btn-outline" onclick="mudarAba('dashboard')">📊 Ver meu painel</button>
            </div>
        </div>
    `;
}

function responder(escolha) {
    if (questaoRespondida || simuladoFinalizado) return;
    const q = questoesFiltradas[indiceAtual];
    if (!q) return;
    questaoRespondida = true;

    ['c', 'e', 'b'].forEach((letra) => {
        const botao = $(`btn-${letra}`);
        if (!botao) return;
        botao.disabled = true;
        if (letra.toUpperCase() === escolha) botao.classList.add('escolhida');
        if (letra.toUpperCase() === q.gabarito) botao.classList.add('gabarito');
    });

    const feedback = $('feedback-box');
    feedback.style.display = 'block';
    const botaoProximo = `<button class="btn-primary" onclick="proximaQuestao()">Próximo item (Enter) ➡️</button>`;

    if (escolha === 'B') {
        sessao.brancos++;
        feedback.className = 'feedback-panel neutro';
        feedback.innerHTML = `
            <div class="feedback-titulo">⚪ Item deixado em branco (0 ponto) • Gabarito: ${q.gabarito === 'C' ? 'CERTO' : 'ERRADO'}</div>
            <p class="feedback-comentario">${escapar(q.comentario)}</p>
            ${botaoProximo}
        `;
        return;
    }

    const stats = estatisticas.porMateria[q.materia] || { acertos: 0, erros: 0 };
    estatisticas.total++;

    if (escolha === q.gabarito) {
        estatisticas.acertos++;
        stats.acertos++;
        sessao.acertos++;
        cadernoErros = cadernoErros.filter((idErro) => idErro !== q.id);

        feedback.className = 'feedback-panel correto';
        feedback.innerHTML = `
            <div class="feedback-titulo text-green">✅ Resposta correta! (+1 ponto líquido)</div>
            <p class="feedback-comentario">${escapar(q.comentario)}</p>
            ${botaoProximo}
        `;
    } else {
        estatisticas.erros++;
        stats.erros++;
        sessao.erros++;
        if (!cadernoErros.includes(q.id)) cadernoErros.push(q.id);

        feedback.className = 'feedback-panel incorreto';
        feedback.innerHTML = `
            <div class="feedback-titulo text-red">❌ Resposta incorreta! (−1 ponto líquido • enviada para revisão)</div>
            <p class="feedback-comentario">${escapar(q.comentario)}</p>
            ${botaoProximo}
        `;
    }

    estatisticas.porMateria[q.materia] = stats;
    salvarStorage(CHAVES.stats, estatisticas);
    salvarStorage(CHAVES.erros, cadernoErros);
    atualizarDashboard();
    renderizarCadernoErros();

    feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function proximaQuestao() {
    if (simuladoFinalizado) return;
    indiceAtual++;
    exibirQuestao();
}

function treinarErros() {
    $('simulado-materia').value = '__erros__';
    iniciarSimulado();
    mudarAba('simulado');
}

/* =========================================================
   CADERNO DE ERROS
========================================================= */
function renderizarCadernoErros() {
    const container = $('lista-erros');

    if (cadernoErros.length === 0) {
        container.innerHTML = `
            <div class="panel-box vazio-box">
                <div class="vazio-emoji">🎯</div>
                <h3>Caderno de Erros zerado!</h3>
                <p>Você não tem nenhuma questão pendente de revisão. Continue resolvendo simulados!</p>
            </div>
        `;
        return;
    }

    container.innerHTML = cadernoErros.map((idErro) => {
        const q = bancoQuestoes.find((item) => item.id === idErro);
        if (!q) return '';
        return `
            <div class="erro-card" id="erro-${q.id}">
                <div class="questao-meta">
                    <span class="questao-badge">${escapar(q.materia)} • ${escapar(q.banca)}</span>
                    <span class="questao-contador text-red">Pendente de revisão</span>
                </div>
                <p class="enunciado-texto">${escapar(q.enunciado)}</p>
                <div class="opcoes-grid">
                    <button class="btn-opcao opt-certo" onclick="responderErro(${q.id}, 'C')">✔️ CERTO</button>
                    <button class="btn-opcao opt-errado" onclick="responderErro(${q.id}, 'E')">❌ ERRADO</button>
                </div>
                <div id="feedback-erro-${q.id}" class="feedback-panel"></div>
            </div>
        `;
    }).join('');
}

function responderErro(idQuestao, escolha) {
    const q = bancoQuestoes.find((item) => item.id === idQuestao);
    const fb = $(`feedback-erro-${idQuestao}`);
    if (!q || !fb) return;
    fb.style.display = 'block';

    if (escolha === q.gabarito) {
        fb.className = 'feedback-panel correto';
        fb.innerHTML = `
            <div class="feedback-titulo text-green">✅ Corrigido! Item removido da lista de erros.</div>
            <p class="feedback-comentario" style="margin-bottom: 0;">${escapar(q.comentario)}</p>
        `;
        document.querySelectorAll(`#erro-${idQuestao} .btn-opcao`).forEach((b) => { b.disabled = true; });

        cadernoErros = cadernoErros.filter((id) => id !== idQuestao);
        salvarStorage(CHAVES.erros, cadernoErros);
        atualizarDashboard();
        // O card permanece na tela com o comentário; some na próxima renderização da aba.
    } else {
        fb.className = 'feedback-panel incorreto';
        fb.innerHTML = `
            <div class="feedback-titulo text-red">❌ Ainda incorreto! Releia a justificativa com atenção:</div>
            <p class="feedback-comentario" style="margin-bottom: 0;">${escapar(q.comentario)}</p>
        `;
    }
}

/* =========================================================
   CRONÔMETRO
========================================================= */
function iniciarCronometro() {
    if (intervaloTimer) return;
    intervaloTimer = setInterval(() => {
        segundos++;
        $('cronometro').innerText = formatarTempo(segundos);
    }, 1000);
}

function pararCronometro() {
    clearInterval(intervaloTimer);
    intervaloTimer = null;
}
