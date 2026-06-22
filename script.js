// ==========================================================================
// 1. ROLAGEM SUAVE (SMOOTH SCROLL)
// ==========================================================================
const menuLinks = document.querySelectorAll('nav a');

menuLinks.forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault(); // Impede o salto brusco padrão do HTML
        const targetId = this.getAttribute('href'); // Pega o ID (ex: #drones)
        const targetSection = document.querySelector(targetId);
        
        // Faz a rolagem suave até a seção
        targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

// ==========================================================================
// 2. EFEITO DE SURGIMENTO (FADE-IN) AO ROLAR A PÁGINA
// ==========================================================================
const sections = document.querySelectorAll('section');

// Cria um "observador" para saber quando a seção aparece na tela
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visivel'); // Adiciona a classe que faz aparecer
        }
    });
}, {
    threshold: 0.15 // Ativa quando 15% da seção está visível na tela
});

sections.forEach(section => {
    section.classList.add('oculta'); // Oculta todas as seções no início
    observer.observe(section); // Começa a observar
});

// ==========================================================================
// 3. SIMULADOR DE PAINEL IoT (INTERATIVIDADE)
// ==========================================================================
const iotSection = document.getElementById('iot');

if(iotSection) {
    // Cria o HTML do painel interativo
    const painelHTML = `
        <div class="painel-iot">
            <h3>📡 Painel IoT ao Vivo (Simulação)</h3>
            <p>Nível de Umidade do Solo: <strong id="umidade-valor">45%</strong></p>
            <p>Status da Irrigação: <strong id="irrigacao-status" style="color: #d35400;">Desligada</strong></p>
            <button id="btn-irrigar" class="btn-aero">Acionar Irrigação Inteligente</button>
        </div>
    `;
    
    // Insere o painel dentro da seção IoT
    iotSection.insertAdjacentHTML('beforeend', painelHTML);

    // Lógica de funcionamento do botão
    const btnIrrigar = document.getElementById('btn-irrigar');
    const umidadeValor = document.getElementById('umidade-valor');
    const irrigacaoStatus = document.getElementById('irrigacao-status');

    btnIrrigar.addEventListener('click', () => {
        // Muda o status visual assim que clica
        irrigacaoStatus.textContent = "Ligada";
        irrigacaoStatus.style.color = "#008f39";
        btnIrrigar.textContent = "Irrigando e monitorando...";
        btnIrrigar.disabled = true; // Desativa o botão para não clicarem duas vezes
        btnIrrigar.style.cursor = "not-allowed";

        let umidade = 45;
        
        // Cria um intervalo que roda a cada 400 milissegundos
        const intervalo = setInterval(() => {
            umidade += 5; // Aumenta a umidade de 5 em 5
            umidadeValor.textContent = umidade + "%";

            // Quando chegar na umidade ideal (80%), para a irrigação
            if(umidade >= 80) {
                clearInterval(intervalo);
                irrigacaoStatus.textContent = "Desligada (Solo Hidratado!)";
                irrigacaoStatus.style.color = "#0078D7";
                btnIrrigar.textContent = "Umidade Ideal Atingida";
                umidadeValor.style.color = "#008f39";
            }
        }, 400); 
    });
}