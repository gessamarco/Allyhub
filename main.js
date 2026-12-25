const { app, BrowserWindow, Menu, ipcMain } = require('electron');
const path = require('path');
const { exec } = require('child_process');

// Ponte locale: comandi che l'app puo eseguire sul PC di Marco.
// Lista bianca stretta + divieti assoluti: niente cancellazioni, niente formattazioni,
// niente spegnimenti, niente installazioni silenziose.
const ALLOWED = [/^dir(\s|$)/i, /^echo\s/i, /^ipconfig/i, /^systeminfo/i, /^tasklist/i,
  /^start\s/i, /^ping\s/i, /^whoami/i, /^hostname/i, /^ver$/i, /^date\s*\/t/i, /^time\s*\/t/i];
const BANNED = [/\bdel\b/i, /\berase\b/i, /\brd\b/i, /\brmdir/i, /format/i, /shutdown/i,
  /reg\s+(add|delete)/i, /net\s+user/i, /powershell/i, /curl/i, /invoke-/i, />/];

ipcMain.handle('run-cmd', async (_e, cmd) => {
  const c = String(cmd || '').trim();
  if (!c) return { ok: false, out: 'Comando vuoto' };
  if (BANNED.some(r => r.test(c))) return { ok: false, out: 'Comando vietato dalle regole di sicurezza di AllyHub' };
  if (!ALLOWED.some(r => r.test(c))) return { ok: false, out: 'Comando non in lista bianca: ' + c };
  return new Promise(resolve => {
    exec(c, { timeout: 20000, windowsHide: true, maxBuffer: 1024 * 512 }, (err, stdout, stderr) => {
      const out = ((stdout || '') + (stderr || '')).slice(0, 4000);
      resolve({ ok: !err, out: out || '(nessun output)' });
    });
  });
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1500, height: 950, minWidth: 900, minHeight: 600,
    title: 'AllyHub v2 — Tutte le tue IA, un solo programma',
    backgroundColor: '#0b1026',
    webPreferences: {
      webviewTag: true,
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    }
  });
  win.loadFile(path.join(__dirname, 'src', 'index.html'));
  Menu.setApplicationMenu(null);
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'win32') app.quit(); });
app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
