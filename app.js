let estatisticas = JSON.parse(localStorage.getItem('prf_stats_v3')) || {
    total: 0,
    acertos: 0,
    erros: 0
};

let cadernoErros = JSON.parse(localStorage.getItem('prf_erros_v3')) || [];
let topicosConcluidos = JSON.parse(localStorage.getItem('prf_estudados_v3')) || [];

let questoesFiltradas = [];
let indiceAtual = 0;
let segundos = 0;
let intervaloTimer = null;
let questaoRespondida = false;

document.addEventListener('DOMContentLoaded', () => {
    atualizarDashboard();
    renderizarMaterial();
    iniciarSimulado();
    renderizarCadernoErros();
});

// Atalhos de teclado no simulado (C, E, B, Enter)
document.addEventListener('keydown', (e) => {
    const abaSimuladoAtiva = document.getElementById('simulado').classList.contains('ativa');
    if (!abaSimuladoAtiva) return;

    const tecla = e.key.toUpperCase();
    if (!questaoRespondida) {
        if (tecla === 'C') responder('C');
        if (tecla === 'E') responder('E');
        if (tecla === 'B') responder('B');
    } else if (e.key === 'Enter') {
        proximaQuestao();
    }
});

// Navegação entre abas
function mudarAba(abaId, botaoClicado) {
    document.querySelectorAll('.aba').forEach(aba => aba.classList.remove('ativa'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

    document.getElementById(abaId).classList.add('ativa');
    if (botaoClicado) botaoClicado.classList.add('active');

    if (abaId === 'simulado') {
        iniciarCronometro();
    } else {
        pararCronometro();
    }

    if (abaId === 'erros') {
        renderizarCadernoErros();
    }
}

function irParaAba(abaId) {
    const botoes = document.querySelectorAll('.nav-btn');
    const mapa = { dashboard: 0, estudo: 1, simulado: 2, erros: 3 };
    mudarAba(abaId, botoes[mapa[abaId]]);
}

// Dashboard e Progresso
function atualizarDashboard() {
    document.getElementById('stat-total').innerText = estatisticas.total;
    document.getElementById('stat-acertos').innerText = estatisticas.acertos;
    document.getElementById('stat-erros').innerText = estatisticas.erros;

    const taxa = estatisticas.total > 0
        ? Math.round((estatisticas.acertos / estatisticas.total) * 100)
        : 0;
    document.getElementById('stat-taxa-acerto').innerText = `${taxa}% de precisão`;

    const liquida = estatisticas.acertos - estatisticas.erros;
    document.getElementById('stat-liquida').innerText = liquida;
    document.getElementById('badge-erros').innerText = cadernoErros.length;

    // Progresso do edital
    const totalTopicos = materiaisEstudo.length;
    const concluidosCount = topicosConcluidos.length;
    const pctEdital = totalTopicos > 0 ? Math.round((concluidosCount / totalTopicos) * 100) : 0;

    document.getElementById('progresso-texto').innerText = `${concluidosCount}/${totalTopicos} tópicos (${pctEdital}%)`;
    document.getElementById('progresso-barra').style.width = `${pctEdital}%`;
}

function zerarEstatisticas() {
    if (confirm("Deseja realmente zerar seu histórico de questões, progresso de leitura e caderno de erros?")) {
        estatisticas = { total: 0, acertos: 0, erros: 0 };
        cadernoErros = [];
        topicosConcluidos = [];
        localStorage.setItem('prf_stats_v3', JSON.stringify(estatisticas));
        localStorage.setItem('prf_erros_v3', JSON.stringify(cadernoErros));
        localStorage.setItem('prf_estudados_v3', JSON.stringify(topicosConcluidos));
        atualizarDashboard();
        renderizarMaterial();
        renderizarCadernoErros();
    }
}

// Material de Estudo
function toggleConcluido(idMaterial) {
    if (topicosConcluidos.includes(idMaterial)) {
        topicosConcluidos = topicosConcluidos.filter(id => id !== idMaterial);
    } else {
        topicosConcluidos.push(idMaterial);
    }
    localStorage.setItem('prf_estudados_v3', JSON.stringify(topicosConcluidos));
    atualizarDashboard();
    renderizarMaterial();
}

function renderizarMaterial() {
    const filtro = document.getElementById('filtro-materia').value;
    const termoBusca = document.getElementById('busca-material').value.toLowerCase();
    const container = document.getElementById('lista-materiais');
    container.innerHTML = '';

    const filtrados = materiaisEstudo.filter(item => {
        const bateMateria = filtro === 'todas' || item.materia === filtro;
        const bateBusca = item.titulo.toLowerCase().includes(termoBusca) ||
                          item.conteudo.toLowerCase().includes(termoBusca) ||
                          item.bizu.toLowerCase().includes(termoBusca);
        return bateMateria && bateBusca;
    });

    if (filtrados.length === 0) {
        container.innerHTML = `<div class="panel-box"><p>Nenhum tópico encontrado para esse filtro.</p></div>`;
        return;
    }

    filtrados.forEach(item => {
        const jaEstudou = topicosConcluidos.includes(item.id);
        container.innerHTML += `
            <div class="material-card ${jaEstudou ? 'concluido' : ''}">
                <div class="material-card-top">
                    <span class="material-tag">${item.materia}</span>
                    <button class="btn-check-estudo ${jaEstudou ? 'marcado' : ''}" onclick="toggleConcluido('${item.id}')">
                        ${jaEstudou ? '✅ Estudado' : '⚪ Marcar como estudado'}
                    </button>
                </div>
                <h3>${item.titulo}</h3>
                <p class="material-conteudo">${item.conteudo}</p>
                <div class="bizu-box">${item.bizu}</div>
            </div>
        `;
    });
}

// Simulado Cebraspe
function iniciarSimulado() {
    const materiaSelecionada = document.getElementById('simulado-materia').value;
    questoesFiltradas = materiaSelecionada === 'todas'
        ? [...bancoQuestoes]
        : bancoQuestoes.filter(q => q.materia === materiaSelecionada);

    questoesFiltradas.sort(() => Math.random() - 0.5);
    indiceAtual = 0;
    segundos = 0;
    exibirQuestao();
}

function exibirQuestao() {
    const area = document.getElementById('area-questao');
    const barra = document.getElementById('simulado-barra');
    questaoRespondida = false;

    if (questoesFiltradas.length === 0) {
        area.innerHTML = `<p>Nenhuma questão cadastrada neste filtro.</p>`;
        barra.style.width = '0%';
        return;
    }

    const progressoSimulado = Math.round((indiceAtual / questoesFiltradas.length) * 100);
    barra.style.width = `${progressoSimulado}%`;

    if (indiceAtual >= questoesFiltradas.length) {
        barra.style.width = '100%';
        area.innerHTML = `
            <div style="text-align: center; padding: 20px 0;">
                <div style="font-size: 3rem; margin-bottom: 10px;">🏆</div>
                <h2 style="margin-bottom: 10px;">Caderno de Questões Finalizado!</h2>
                <p style="color: var(--text-secondary); max-width: 500px; margin: 0 auto 24px;">
                    Você concluiu todos os itens deste simulado. Veja sua nota líquida atualizada no Painel Geral ou revise os itens que errou.
                </p>
                <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
                    <button class="btn-primary" onclick="iniciarSimulado()">🔄 Refazer Embaralhado</button>
                    <button class="btn-outline" onclick="irParaAba('dashboard')">📊 Ver Meu Painel</button>
                </div>
            </div>
        `;
        return;
    }

    const q = questoesFiltradas[indiceAtual];
    area.innerHTML = `
        <div class="questao-meta">
            <span class="questao-badge">${q.materia} • ${q.banca}</span>
            <span class="questao-contador">Item ${indiceAtual + 1} de ${questoesFiltradas.length}</span>
        </div>
        <p class="enunciado-texto">${q.enunciado}</p>
        <div class="opcoes-grid">
            <button class="btn-opcao opt-certo" id="btn-c" onclick="responder('C')">✔️ CERTO</button>
            <button class="btn-opcao opt-errado" id="btn-e" onclick="responder('E')">❌ ERRADO</button>
            <button class="btn-opcao opt-branco" id="btn-b" onclick="responder('B')">⚪ EM BRANCO</button>
        </div>
        <div id="feedback-box" class="feedback-panel"></div>
    `;
}

function responder(escolha) {
    if (questaoRespondida) return;
    questaoRespondida = true;

    document.getElementById('btn-c').disabled = true;
    document.getElementById('btn-e').disabled = true;
    document.getElementById('btn-b').disabled = true;

    const q = questoesFiltradas[indiceAtual];
    const feedback = document.getElementById('feedback-box');
    feedback.style.display = 'block';

    if (escolha === 'B') {
        feedback.className = 'feedback-panel neutro';
        feedback.innerHTML = `
            <div class="feedback-titulo">⚪ Item deixado em branco (0 pontos)</div>
            <p class="feedback-comentario">${q.comentario}</p>
            <button class="btn-primary" onclick="proximaQuestao()">Próximo Item (Enter) ➡️</button>
        `;
        return;
    }

    estatisticas.total++;
    if (escolha === q.gabarito) {
        estatisticas.acertos++;
        cadernoErros = cadernoErros.filter(idErro => idErro !== q.id);

        feedback.className = 'feedback-panel correto';
        feedback.innerHTML = `
            <div class="feedback-titulo text-green">✅ Resposta Correta! (+1 ponto líquido)</div>
            <p class="feedback-comentario">${q.comentario}</p>
            <button class="btn-primary" onclick="proximaQuestao()">Próximo Item (Enter) ➡️</button>
        `;
    } else {
        estatisticas.erros++;
        if (!cadernoErros.includes(q.id)) {
            cadernoErros.push(q.id);
        }

        feedback.className = 'feedback-panel incorreto';
        feedback.innerHTML = `
            <div class="feedback-titulo text-red">❌ Resposta Incorreta! (-1 ponto líquido • Enviada para Revisão)</div>
            <p class="feedback-comentario">${q.comentario}</p>
            <button class="btn-primary" onclick="proximaQuestao()">Próximo Item (Enter) ➡️</button>
        `;
    }

    localStorage.setItem('prf_stats_v3', JSON.stringify(estatisticas));
    localStorage.setItem('prf_erros_v3', JSON.stringify(cadernoErros));
    atualizarDashboard();
}

function proximaQuestao() {
    indiceAtual++;
    exibirQuestao();
}

// Caderno de Erros
function renderizarCadernoErros() {
    const container = document.getElementById('lista-erros');
    container.innerHTML = '';

    if (cadernoErros.length === 0) {
        container.innerHTML = `
            <div class="panel-box" style="text-align: center; padding: 36px;">
                <div style="font-size: 2.5rem; margin-bottom: 10px;">🎯</div>
                <h3>Caderno de Erros Zerado!</h3>
                <p style="margin-top: 6px;">Você não possui nenhuma questão pendente de revisão. Continue resolvendo os simulados!</p>
            </div>
        `;
        return;
    }

    cadernoErros.forEach(idErro => {
        const q = bancoQuestoes.find(item => item.id === idErro);
        if (!q) return;

        container.innerHTML += `
            <div class="erro-card">
                <div class="questao-meta">
                    <span class="questao-badge">${q.materia} • ${q.banca}</span>
                    <span class="questao-contador text-red">Pendente de Revisão</span>
                </div>
                <p class="enunciado-texto">${q.enunciado}</p>
                <div class="opcoes-grid">
                    <button class="btn-opcao opt-certo" onclick="responderErro(${q.id}, 'C')">✔️ CERTO</button>
                    <button class="btn-opcao opt-errado" onclick="responderErro(${q.id}, 'E')">❌ ERRADO</button>
                </div>
                <div id="feedback-erro-${q.id}" class="feedback-panel"></div>
            </div>
        `;
    });
}

function responderErro(idQuestao, escolha) {
    const q = bancoQuestoes.find(item => item.id === idQuestao);
    const fb = document.getElementById(`feedback-erro-${idQuestao}`);
    fb.style.display = 'block';

    if (escolha === q.gabarito) {
        fb.className = 'feedback-panel correto';
        fb.innerHTML = `
            <div class="feedback-titulo text-green">✅ Corrigido com sucesso! Item removido da lista de erros.</div>
            <p class="feedback-comentario" style="margin-bottom: 0;">${q.comentario}</p>
        `;
        cadernoErros = cadernoErros.filter(id => id !== idQuestao);
        localStorage.setItem('prf_erros_v3', JSON.stringify(cadernoErros));
        atualizarDashboard();
    } else {
        fb.className = 'feedback-panel incorreto';
        fb.innerHTML = `
            <div class="feedback-titulo text-red">❌ Ainda incorreto! Releia a justificativa abaixo com atenção:</div>
            <p class="feedback-comentario" style="margin-bottom: 0;">${q.comentario}</p>
        `;
    }
}

// Cronômetro
function iniciarCronometro() {
    if (intervaloTimer) return;
    intervaloTimer = setInterval(() => {
        segundos++;
        const min = String(Math.floor(segundos / 60)).padStart(2, '0');
        const seg = String(segundos % 60).padStart(2, '0');
        document.getElementById('cronometro').innerText = `${min}:${seg}`;
    }, 1000);
}

function pararCronometro() {
    clearInterval(intervaloTimer);
    intervaloTimer = null;
}
