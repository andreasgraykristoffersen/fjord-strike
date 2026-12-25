// Copies the game into www/ with the 3D engine and fonts beside it, so the .exe works offline.
const fs=require('fs'),p=require('path'),W=p.join(__dirname,'www'),M=p.join(__dirname,'node_modules');fs.mkdirSync(W,{recursive:true});
let h=fs.readFileSync(p.join(__dirname,'..','index.html'),'utf8');const sub=(a,b)=>{if(!h.includes(a))throw Error('missing '+a);h=h.replace(a,()=>b)};
sub('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js','./three.module.min.js');fs.copyFileSync(p.join(M,'three/build/three.module.min.js'),p.join(W,'three.module.min.js'));
let css='';for(const[n,f,w]of[['B612','b612',400],['B612','b612',700],['B612 Mono','b612-mono',400],['B612 Mono','b612-mono',700],['Saira Extra Condensed','saira-extra-condensed',600],['Saira Extra Condensed','saira-extra-condensed',800]]){const x=`${f}-latin-${w}-normal.woff2`;fs.copyFileSync(p.join(M,'@fontsource',f,'files',x),p.join(W,x));css+=`@font-face{font-family:"${n}";font-weight:${w};src:url(./${x})}\n`}
h=h.replace(/<link rel="stylesheet" href="https:\/\/fonts[^>]+>\n<style>/,()=>'<style>\n'+css);if(/https:\/\/(cdn|fonts)/.test(h))throw Error('still online');
fs.copyFileSync(p.join(M,'three/LICENSE'),p.join(W,'three-LICENSE.txt'));fs.writeFileSync(p.join(W,'index.html'),h);console.log('www ready');
