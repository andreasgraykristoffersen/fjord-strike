// Tiny static server for local play-testing.
const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{const f=path.join(__dirname,q.url.split('?')[0]==='/'?'index.html':path.normalize(q.url.split('?')[0]));
if(!f.startsWith(__dirname)){r.writeHead(403);return r.end()}
fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'Content-Type':f.endsWith('.html')?'text/html':f.endsWith('.js')?'text/javascript':'application/octet-stream','Cache-Control':'no-store'});r.end(e?'':d)})}).listen(5178,'127.0.0.1');
