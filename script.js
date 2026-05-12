const sendBtn = document.getElementById('sendBtn');
const chatFlow = document.getElementById('chat-flow');

// Função para adicionar as bolhas no chat
function addMessage(text, type) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `msg ${type}`;
    // Usamos innerHTML para que as quebras de linha (<br>) funcionem
    msgDiv.innerHTML = text.replace(/\n/g, '<br>');
    chatFlow.appendChild(msgDiv);
    chatFlow.scrollTop = chatFlow.scrollHeight;
}

sendBtn.addEventListener('click', function() {
    // Coleta de dados
    const emocao = document.getElementById("emocao").value;
    const tempoTela = Number(document.getElementById("tempoTela").value);
    const sono = document.getElementById("sono").value;

    // Validação simples
    if (!emocao || tempoTela < 0 || !sono) {
        alert("Por favor, preencha todos os campos para a BioMind IA analisar!");
        return;
    }

    // Mensagem do usuário
    addMessage(`RELATÓRIO DO USUÁRIO: Me sinto ${emocao}, registrei ${tempoTela}h de tela e meu sono foi ${sono}.`, "user");

    let respostaIA = "";
    let statusCor = "#64748b";
    let fVal = 50; 
    let eVal = 50;

    // --- LÓGICA DE DECISÃO COM TEXTOS ULTRA GRANDES ---

    if ((emocao === "ansioso" || emocao === "estressado") && tempoTela >= 5) {
        respostaIA = `🚨 RELATÓRIO DE EMERGÊNCIA: SOBRECARGA DO SISTEMA NERVOSO CENTRAL 🚨

DIAGNÓSTICO TÉCNICO: A BioMind IA detectou que seu organismo entrou em estado de 'Luta ou Fuga'. O uso prolongado de telas gerou uma superestimulação da amígdala cerebral, elevando o cortisol a níveis críticos. Suas funções cognitivas superiores estão sendo drenadas por notificações e luz azul, resultando nessa sensação de ansiedade paralisante.

PLANO DE INTERVENÇÃO IMEDIATA:
1. DESCONEXÃO ABSOLUTA: Desligue o roteador ou coloque o celular em outro cômodo por 40 minutos. O sinal de Wi-Fi e a luz LED são gatilhos de alerta para o seu cérebro atual.
2. RESPIRAÇÃO DIAFRAGMÁTICA: Inspire por 4 segundos, segure por 7 e solte por 8. Isso envia uma mensagem química ao seu coração para diminuir a frequência cardíaca.
3. HIDRATAÇÃO E ATERRAMENTO: Beba água gelada e caminhe descalço se possível. O contato físico com o chão ajuda a reduzir a carga estática emocional.

FRASE MOTIVACIONAL DO DIA: "Um guerreiro inteligente sabe que a maior vitória não é continuar lutando quando está exausto, mas sim ter a coragem de parar para afiar sua espada. O mundo não vai acabar se você pausar por uma hora, mas sua saúde pode se esgotar se você não o fizer. Você é humano, não um processador!"`;
        statusCor = "#ef4444"; fVal = 15; eVal = 20;
    } 
    else if (emocao === "triste") {
        respostaIA = `😢 PROTOCOLO DE REPARAÇÃO: GESTÃO DE ENERGIA VITAL 😢

DIAGNÓSTICO TÉCNICO: Identificamos uma queda severa na sua taxa de processamento de serotonina. A tristeza, combinada com o ambiente digital, cria um efeito de 'Eco Emocional', onde você busca conforto no celular, mas recebe apenas mais isolamento. Seu cérebro está pedindo um 'reboot' emocional que as redes sociais jamais conseguirão entregar.

PLANO DE INTERVENÇÃO IMEDIATA:
1. BUSCA DE LUZ: Saia de ambientes fechados. A exposição direta à luz natural é fundamental para que seu corpo volte a produzir os hormônios da felicidade.
2. CONEXÃO HUMANA ANALÓGICA: Fale com uma pessoa real. A troca de olhares e a percepção de voz ativam neurônios-espelho que combatem a sensação de desamparo.
3. MOVIMENTO REGENERATIVO: Faça um alongamento leve. O corpo rígido mantém a mente triste. Libere a fáscia muscular para liberar a mente.

FRASE MOTIVACIONAL DO DIA: "As tempestades não vêm para destruir sua vida, elas vêm para limpar seu caminho. Não se culpe por não estar 100% hoje; até o sol precisa da noite para descansar. Amanhã é uma nova página, e você detém a caneta. Sua história é linda, mesmo nos capítulos mais lentos."`;
        statusCor = "#3b82f6"; fVal = 40; eVal = 30;
    } 
    else if (emocao === "feliz" && sono === "bom") {
        respostaIA = `🚀 ESTADO DE ALTA PERFORMANCE: MODO 'FLOW' ATIVADO 🚀

DIAGNÓSTICO TÉCNICO: Sincronia biológica absoluta! Seu ciclo circadiano está perfeitamente alinhado com suas metas. Seus níveis de neurotransmissores (Dopamina e Noradrenalina) estão no 'Sweet Spot', permitindo um foco inquebrável e uma criatividade explosiva. Este é o momento onde o aprendizado de 1 hora vale por 5.

PLANO DE INTERVENÇÃO IMEDIATA:
1. TRABALHO PROFUNDO (DEEP WORK): Identifique o assunto mais difícil do seu dia e ataque-o agora. Não desperdice esse pico de energia com tarefas simples ou redes sociais.
2. APRENDIZADO ATIVO: Tente explicar o que você estudou para alguém ou para o espelho. Isso cria sulcos neurais permanentes.
3. NUTRIÇÃO DO MOMENTUM: Mantenha-se hidratado e evite refeições pesadas agora para não desviar o sangue do cérebro para o estômago.

FRASE MOTIVACIONAL DO DIA: "O sucesso não acontece por acaso, ele acontece por preparação. Você construiu as condições para brilhar hoje! Voe alto, mergulhe fundo nos livros e mostre ao mundo do que um estudante equilibrado é capaz. Você está no topo da sua montanha!"`;
        statusCor = "#10b981"; fVal = 100; eVal = 100;
    } 
    else {
        respostaIA = `📱 MONITORAMENTO DE ESTABILIDADE: MANUTENÇÃO PREVENTIVA 📱

DIAGNÓSTICO TÉCNICO: Seu sistema está operando em parâmetros normais, porém o equilíbrio é uma corda bamba. O tempo de tela moderado é aceitável, mas lembre-se que o excesso de micro-informações pode gerar uma fadiga silenciosa. A IA sugere uma 'limpeza de cache' mental para evitar que você caia no estresse no fim do dia.

PLANO DE INTERVENÇÃO IMEDIATA:
1. REGRA DO 20-20-20: A cada 20 minutos de foco, olhe para algo a 6 metros de distância por 20 segundos para descansar os músculos oculares.
2. MEDITAÇÃO EXPRESSA: Feche os olhos por 2 minutos. Sinta apenas sua respiração. Isso reseta sua atenção.
3. ORGANIZAÇÃO DO AMBIENTE: Uma mesa limpa é o reflexo de uma mente organizada. Remova distrações visuais.

FRASE MOTIVACIONAL DO DIA: "A disciplina é a ponte entre seus objetivos e suas conquistas. Você está no caminho certo, não pare, não se acomode. O seu 'eu' do futuro vai te agradecer por esse esforço hoje!"`;
        statusCor = "#818cf8"; fVal = 70; eVal = 70;
    }

    // Delay para simular processamento
    setTimeout(() => {
        addMessage(respostaIA, "bot");
        
        // Atualiza Badge lá em cima
        const badge = document.getElementById('sentimentBadge');
        if (badge) {
            badge.textContent = "ANÁLISE: " + emocao.toUpperCase();
            badge.style.background = statusCor;
            badge.style.color = "white";
        }

        // Atualiza as barras laterais
        document.getElementById('focusBar').style.width = fVal + "%";
        document.getElementById('energyBar').style.width = eVal + "%";
    }, 600);
});