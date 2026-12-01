document.addEventListener('DOMContentLoaded',()=>{
  const $=s=>document.querySelector(s), reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const toggle=$('#menuToggle'), links=$('#navLinks');
  const setMenu=o=>{links.classList.toggle('open',o);toggle.setAttribute('aria-expanded',o)};
  toggle.addEventListener('click',()=>setMenu(!links.classList.contains('open')));
  links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));

  // Active section
  const secs=[...document.querySelectorAll('header[id],section[id]')], anchors=[...links.querySelectorAll('a')];
  const onScroll=()=>{let cur='top';secs.forEach(s=>{if(scrollY>=s.offsetTop-200)cur=s.id});
    anchors.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+cur))};
  addEventListener('scroll',onScroll,{passive:true});onScroll();

  // Icons: brand-colour logos from Simple Icons / Devicon; local override in assets/icons/
  const SI='https://cdn.simpleicons.org/',DV='https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/';
  const ico=(si,dv,mode,name,col)=>{const i=new Image();i.alt='';i.loading='lazy';
    const q=(mode==='l'?[si]:mode==='w'?[SI+si+'/fff']:mode==='d'?[dv&&DV+dv+'/'+dv+'-original.svg',SI+si]:[SI+si,dv&&DV+dv+'/'+dv+'-original.svg']).filter(Boolean);
    let k=0;i.src=q[0];i.onerror=()=>{if(++k<q.length)i.src=q[k];else{const f=document.createElement('span');f.className='fb';f.style.background=col||'#7c5cff';f.textContent=name[0];i.replaceWith(f)}};return i};
  const S=[
    ['Mobile','Flutter','flutter','flutter'],['Mobile','Dart','dart','dart'],['Mobile','Android','android','android'],['Mobile','iOS','apple',null,'w'],['Mobile','Kotlin','kotlin','kotlin'],['Mobile','Swift','swift','swift'],
    ['State','Bloc','assets/icons/bloc.svg',null,'l','#1389FD'],['State','Riverpod','assets/icons/riverpod.svg',null,'l','#00B5E2'],['State','GetX','assets/icons/getx.svg',null,'l','#8E44AD'],
    ['Backend','Firebase','firebase','firebase'],['Backend','REST API','openapiinitiative'],['Backend','Socket.IO','socketdotio',null,'w'],['Backend','PHP','php','php'],['Backend','Laravel','laravel','laravel'],
    ['Tools','VS Code','visualstudiocode','vscode','d'],['Tools','Android Studio','androidstudio','androidstudio'],['Tools','Xcode','xcode','xcode'],['Tools','Git','git','git'],['Tools','GitHub','github',null,'w'],['Tools','GitLab','gitlab','gitlab'],['Tools','Postman','postman','postman'],['Tools','Jira','jira','jira'],['Tools','Confluence','confluence','confluence','d'],['Tools','Figma','figma','figma','d'],
    ['Deploy','Google Play Console','googleplay/34A853'],['Deploy','App Store Connect','appstore'],['Deploy','Azure DevOps','azuredevops','azuredevops']];
  const A=[
    ['AI','ChatGPT','openai',null,'w','#10a37f','Brainstorming ideas, explaining unfamiliar concepts and drafting first versions.'],
    ['AI','Claude','claude',null,'','#D97757','Reasoning through architecture, reviewing code and refactoring larger pieces.'],
    ['AI','GitHub Copilot','githubcopilot',null,'w','#a371f7','Inline completions while writing Dart and repetitive boilerplate.'],
    ['AI','Cursor','cursor',null,'w','#e5e7eb','AI-native editor for multi-file edits and questions about the codebase.'],
    ['AI','Gemini','googlegemini',null,'','#8E75B2','A second opinion on approaches, and questions about the Google ecosystem.'],
    ['AI','Perplexity','perplexity',null,'','#1FB8CD','Researching packages, docs and current practices, with sources to check.']];
  const T={};S.concat(A).forEach(e=>T[e[1]]=e);const mk=e=>ico(e[2],e[3],e[4],e[1],e[5]);
  const grid=$('#iconGrid'),fl=$('#filters');
  S.forEach(e=>{const d=document.createElement('div');d.className='ic';d.dataset.c=e[0];d.dataset.n=e[1];d.tabIndex=0;d.setAttribute('role','img');d.setAttribute('aria-label',e[1]);d.appendChild(mk(e));grid.appendChild(d)});
  const names={All:'All',Mobile:'Mobile',State:'State management',Backend:'Backend & integration',Tools:'Dev tools',Deploy:'Cloud & deployment'};
  Object.keys(names).forEach((c,k)=>{const b=document.createElement('button');b.textContent=names[c];b.setAttribute('role','tab');if(!k)b.className='on';
    b.onclick=()=>{fl.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on');grid.querySelectorAll('.ic').forEach(e=>e.classList.toggle('off',c!=='All'&&e.dataset.c!==c))};fl.appendChild(b)});

  // AI tools
  A.forEach(e=>{const d=document.createElement('div');d.className='ai rv';d.style.setProperty('--c',e[5]);d.title=e[1];
    d.innerHTML='<div class="tile"></div><div><h3></h3><p></p></div>';d.querySelector('.tile').appendChild(mk(e));d.querySelector('h3').textContent=e[1];d.querySelector('p').textContent=e[6];$('#aiGrid').appendChild(d)});

  // Workflow
  const F=[['Idea','Define the problem and the user, and collect references before any code.',['ChatGPT','Perplexity','Figma']],
    ['AI-assisted planning','Break the idea into tasks and edge cases with AI as a sounding board, then track the work.',['Claude','Gemini','Jira','Confluence']],
    ['Architecture','Choose layers, state management and data flow (Clean Architecture, Riverpod or Bloc) and sanity-check them.',['Claude','Flutter','Figma']],
    ['Development','Build features in Flutter with AI-assisted editing and completions, reviewing every change.',['Cursor','GitHub Copilot','VS Code','Android Studio','Xcode']],
    ['API integration','Connect REST, Firebase and real-time services, and verify requests before wiring the UI.',['Postman','Firebase','Socket.IO']],
    ['Testing','Unit and widget tests, profiling and device checks before each release.',['Flutter','Android Studio','Xcode']],
    ['Deployment','CI/CD, signing and staged rollouts to both stores.',['GitHub','Azure DevOps','Google Play Console','App Store Connect']]];
  const fw=$('#flow'),fp=$('#flowPanel');
  const show=k=>{fw.querySelectorAll('.node').forEach((n,j)=>n.classList.toggle('on',j===k));const [t,d,ts]=F[k];
    fp.innerHTML='<h4></h4><p></p><div class="chips"></div>';fp.querySelector('h4').textContent=t;fp.querySelector('p').textContent=d;
    ts.forEach(n=>{const s=document.createElement('span');s.appendChild(mk(T[n]));s.append(n);fp.querySelector('.chips').appendChild(s)})};
  F.forEach((f,k)=>{const li=document.createElement('li'),b=document.createElement('button');b.className='node';b.innerHTML='<i>'+(k+1)+'</i><span></span>';b.lastChild.textContent=f[0];
    ['mouseenter','focus','click'].forEach(ev=>b.addEventListener(ev,()=>show(k)));li.appendChild(b);fw.appendChild(li)});show(0);

  // Project tag icons
  const TM={Flutter:'Flutter',Firebase:'Firebase',Firestore:'Firebase','Firebase Auth (OTP)':'Firebase',Riverpod:'Riverpod',Bloc:'Bloc',Cubit:'Bloc',GetX:'GetX',REST:'REST API'};
  document.querySelectorAll('.proj .tags span').forEach(s=>{const n=TM[s.textContent];if(n)s.prepend(mk(T[n]))});

  // Contact: add your own profile URLs here. Empty ones stay hidden, so nothing links to a wrong page.
  const SOCIAL={github:'',instagram:'',x:''};
  const C=[['LinkedIn','linkedin',null,'',"https://www.linkedin.com/in/mohammed-ansar-ek-4b40a629b/",'#0a66c2'],
    ['GitHub','github',null,'w',SOCIAL.github,'#ffffff'],['Instagram','instagram','instagram','d',SOCIAL.instagram,'#e4405f'],['X','x',null,'w',SOCIAL.x,'#ffffff'],
    ['Email','gmail',null,'','mailto:mohammedansarek@gmail.com','#ea4335'],['WhatsApp','whatsapp',null,'','https://wa.me/971508452346','#25d366']];
  C.filter(c=>c[4]).forEach(([n,si,dv,m,href,col])=>{const a=document.createElement('a');a.className='soc';a.href=href;a.dataset.n=n;a.style.setProperty('--c',col);a.setAttribute('aria-label',n);
    if(href.startsWith('http'))a.target='_blank',a.rel='noopener';a.appendChild(ico(si,dv,m,n,col));$('#socials').appendChild(a)});

  // Scroll reveal
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
  document.querySelectorAll('.job,.rv').forEach(j=>io.observe(j));

  if(reduce)return;
  // Hero portrait: Motion entrance + mouse parallax
  const hv=$('#heroVisual'),layers=[...hv.querySelectorAll('.layer')],hero=$('#top');
  hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    layers.forEach(l=>{const d=+l.dataset.d;l.style.transform=`translate(${x*d*10}px,${y*d*10}px)`})},{passive:true});
  hero.addEventListener('pointerleave',()=>layers.forEach(l=>l.style.transform=''));
  // Particles
  const cv=document.createElement('canvas');hero.appendChild(cv);const cx=cv.getContext('2d');let W,H;
  const rs=()=>{W=cv.width=hero.clientWidth;H=cv.height=hero.clientHeight};rs();addEventListener('resize',rs);
  const P=Array.from({length:38},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.4+.4,v:Math.random()*.25+.05,c:['#7c5cff','#3b82f6','#22d3ee'][Math.random()*3|0]}));
  (function tick(){cx.clearRect(0,0,W,H);P.forEach(p=>{p.y-=p.v;if(p.y<0){p.y=H;p.x=Math.random()*W}cx.globalAlpha=.55;cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.3);cx.fill()});requestAnimationFrame(tick)})();
  if(window.Motion&&Motion.animate)Motion.animate(document.body,{opacity:[0,1]},{duration:.5});
  // Mouse glow
  const g=$('#glow');addEventListener('pointermove',e=>{g.style.setProperty('--x',e.clientX+'px');g.style.setProperty('--y',e.clientY+'px')},{passive:true});
  // Magnetic buttons
  document.querySelectorAll('.magnetic').forEach(b=>{
    b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.2}px,${(e.clientY-r.top-r.height/2)*.3}px)`});
    b.addEventListener('pointerleave',()=>b.style.transform='')});
});