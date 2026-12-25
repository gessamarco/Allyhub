const SERVICES = [
  { id: 'muse',       name: 'Muse',       url: 'https://muse.ai' },
  { id: 'chatgpt',    name: 'ChatGPT',    url: 'https://chatgpt.com' },
  { id: 'gemini',     name: 'Gemini',     url: 'https://gemini.google.com' },
  { id: 'claude',     name: 'Claude',     url: 'https://claude.ai' },
  { id: 'grok',       name: 'Grok',       url: 'https://grok.com' },
  { id: 'copilot',    name: 'Copilot',    url: 'https://copilot.microsoft.com' },
  { id: 'perplexity', name: 'Perplexity', url: 'https://www.perplexity.ai' },
  { id: 'deepseek',   name: 'DeepSeek',   url: 'https://chat.deepseek.com' },
  { id: 'mistral',    name: 'Mistral',    url: 'https://chat.mistral.ai' },
  { id: 'metaai',     name: 'Meta AI',    url: 'https://www.meta.ai' }
];

const panelsEl = document.getElementById('panels');
const servicesEl = document.getElementById('services');
const promptsEl = document.getElementById('prompts');
const toastEl = document.getElementById('toast');
const logEl = document.getElementById('log');
const queueEl = document.getElementById('queue');

let layout = 2;
let activePanel = 0;
let panels = [];
let counters = {};
let queue = [];
let running = false;
let stopFlag = false;

function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), 1800);
}
function log(msg) {
  const t = new Date().toLocaleTimeString('it-IT');
  logEl.textContent = '[' + t + '] ' + msg + '\n' + logEl.textContent;
}

function renderServices() {
  servicesEl.innerHTML = '';
  SERVICES.forEach(s => {
    const d = document.createElement('div');
    d.className = 'svc';
    d.innerHTML = '<span class="dot"></span><b></b><button>Apri</button><button>+ Account</button>';
    d.querySelector('b').textContent = s.name;
    const [openBtn, accBtn] = d.querySelectorAll('button');
    openBtn.onclick = () => openInPanel(s, null);
    accBtn.onclick = () => openInPanel(s, 'new');
    servicesEl.appendChild(d);
  });
}

function openInPanel(service, accountMode) {
  counters[service.id] = counters[service.id] || 0;
  let n;
  if (accountMode === 'new') { counters[service.id] += 1; n = counters[service.id]; }
  else {
    const existing = panels.find(p => p && p.service.id === service.id);
    n = existing ? existing.account : (counters[service.id] = Math.max(counters[service.id], 1));
  }
  panels[activePanel] = { service, account: n };
  renderPanels();
  log(service.name + ' account ' + n + ' aperto nel pannello ' + (activePanel + 1));
}

function panelWebview(i) {
  const el = panelsEl.children[i];
  return el ? el.querySelector('webview') : null;
}

function renderPanels() {
  panelsEl.className = 'l' + layout;
  panelsEl.innerHTML = '';
  for (let i = 0; i < layout; i++) {
    const slot = document.createElement('div');
    slot.className = 'panel' + (i === activePanel ? ' active' : '');
    const p = panels[i];
    const head = document.createElement('div');
    head.className = 'phead';
    if (p) {
      head.innerHTML = '<b></b><button data-a="reload">Ricarica</button><button data-a="close">Chiudi</button>';
      head.querySelector('b').textContent = p.service.name + ' · account ' + p.account;
      head.querySelector('[data-a="reload"]').onclick = e => { e.stopPropagation(); const w = panelWebview(i); if (w) w.reload(); };
      head.querySelector('[data-a="close"]').onclick = e => { e.stopPropagation(); panels[i] = null; renderPanels(); };
    } else {
      head.innerHTML = '<b>Pannello vuoto</b>';
    }
    slot.appendChild(head);
    if (p) {
      const wv = document.createElement('webview');
      wv.src = p.service.url;
      wv.setAttribute('partition', 'persist:' + p.service.id + '-' + p.account);
      wv.setAttribute('allowpopups', '');
      slot.appendChild(wv);
    } else {
      const em = document.createElement('div');
      em.className = 'empty';
      em.textContent = 'Tocca questo pannello per selezionarlo, poi scegli un servizio a sinistra.';
      slot.appendChild(em);
    }
    slot.addEventListener('mousedown', () => { activePanel = i; renderPanels(); });
    panelsEl.appendChild(slot);
  }
}

document.querySelectorAll('[data-layout]').forEach(b => {
  b.onclick = () => {
    layout = parseInt(b.dataset.layout, 10);
    if (activePanel >= layout) activePanel = 0;
    document.querySelectorAll('[data-layout]').forEach(x => x.classList.toggle('on', x === b));
    renderPanels();
  };
});
document.querySelectorAll('.tchip').forEach(b => {
  b.onclick = () => {
    document.body.dataset.theme = b.dataset.t;
    document.querySelectorAll('.tchip').forEach(x => x.classList.toggle('on', x === b));
  };
});

// --- Centro di comando: inserimento testo nei pannelli ---
async function insertIntoPanel(i, text) {
  const w = panelWebview(i);
  if (!w) return false;
  try { w.focus(); await w.insertText(text); return true; }
  catch (e) { return false; }
}

document.getElementById('bsend').onclick = async () => {
  const text = document.getElementById('bcast').value.trim();
  if (!text) { toast('Scrivi prima il messaggio'); return; }
  let n = 0;
  for (let i = 0; i < layout; i++) { if (panels[i] && await insertIntoPanel(i, text)) n++; }
  log('Messaggio inserito in ' + n + ' pannelli (invio manuale con Invio)');
  toast('Inserito in ' + n + ' pannelli');
};

// --- Coda lavori ---
function renderQueue() {
  queueEl.innerHTML = '';
  queue.forEach(t => {
    const d = document.createElement('div');
    d.className = 'tk';
    d.innerHTML = '<b></b><span class="st"></span>';
    d.querySelector('b').textContent = t.name;
    d.querySelector('.st').textContent = t.status;
    queueEl.appendChild(d);
  });
}

document.getElementById('tadd').onclick = () => {
  const name = document.getElementById('tname').value.trim() || 'Lavoro senza nome';
  const steps = document.getElementById('tsteps').value.split('\n').map(s => s.trim()).filter(Boolean);
  if (!steps.length) { toast('Scrivi almeno un passo'); return; }
  queue.push({ name, steps, status: 'in coda' });
  document.getElementById('tname').value = '';
  document.getElementById('tsteps').value = '';
  renderQueue();
  log('Lavoro aggiunto alla coda: ' + name + ' (' + steps.length + ' passi)');
};

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function runStep(step) {
  const mode = document.getElementById('mode').value;
  const idx = step.indexOf(':');
  const kind = (idx > -1 ? step.slice(0, idx) : step).trim().toLowerCase();
  const arg = idx > -1 ? step.slice(idx + 1).trim() : '';
  if (kind === 'apri') {
    const s = SERVICES.find(x => x.id === arg.toLowerCase() || x.name.toLowerCase() === arg.toLowerCase());
    if (!s) { log('Servizio non trovato: ' + arg); return; }
    openInPanel(s, null);
    await sleep(2500);
  } else if (kind === 'prompt') {
    const ok = await insertIntoPanel(activePanel, arg);
    log(ok ? 'Prompt inserito nel pannello attivo' : 'Prompt NON inserito: clicca prima nella casella chat del pannello');
  } else if (kind === 'cmd') {
    if (mode === 'assistita' && !confirm('Eseguo sul PC il comando: ' + arg + ' ?')) { log('Comando saltato da Marco: ' + arg); return; }
    if (mode === 'manuale' && !confirm('Passo comando PC: ' + arg + ' — eseguo?')) { log('Comando saltato: ' + arg); return; }
    const r = await window.ally.runCmd(arg);
    log('CMD ' + arg + ' → ' + (r.ok ? 'ok' : 'bloccato') + ': ' + r.out.split('\n')[0].slice(0, 120));
  } else if (kind === 'attendi') {
    await sleep(Math.min(parseInt(arg, 10) || 1, 60) * 1000);
  } else {
    log('Passo non riconosciuto: ' + step);
  }
}

document.getElementById('runq').onclick = async () => {
  if (running) { toast('Coda già in esecuzione'); return; }
  running = true; stopFlag = false;
  const mode = document.getElementById('mode').value;
  log('Coda avviata in modalità ' + mode);
  for (const t of queue) {
    if (stopFlag) { t.status = 'fermato'; continue; }
    if (t.status === 'completato') continue;
    t.status = 'in corso'; renderQueue();
    for (const step of t.steps) {
      if (stopFlag) break;
      if (mode === 'manuale' && !confirm('Lavoro "' + t.name + '" — passo: ' + step + ' — eseguo?')) { log('Passo saltato da Marco: ' + step); continue; }
      await runStep(step);
    }
    t.status = stopFlag ? 'fermato' : 'completato';
    renderQueue();
    log('Lavoro "' + t.name + '": ' + t.status);
  }
  running = false;
  log('Coda terminata');
};

document.getElementById('stopq').onclick = () => {
  stopFlag = true;
  log('STOP premuto da Marco: la coda si ferma al passo corrente');
  toast('Coda fermata');
};

// --- Libreria prompt ---
function loadPrompts() {
  try { return JSON.parse(localStorage.getItem('allyhub-prompts') || '[]'); } catch (e) { return []; }
}
function renderPrompts() {
  const list = loadPrompts();
  promptsEl.innerHTML = '';
  list.forEach((p, idx) => {
    const d = document.createElement('div');
    d.className = 'pr';
    d.innerHTML = '<b></b><span>copia</span>';
    d.querySelector('b').textContent = p.name;
    d.title = p.text;
    d.onclick = async () => {
      try { await navigator.clipboard.writeText(p.text); toast('Prompt copiato: incollalo nella chat'); }
      catch (e) { toast('Copia non riuscita'); }
    };
    d.oncontextmenu = e => { e.preventDefault(); const l = loadPrompts(); l.splice(idx, 1); localStorage.setItem('allyhub-prompts', JSON.stringify(l)); renderPrompts(); };
    promptsEl.appendChild(d);
  });
}
document.getElementById('padd').onclick = () => {
  const name = document.getElementById('pname').value.trim();
  const text = document.getElementById('ptext').value.trim();
  if (!name || !text) { toast('Scrivi nome e testo del prompt'); return; }
  const l = loadPrompts(); l.push({ name, text });
  localStorage.setItem('allyhub-prompts', JSON.stringify(l));
  document.getElementById('pname').value = '';
  document.getElementById('ptext').value = '';
  renderPrompts();
  toast('Prompt salvato');
};

renderServices();
renderPanels();
renderPrompts();
renderQueue();
log('AllyHub v2 pronto');
