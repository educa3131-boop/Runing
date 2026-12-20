const form = document.querySelector('#open-form');
const urlInput = document.querySelector('#target-url');
const status = document.querySelector('#status');
const clearButton = document.querySelector('#clear-button');
const startSimulationButton = document.querySelector('#start-simulation');
const stopSimulationButton = document.querySelector('#stop-simulation');
const simulationStatus = document.querySelector('#simulation-status');

let simulationTimer = null;
let simulationCycles = 0;

form.addEventListener('submit', (event) => {
  event.preventDefault();

  let url;
  try {
    url = new URL(urlInput.value.trim());
  } catch {
    status.textContent = 'Insira um endereço válido.';
    return;
  }

  if (!['http:', 'https:'].includes(url.protocol)) {
    status.textContent = 'Por segurança, só são aceitos endereços HTTP ou HTTPS.';
    return;
  }

  // Executado diretamente em resposta ao clique para respeitar os bloqueadores de pop-up.
  // Com noopener/noreferrer, window.open pode retornar null mesmo quando abriu a aba.
  window.open(url.href, '_blank', 'noopener,noreferrer');
  status.textContent = `Pedido de abertura enviado para ${url.origin}. Se não abriu, verifique se o navegador bloqueou pop-ups.`;
});

clearButton.addEventListener('click', () => {
  form.reset();
  status.textContent = 'Nenhum link aberto.';
  urlInput.focus();
});

function stopSimulation() {
  if (simulationTimer !== null) {
    window.clearInterval(simulationTimer);
    simulationTimer = null;
  }
  startSimulationButton.disabled = false;
  stopSimulationButton.disabled = true;
  simulationStatus.textContent = `Simulação parada. Ciclos: ${simulationCycles}`;
}

startSimulationButton.addEventListener('click', () => {
  if (simulationTimer !== null) return;

  simulationCycles = 0;
  startSimulationButton.disabled = true;
  stopSimulationButton.disabled = false;
  simulationStatus.textContent = 'Simulação ativa. Ciclos: 0';

  simulationTimer = window.setInterval(() => {
    simulationCycles += 1;
    simulationStatus.textContent = `Simulação ativa. Ciclos: ${simulationCycles}`;
  }, 20_000);
});

stopSimulationButton.addEventListener('click', stopSimulation);
window.addEventListener('pagehide', stopSimulation);
