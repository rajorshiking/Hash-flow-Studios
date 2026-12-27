const q=s=>document.querySelector(s),el=(tag,txt)=>{let a=document.createElement(tag);a.textContent=txt;return a};
function menu(on){q('#nav').classList.toggle('open',on);q('#toggle').setAttribute('aria-expanded',on);q('#toggle').textContent=on?'Close':'Menu'}
q('#toggle').onclick=()=>menu(!q('#nav').classList.contains('open'));q('header').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
if(q('.cinema')){
 let n=0;
 const slides=[['assets/light.webp','Production','Vintage film projector'],['assets/camera.webp','Photography','Camera and lenses'],['assets/edit.webp','Post-production','Video editing workstation']];
 function slide(d){n=(n+3+d)%3;const [src,t,alt]=slides[n];q('#slide').textContent='0'+(n+1)+'   /   03     '+t;q('.picture img').src=src;q('.picture img').alt=alt;q('.picture').classList.toggle('reverse',n!==0)}
 q('#prev').onclick=()=>slide(-1);q('#next').onclick=()=>slide(1)
}
const cases=Object.values(work).flat();
function showItem(obj){
 let d=q('dialog'),view=q('#view'),frame=el('div','');frame.className='detail';
 d.classList.remove('teamModal');
 let media=el(obj.type==='video'?'video':'img','');media.src=obj.src;media.alt=obj.title;if(obj.type==='video'){media.controls=true;media.playsInline=true}
 frame.append(media);view.replaceChildren(frame,el('small',obj.category||'Hashflow Studios'),el('h3',obj.title),el('p',obj.description||''));
 if(obj.url){let ext=el('a','Visit live site ↗');ext.className='button';ext.href=obj.url;ext.target='_blank';ext.rel='noopener noreferrer';ext.style.marginTop='18px';view.append(ext)}
 d.showModal();d.scrollTop=0;
}
services.forEach(([title,img,desc,tags,workKey],i)=>{
 const node=el('details','');node.name='services';node.open=i===0;
 const summary=el('summary',title);node.append(summary,el('p',desc),el('small',tags.join('   /   ')));
 const items=(workKey!==null&&Array.isArray(work[workKey]))?work[workKey]:[];
 if(items.length){
  const strip=el('div','');strip.className='serviceWork';
  items.forEach(item=>{
   const btn=el('button','');btn.type='button';btn.className='serviceCard';
   const thumb=el('span','');thumb.className='serviceThumb';
   const pic=el('img','');pic.src=item.src;pic.alt=item.title;pic.loading='lazy';pic.decoding='async';
   thumb.append(pic);
   const txt=el('span','');txt.className='serviceCardMeta';
   txt.append(el('small',item.category||title),el('strong',item.title));
   btn.append(thumb,txt);
   btn.onclick=()=>showItem(item);
   strip.append(btn);
  });
  node.append(strip);
 }else{
  const empty=el('p','Selected work for '+title+' coming soon.');empty.className='serviceEmpty';
  node.append(empty);
 }
 q('#serviceList').append(node);
 node.ontoggle=()=>{if(node.open){q('#servicepic').src=img;q('#servicepic').alt=title+' — Hashflow Studios'}};
 for(let tag of tags)q('select').append(el('option',tag))
});
q('select').append(el('option','Multiple services'));
function openMember(member){
 const d=q('dialog'),view=q('#view');
 d.classList.add('teamModal');
 const head=el('div','');head.className='memberHeader';
 const mark=el('span',member.name.split(' ').map(w=>w[0]).join(''));mark.className='initial';
 if(member.portrait){const img=el('img','');img.src=member.portrait;img.alt=member.name;mark.replaceChildren(img)}
 const meta=el('div','');meta.append(el('small',member.role),el('h3',member.name));
 head.append(mark,meta);
 if(member.portfolio){const ext=el('a','Full portfolio ↗');ext.className='button portfolioLink';ext.href=member.portfolio;ext.target='_blank';ext.rel='noopener noreferrer';head.append(ext)}
 const items=Array.isArray(member.projects)?member.projects:[];
 let body;
 if(items.length){
  body=el('div','');body.className='memberGrid';
  items.forEach((p,idx)=>{
   const card=el('article','');card.className='memberCard';card.style.setProperty('--i',idx);
   const thumb=el('div','');thumb.className='memberThumb';
   const img=el('img','');img.src=p.src;img.alt=p.title;img.loading='lazy';img.decoding='async';
   thumb.append(img);
   const info=el('div','');info.className='memberCardBody';
   const h4=el('h4',p.title);
   info.append(el('small',p.category||'Project'),h4);
   if(p.description)info.append(el('p',p.description));
   card.append(thumb,info);
   body.append(card);
  });
 }else{
  body=el('div','');body.className='memberEmpty';
  const h4=el('h4','Coming soon.');
  body.append(el('small','Portfolio'),h4,el('p','Selected projects and creative work from '+member.name+' will be published here soon.'));
 }
 view.replaceChildren(head,body);
 d.showModal();d.scrollTop=0;
}
profile.people.forEach((member)=>{
 let row=el('article','');
 let btn=el('button','');btn.type='button';btn.className='memberBtn';
 let mark=el('span',member.name.split(' ').map(w=>w[0]).join(''));mark.className='initial';
 if(member.portrait){let img=el('img','');img.src=member.portrait;img.alt=member.name;mark.replaceChildren(img)}
 let who=el('div','');who.append(el('h3',member.name),el('small',member.role));if(member.bio)who.append(el('p',member.bio));
 let cue=el('span',member.projects&&member.projects.length?'View work ↗':'Coming soon ↗');cue.className='viewCue';
 btn.append(mark,who,cue);
 btn.onclick=()=>openMember(member);
 row.append(btn);
 q('#people').append(row)
});
if(cases.length){
 cases.forEach((obj)=>{let b=el('button',''),pic=el(obj.type==='video'?'video':'img','');pic.alt=obj.title;pic.src=obj.poster||obj.src;pic.loading='lazy';let wrap=el('figure','');wrap.append(pic);b.append(wrap,el('small',obj.category||'Hashflow Studios'),el('h3',obj.title+' ↗'));b.onclick=()=>showItem(obj);q('#works').append(b)});
}else{
 q('#works').append(el('p','Selected Hashflow Studios work coming soon.'));
}
q('#dismiss').onclick=()=>q('dialog').close();q('dialog').onclose=()=>{q('dialog').classList.remove('teamModal');q('#view').replaceChildren()};
const contactMeta=el('div','');contactMeta.className='contactMeta';
if(profile.email){
 q('#help').textContent='Tell us about the project, reach us directly, or open a draft in your email app.';
 let send=el('button','Open email ↗');send.className='button';send.value='mail';q('form .actions').prepend(send);
 let mailLink=el('a','');mailLink.className='contactLink';mailLink.href='mailto:'+profile.email;mailLink.append(el('span','Email'),document.createTextNode(profile.email+' ↗'));
 contactMeta.append(mailLink);
}
if(profile.instagram){
 let igLink=el('a','');igLink.className='contactLink';igLink.href=profile.instagram;igLink.target='_blank';igLink.rel='noopener noreferrer';
 igLink.append(el('span','Instagram'),document.createTextNode((profile.instagramHandle||'Instagram')+' ↗'));
 contactMeta.append(igLink);
}
if(contactMeta.childElementCount)q('#brief>div').append(contactMeta);
if(profile.booking){let link=el('a','Book a meeting ↗');link.href=profile.booking;link.className='rule';q('#brief>div').append(link)}
q('form').onsubmit=async e=>{e.preventDefault();let data=new FormData(e.currentTarget),body=['HASHFLOW STUDIOS',...data.values()].join('\n\n'),mode=e.submitter?.value,status=q('#status');
if(mode==='mail'){location.href='mailto:'+profile.email+'?subject=Project%20enquiry&body='+encodeURIComponent(body);return}
if(mode==='copy'){try{await navigator.clipboard.writeText(body);status.textContent='Brief copied.'}catch{let box=el('textarea',body);status.replaceChildren('Select and copy your brief.',box);box.select()}return}
let a=el('a','');a.href=URL.createObjectURL(new Blob([body],{type:'text/plain'}));a.download='Hashflow-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);status.textContent='Brief prepared for download. Nothing has been sent.'}
