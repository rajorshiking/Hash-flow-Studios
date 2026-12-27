const q=s=>document.querySelector(s),el=(tag,txt)=>{let a=document.createElement(tag);a.textContent=txt;return a};
function menu(on){q('#nav').classList.toggle('open',on);q('#toggle').setAttribute('aria-expanded',on);q('#toggle').textContent=on?'Close':'Menu'}
q('#toggle').onclick=()=>menu(!q('#nav').classList.contains('open'));q('header').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
if(q('.cinema')){
 let n=0;
 const slides=[['light','Production','Vintage film projector'],['camera','Photography','Camera and lenses'],['edit','Post-production','Video editing workstation']];
 function slide(d){n=(n+3+d)%3;const [src,t,alt]=slides[n];q('#slide').textContent='0'+(n+1)+'   /   03     '+t;q('.picture img').src='assets/'+src+'.webp';q('.picture img').alt=alt;q('.picture').classList.toggle('reverse',n!==0)}
 q('#prev').onclick=()=>slide(-1);q('#next').onclick=()=>slide(1)
}
services.forEach(([title,img,desc,tags],i)=>{
 const node=el('details','');node.name='services';node.open=i===0;
 const summary=el('summary',title);node.append(summary,el('p',desc),el('small',tags.join('   /   ')));q('#serviceList').append(node);
 node.ontoggle=()=>{if(node.open){q('#servicepic').src='assets/'+img+'.webp';q('#servicepic').alt=title+' illustration'}};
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
const cases=[
 {title:'After sunrise',category:'Photography',src:'assets/mountains.webp',description:'A photographer stands just below the ridge. Keeping the horizon high gives the figure more space against the mist.'},
 {title:'The last light',category:'Motion study',src:'assets/horizon.webp',description:'A restrained push toward the sun, timed to let the foreground ridges slip out of view.',motion:true},
 {title:'FORM',category:'Graphic design',src:'assets/form.svg',description:'A typography exercise using one circle, six cuts and a single heavy wordmark.'},
 {title:'Daybreak',category:'Web design',src:'assets/road.webp',description:'A responsive journal cover built around a landscape and a single editorial headline.',web:true}
];
let samples=Object.values(work).flat();
if(samples.length){cases.splice(0,cases.length,...samples);q('#work h2').textContent='Selected work.';q('#work p').hidden=true}
function show(i){
 let obj=cases[i],d=q('dialog'),view=q('#view'),frame=el('div','');frame.className='detail';
 d.classList.remove('teamModal');
 let media=el(obj.type==='video'?'video':'img','');media.src=obj.src;media.alt=obj.title;media.controls=true;media.playsInline=true;
 frame.append(media);view.replaceChildren(frame,el('small',obj.category||'Studio work'),el('h3',obj.title),el('p',obj.description||''));
 if(obj.motion){let button=el('button','Play movement ↗');button.className='rule';button.onclick=()=>{media.getAnimations().forEach(a=>a.cancel());media.animate([{transform:'scale(1)'},{transform:'scale(1.3) translate(-5%, 2%)'}],{duration:5600,easing:'ease-in-out',fill:'forwards'});button.textContent='Replay ↻'};view.append(button)}
 if(obj.web){frame.classList.add('prototype');frame.append(el('strong','Daybreak.'));let button=el('button','Phone view ↗');button.className='rule';button.onclick=()=>button.textContent=frame.classList.toggle('phone')?'Desktop view ↗':'Phone view ↗';view.append(button)}
 d.showModal();d.scrollTop=0;
}
cases.forEach((obj,i)=>{let b=el('button',''),pic=el(obj.type==='video'?'video':'img','');pic.alt='';pic.src=obj.poster||obj.src;pic.loading='lazy';let wrap=el('figure','');wrap.append(pic);if(obj.web){wrap.className='prototype';wrap.append(el('strong','Daybreak.'))}b.append(wrap,el('small',obj.category||'Studio work'),el('h3',obj.title+' ↗'));b.onclick=()=>show(i);q('#works').append(b)});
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
