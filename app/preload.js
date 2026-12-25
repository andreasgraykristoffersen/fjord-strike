const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('desktop',{quit:()=>ipcRenderer.send('quit'),test:process.argv.includes('--fs-test')});
