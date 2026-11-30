let estatisticas = JSON.parse(localStorage.getItem('prf_stats')) || {
    total: 0,
    acertos: 0,
    erros: 0
};

let questoesFiltradas = [];
let indiceAtual = 0;
let segundos = 0;
let intervaloTimer = null;
let questaoRespondida = false;

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    atualizarDashboard();
    renderizarMaterial();
    iniciarSimulado();
});

// Navegação entre abas
function mudarAba(abaId) {
    document.querySelectorAll('.aba').forEach(aba => aba.classList.remove('ativa'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

    document.getElementById(abaId).classList.add('ativa');
    event.target.classList.add('active');

    if (abaId === 'simulado') {
        iniciarCronometro();
    } else {
        pararCronometro();
    }
}

// Dashboard
function atualizarDashboard() {
    document.getElementById('stat-total').innerText = estatisticas.total;
    document.getElementById('stat-acertos').innerText = estatisticas.acertos;
    document.getElementById('stat-erros').innerText = estatisticas.erros;

    // Regra Cebraspe: 1 errada anula 1 certa
    const liquida = estatisticas.acertos - estatisticas.erros;
    document.getElementById('stat-liquida').innerText = liquida;
}

function zerarEstatisticas() {
    if (confirm("Deseja realmente zerar seu histórico de questões?")) {
        estatisticas = { total: 0, acertos: 0, erros: 0 };
        localStorage.setItem('prf_stats', JSON.stringify(estatisticas));
        atualizarDashboard();
    }
}

// Material de Estudo
function renderizarMaterial() {
    const filtro = document.getElementById('filtro-materia').value;
    const container = document.getElementById('lista-materiais');
    container.innerHTML = '';

    const filtrados = filtro === 'todas'
        ? materiaisEstudo
        : materiaisEstudo.filter(item => item.materia === filtro);

    filtrados.forEach(item => {
        container.innerHTML += `
            <div class="material-card">
                <span class="material-tag">${item.materia}</span>
                <h3>${item.titulo}</h3>
                <p>${item.conteudo}</p>
                <div class="bizu">${item.bizu}</div>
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

    // Embaralhar questões
    questoesFiltradas.sort(() => Math.random() - 0.5);
    indiceAtual = 0;
    segundos = 0;
    exibirQuestao();
}

function exibirQuestao() {
    const area = document.getElementById('area-questao');
    questaoRespondida = false;

    if (questoesFiltradas.length === 0) {
        area.innerHTML = `<p>Nenhuma questão cadastrada para esta matéria ainda.</p>`;
        return;
    }

    if (indiceAtual >= questoesFiltradas.length) {
        area.innerHTML = `
            <h3>🎉 Simulado Concluído!</h3>
            <p style="margin: 15px 0;">Você finalizou todas as questões disponíveis neste filtro. Confira sua pontuação líquida no Painel!</p>
            <button class="btn-proximo" onclick="iniciarSimulado()">Refazer Simulado</button>
        `;
        return;
    }

    const q = questoesFiltradas[indiceAtual];
    area.innerHTML = `
        <div class="questao-header">
            <span><strong>${q.materia}</strong> • ${q.banca}</span>
            <span>Questão ${indiceAtual + 1} de ${questoesFiltradas.length}</span>
        </div>
        <p class="enunciado">${q.enunciado}</p>
        <div class="botoes-resposta">
            <button class="btn-resp btn-certo" onclick="responder('C')">✔️ CERTO</button>
            <button class="btn-resp btn-errado" onclick="responder('E')">❌ ERRADO</button>
            <button class="btn-resp btn-branco" onclick="responder('B')">⚪ DEIXAR EM BRANCO</button>
        </div>
        <div id="feedback-box" class="feedback"></div>
    `;
}

function responder(escolha) {
    if (questaoRespondida) return;
    questaoRespondida = true;

    const q = questoesFiltradas[indiceAtual];
    const feedback = document.getElementById('feedback-box');
    feedback.style.display = 'block';

    if (escolha === 'B') {
        feedback.className = 'feedback neutro';
        feedback.innerHTML = `
            <strong>⚪ Questão deixada em branco (0 pontos)</strong>
            <p style="margin-top:8px;">${q.comentario}</p>
            <button class="btn-proximo" onclick="proximaQuestao()">Próxima Questão ➡️</button>
        `;
        return;
    }

    estatisticas.total++;
    if (escolha === q.gabarito) {
        estatisticas.acertos++;
        feedback.className = 'feedback correto';
        feedback.innerHTML = `
            <strong>✅ Resposta Correta! (+1 ponto líquido)</strong>
            <p style="margin-top:8px;">${q.comentario}</p>
            <button class="btn-proximo" onclick="proximaQuestao()">Próxima Questão ➡️</button>
        `;
    } else {
        estatisticas.erros++;
        feedback.className = 'feedback incorreto';
        feedback.innerHTML = `
            <strong>❌ Resposta Incorreta! (-1 ponto líquido)</strong>
            <p style="margin-top:8px;">${q.comentario}</p>
            <button class="btn-proximo" onclick="proximaQuestao()">Próxima Questão ➡️</button>
        `;
    }

    localStorage.setItem('prf_stats', JSON.stringify(estatisticas));
    atualizarDashboard();
}

function proximaQuestao() {
    indiceAtual++;
    exibirQuestao();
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