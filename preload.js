const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('ally', {
  runCmd: (cmd) => ipcRenderer.invoke('run-cmd', cmd)
});
