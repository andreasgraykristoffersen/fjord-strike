// Fjord Strike desktop window: serves the bundled game files from inside the .exe, no internet needed.
const {app,BrowserWindow,screen,protocol,net,session,ipcMain,Menu}=require('electron'),path=require('path'),{pathToFileURL}=require('url');
const test=process.argv.includes('--test'),windowed=process.argv.includes('--windowed'),root=path.join(__dirname,'www');
app.commandLine.appendSwitch('force_high_performance_gpu');
// after a graphics crash the page loads again and needs the graphics back (it stops by itself after a few tries)
app.disableDomainBlockingFor3DAPIs();app.commandLine.appendSwitch('disable-gpu-process-crash-limit');
app.commandLine.appendSwitch('autoplay-policy','no-user-gesture-required');
if(test){app.commandLine.appendSwitch('disable-features','CalculateNativeWinOcclusion');app.setPath('userData',path.join(app.getPath('temp'),'fjord-strike-test'+(process.env.FS_T||'')))}
protocol.registerSchemesAsPrivileged([{scheme:'game',privileges:{standard:true,secure:true,supportFetchAPI:true}}]);
if(!app.requestSingleInstanceLock())app.quit();
app.whenReady().then(()=>{
 Menu.setApplicationMenu(null);
 protocol.handle('game',q=>{const p=path.normalize(path.join(root,decodeURIComponent(new URL(q.url).pathname)));return p.startsWith(root+path.sep)?net.fetch(pathToFileURL(p).toString()):new Response('',{status:403})});
 session.defaultSession.setPermissionRequestHandler((w,p,cb)=>cb(p==='pointerLock'||p==='fullscreen'));
 const full=screen.getPrimaryDisplay().bounds;
 const win=new BrowserWindow({...(windowed?{width:1280,height:720,useContentSize:true,...(test?{x:-6000,y:0,skipTaskbar:true,focusable:false}:{})}:{...full,frame:false,fullscreen:true}),show:false,backgroundColor:'#10161d',title:'Fjord Strike',webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,sandbox:true,nodeIntegration:false,backgroundThrottling:false,additionalArguments:test?['--fs-test']:[]}});
 win.once('ready-to-show',()=>{if(test&&windowed)return win.showInactive();win.show();if(!windowed){win.setFullScreen(true);win.moveTop()}win.focus()});
 win.webContents.setWindowOpenHandler(()=>({action:'deny'}));win.webContents.on('will-navigate',(e,u)=>{if(!String(e.url||u).startsWith('game://app/'))e.preventDefault()});
 win.webContents.on('before-input-event',(e,i)=>{if(i.type==='keyDown'&&(i.key==='F11'||(i.alt&&i.key==='Enter'))){win.setFullScreen(!win.isFullScreen());e.preventDefault()}});
 let fell=0;win.webContents.on('render-process-gone',(e,d)=>{if(d.reason!='clean-exit'&&++fell<4)setTimeout(()=>win.isDestroyed()||win.reload(),1000)});
 app.on('second-instance',()=>{if(win.isMinimized())win.restore();win.focus()});
 ipcMain.on('quit',()=>app.quit());win.loadURL('game://app/index.html')});
app.on('window-all-closed',()=>app.quit());
