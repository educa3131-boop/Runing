const form = document.querySelector('#open-form');
const urlInput = document.querySelector('#target-url');
const status = document.querySelector('#status');
const clearButton = document.querySelector('#clear-button');
const startAutomaticButton = document.querySelector('#start-automatic');
const stopAutomaticButton = document.querySelector('#stop-automatic');
const automaticStatus = document.querySelector('#automatic-status');

const INTERVAL_MS = 60_000;
const MAX_VISITS = 20;
const WINDOW_NAME = 'runing-authorized-test';
let automaticTimer = null;
let automaticVisits = 0;
let automaticUrl = null;

function getValidUrl() {
  let url;
  try {
    url = new URL(urlInput.value.trim());
  } catch {
    status.textContent = 'Insira um endereço válido.';
    return null;
  }

  if (!['http:', 'https:'].includes(url.protocol)) {
    status.textContent = 'Por segurança, só são aceitos endereços HTTP ou HTTPS.';
    return null;
  }
  return url;
}

function openInTestWindow(url) {
  // Reutiliza o mesmo contexto nomeado para evitar criar uma nova aba em cada ciclo.
  const testWindow = window.open(url, WINDOW_NAME);
  if (!testWindow) return false;

  // Evita que a página de destino controle a página que iniciou o teste.
  try { testWindow.opener = null; } catch { /* Pode ser restringido pelo navegador. */ }
  return true;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const url = getValidUrl();
  if (!url) return;

  window.open(url.href, '_blank', 'noopener,noreferrer');
  status.textContent = `Pedido de abertura enviado para ${url.origin}. Se não abriu, verifique se o navegador bloqueou pop-ups.`;
});

clearButton.addEventListener('click', () => {
  form.reset();
  status.textContent = 'Nenhum link aberto.';
  urlInput.focus();
});

function stopAutomatic(message = 'Teste parado pelo utilizador.') {
  if (automaticTimer !== null) {
    window.clearInterval(automaticTimer);
    automaticTimer = null;
  }
  startAutomaticButton.disabled = false;
  stopAutomaticButton.disabled = true;
  automaticStatus.textContent = `${message} Visitas: ${automaticVisits} de ${MAX_VISITS}.`;
}

startAutomaticButton.addEventListener('click', () => {
  if (automaticTimer !== null) return;
  const url = getValidUrl();
  if (!url) return;

  // A primeira abertura acontece diretamente no clique para satisfazer o bloqueador de pop-ups.
  if (!openInTestWindow(url.href)) {
    automaticStatus.textContent = 'O navegador bloqueou a aba de teste. Permita pop-ups para iniciar.';
    return;
  }

  automaticUrl = url.href;
  automaticVisits = 1;
  startAutomaticButton.disabled = true;
  stopAutomaticButton.disabled = false;
  automaticStatus.textContent = `Teste ativo. Visitas: 1 de ${MAX_VISITS}; próxima visita em 60 segundos.`;

  automaticTimer = window.setInterval(() => {
    if (!openInTestWindow(automaticUrl)) {
      stopAutomatic('A aba de teste não pôde ser reutilizada; execução interrompida.');
      return;
    }

    automaticVisits += 1;
    if (automaticVisits >= MAX_VISITS) {
      stopAutomatic('Limite de segurança atingido.');
      return;
    }
    automaticStatus.textContent = `Teste ativo. Visitas: ${automaticVisits} de ${MAX_VISITS}; próxima visita em 60 segundos.`;
  }, INTERVAL_MS);
});

stopAutomaticButton.addEventListener('click', () => stopAutomatic());
window.addEventListener('pagehide', () => stopAutomatic('Página encerrada.'));
