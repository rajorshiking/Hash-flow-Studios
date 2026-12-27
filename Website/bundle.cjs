const fs=require('node:fs'),path=require('node:path');
const read=n=>fs.readFileSync(n,'utf8'),assets={};
for(let name of fs.readdirSync('assets')){
 let ext=name.split('.').pop();
 if(!['webp','jpg','svg'].includes(ext)||name==='materials.webp')continue;
 let mime=ext==='svg'?'svg+xml':ext==='jpg'?'jpeg':'webp';
 assets[name]='data:image/'+mime+';base64,'+fs.readFileSync('assets/'+name).toString('base64')
}
const css=read('assets/studio.css').replace('@import url("fonts.css");','').replace('url(hashflow.jpg)','url(ASSET{hashflow.jpg})');
const source=read('assets/studio.js').replaceAll("'assets/'+src+'.webp'","files[src+'.webp']").replaceAll("'assets/'+img+'.webp'","files[img+'.webp']");
let pages={};
for(let name of ['index','3d','dark','paper']){
 let html=read(name+'.html').replace('<link rel="stylesheet" href="assets/studio.css">','<style>'+css+'</style>').replace('@import url("assets/fonts.css");','')
 .replace('</head>','<style>SHARED_FONTS</style></head>')
 .replace(/<script src="assets\/([^"]+)"><\/script>/g,(_,n)=>'<script>'+(n==='studio.js'?source:read('assets/'+n))+'</script>')
 .replaceAll(/assets\/([a-z0-9-]+\.(?:webp|svg|jpg))/g,'ASSET{$1}')
 .replace("'assets/lite'+i+'.webp'","files['lite'+i+'.webp']")
 .replaceAll(/href="(index|3d|dark|paper)\.html"/g,'href="?view=$1"');
 pages[name]=html
}
const encode=obj=>JSON.stringify(obj).replaceAll('<','\\u003c');
const launcher='<!doctype html><meta charset="utf-8"><title>Hashflow Studios</title><script>window.files='+encode(assets)+';const fonts='+encode(read('assets/fonts.css'))+';const views='+encode(pages)+';let view=new URLSearchParams(location.search).get("view");if(!Object.hasOwn(views,view))view="index";let sourceHTML=views[view].replace("SHARED_FONTS",()=>fonts).replace(/ASSET\\{([^}]+)\\}/g,(_,key)=>files[key]);document.open();document.write(sourceHTML);document.close();</script>';
fs.writeFileSync('../Hashflow-Studios.html',launcher)
