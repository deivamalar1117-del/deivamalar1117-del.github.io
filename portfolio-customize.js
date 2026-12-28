(() => {
  'use strict';
  const KEY='deiva.portfolio.v1';
  const clone=x=>JSON.parse(JSON.stringify(x));
  const text=(x,max=4000)=>typeof x==='string'?x.slice(0,max):'';
  const safeLink=x=>typeof x==='string'&&(/^(?:[a-z0-9-]+\.html(?:#[a-z0-9-]+)?|https:\/\/[^\s]+)$/i.test(x))?x:'';
  const asset=x=>typeof x==='string'&&(/^(?:(?:assets\/[a-z0-9_./-]+|[a-z0-9_.-]+\.(?:jpe?g|png|webp|pdf))|data:(?:image\/(?:jpeg|png|webp)|application\/pdf);base64,[a-z0-9+/=]+)$/i.test(x))&&!x.includes('../')?x:'';
  const normalizeAsset=x=>typeof x==='string'?x.replace(/^assets\/(?:certificates\/)?/,''):x;
  const imgSrc=x=>asset(x)&&!x.startsWith('data:application/pdf')&&!x.match(/\.pdf$/i)?x:'';
  const mergedProject = {"id": "environment-safety", "title": "Environment and Safety Monitoring System — Smart Fun Run", "category": "POPBL · IoT & Embedded Systems · 2025/2026", "description": "ESP32-based environmental sensing and SOS monitoring using DHT22, Wi-Fi and ThingSpeak telemetry, with a Flask/Streamlit and Leaflet dashboard design for event safety.", "tags": "ESP32, DHT22, Arduino IDE, C++, ThingSpeak, IoT, Hardware Interrupts, Sensor Integration, Wi-Fi Communication, API Integration, Embedded Programming, Flask, Streamlit, Leaflet, JSON, HTTP, Mutex locks", "image": "fun-run-hardware.png", "link": "environment-safety.html", "visible": true};
  function reconcile(p) {
    if (!Array.isArray(p)) return [];
    const prior = p.filter(a => a && (a.id === 'smart-fun-run' || a.id === 'environment-safety' || a.link === 'smart-fun-run.html' || a.link === 'environment-safety.html'));
    const obsolete = prior.some(a=>a.id==='smart-fun-run'||a.link==='smart-fun-run.html');
    if (!obsolete && prior.length<=1) return p;
    const latest=prior.find(a=>a.id==='environment-safety')||prior[0]||{};
    const tagList=[...new Set([mergedProject.tags,...prior.map(a=>a.tags||'')].join(',').split(',').map(t=>t.trim()).filter(Boolean))];
    const result={...latest,...mergedProject,tags:tagList.join(', '),image:latest.image||prior.find(a=>a.image)?.image||mergedProject.image,visible:prior.some(a=>a.visible!==false)};
    // Force canonical ID and route; keep a single position in the original list.
    let inserted=false;return p.flatMap(a=>{
      if (!prior.includes(a)) return [a];
      if(inserted)return [];inserted=true;return [result];
    });
  }
  const defaults=()=>{const d=clone(window.PORTFOLIO_DATA);d.projects=reconcile(d.projects);return d};
  const validate=o=>{
    if(!o||o.schemaVersion!==1||!o.profile||!Array.isArray(o.projects)||!Array.isArray(o.certificates))throw Error('This is not a valid portfolio backup.');
    const d=defaults(),p={};
    for(const k of Object.keys(d.profile))if(k!=='skills')p[k]=text(o.profile[k],k==='photo'?6000000:4000);
    p.photo=imgSrc(normalizeAsset(p.photo))||d.profile.photo;p.linkedin=safeLink(p.linkedin)&&p.linkedin.startsWith('https://')?p.linkedin:'';
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email))throw Error('Enter a valid email address.');
    p.skills=(Array.isArray(o.profile.skills)?o.profile.skills:[]).slice(0,50).map(s=>({title:text(s?.title,150),description:text(s?.description)}));
    const ids=new Set();
    const projects=o.projects.slice(0,80).map((a,i)=>{let id=text(a?.id,100).replace(/[^a-z0-9-]/gi,'');if(!id||ids.has(id))id='custom-'+i+'-'+Date.now();ids.add(id);return {id,title:text(a?.title,250),category:text(a?.category,250),description:text(a?.description),tags:text(a?.tags,500),image:imgSrc(normalizeAsset(a?.image))||'',link:safeLink(a?.link),visible:a?.visible!==false}});
    const certificates=o.certificates.slice(0,80).map(a=>({title:text(a?.title,250),issuer:text(a?.issuer,250),date:text(a?.date,150),file:asset(normalizeAsset(a?.file)),preview:imgSrc(normalizeAsset(a?.preview)),filename:text(a?.filename,150).replace(/[^a-z0-9_.-]/gi,'-')}));
    return {schemaVersion:1,profile:p,projects:reconcile(projects),certificates};
  };
  function draft(){try{const s=localStorage.getItem(KEY);return s?validate(JSON.parse(s)):null}catch{return null}}
  function dataUrlFile(src){if(!src.startsWith('data:'))return src;try{const [head,b64]=src.split(',');const mime=head.slice(5).split(';')[0], raw=atob(b64),bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));return URL.createObjectURL(new Blob([bytes],{type:mime}));}catch{return ''}}
  window.Portfolio={KEY,defaults,validate,draft,asset,imgSrc,safeLink,dataUrlFile};
  if(document.body.dataset.editor!==undefined)return;
  const isDraft=new URLSearchParams(location.search).get('draft')==='1';
  const d=isDraft?(draft()||defaults()):defaults(), p=d.profile;
  const el=(tag,cls,content)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(content!==undefined)n.textContent=content;return n};
  const put=(selector,value)=>{const n=document.querySelector(selector);if(n&&value!==undefined)n.textContent=value};
  const puts=(selector,value)=>document.querySelectorAll(selector).forEach(n=>n.textContent=value);
  put('.hero .lead',p.headline);put('.hero-meta span:first-child',p.status);put('.hero-meta span:last-child',p.internshipShort);
  put('.stats .stat:nth-child(1) strong',p.cgpa);put('.stats .stat:nth-child(2) strong',p.deansList);put('.stats .stat:nth-child(3) strong',d.projects.filter(x=>x.visible).length);
  put('.profile-details > p:nth-of-type(1)',p.about);put('.profile-details > p:nth-of-type(2)',p.aspirations);
  put('.profile-details .education h3',p.degree);put('.profile-details .education > p:first-of-type',p.institution);
  put('.profile-details .education strong','CGPA '+p.cgpa+' · Dean’s List, '+p.deansList+' consecutive semesters');
  put('.profile-details .education .subtle',p.graduation);put('#contact .section-head strong',p.availability);
  document.querySelectorAll('.cta-band p').forEach(n=>n.textContent='Available for engineering internships: '+p.availability+'. Interested in embedded systems, IoT and applied AI.');
  document.querySelectorAll('.hero-portrait img,.profile-photo img').forEach(n=>n.src=p.photo);
  document.querySelectorAll('a[href^="mailto:"]').forEach(n=>{n.href='mailto:'+p.email;n.textContent=p.email});
  document.querySelectorAll('a[href*="linkedin.com/"]').forEach(n=>{if(p.linkedin)n.href=p.linkedin;else n.hidden=true});
  const skills=document.querySelector('.skill-grid');if(skills){skills.replaceChildren();p.skills.forEach(s=>{if(!s.title)return;const a=el('article','skill');a.append(el('strong','',s.title),el('p','',s.description));skills.append(a)})}
  const other=document.querySelector('.other-projects');
  if(other){
    const existing=new Map();
    for(const a of document.querySelectorAll('article.feature,.other-projects > article')){
      const id=a.querySelector('a[href]')?.getAttribute('href')?.replace('.html','');
      if(existing.has(id)){a.remove();continue}
      existing.set(id,a);
    }
    for(const [id,a] of existing)if(!d.projects.some(x=>x.id===id&&x.visible))a.remove();
    for(const x of d.projects.filter(x=>x.visible)){
      let a=existing.get(x.id),fresh=!a;
      if(fresh){a=el('article','project-card');const v=el('div','project-visual');const c=el('div','project-copy');c.append(el('span','meta'),el('h3'),el('p'),el('div','tags'),el('a','text-link','Project details'));a.append(v,c);other.append(a)}
      a.querySelector('.meta').textContent=x.category;a.querySelector('h3').textContent=x.title;a.querySelector('p').textContent=x.description;
      const tags=a.querySelector('.tags');tags.replaceChildren(...x.tags.split(',').map(s=>s.trim()).filter(Boolean).map(s=>el('span','tag',s)));
      const aLink=a.querySelector('a[href],a.text-link');if(aLink){if(x.link){aLink.href=x.link;aLink.hidden=false;if(x.link.startsWith('https:')){aLink.target='_blank';aLink.rel='noopener noreferrer'}}else aLink.hidden=true}
      const im=a.querySelector('img');if(x.image){if(im){im.src=x.image;im.alt=x.title}else{const v=a.querySelector('.schematic,.project-visual');v.className='project-visual';const pict=el('img');pict.src=x.image;pict.alt=x.title;v.replaceChildren(pict)}}else if(fresh){a.querySelector('.project-visual').replaceChildren(el('div','certificate-placeholder','Project overview'))}
    }
    if(document.title.startsWith('Projects'))put('.page-hero .lead',d.projects.filter(x=>x.visible).length+' projects and coursework studies across embedded systems, applied AI, control engineering, computer-aided design and computer architecture.');
  }
  const gallery=document.querySelector('#certificate-gallery');
  if(gallery){
    gallery.replaceChildren();
    for(const c of d.certificates){
      if(!c.title)continue;
      const card=el('article','certificate-card');const visual=el('div','certificate-visual');
      if(c.preview){const b=el('button','photo-btn');b.type='button';b.setAttribute('aria-label','Enlarge '+c.title);const i=el('img');i.src=c.preview;i.alt=c.title+' certificate';i.loading='lazy';b.append(i);visual.append(b)}else{visual.append(el('div','certificate-placeholder',c.file?'PDF certificate':'Certificate details'))}
      const body=el('div','certificate-body');body.append(el('h3','',c.title),el('p','',c.issuer),el('p','subtle',c.date));
      if(c.file){const href=dataUrlFile(c.file);if(href){const actions=el('div','actions');const v=el('a','text-link','View certificate');v.href=href;v.target='_blank';v.rel='noopener noreferrer';const download=el('a','text-link','Download');download.href=href;download.download=c.filename||'certificate.pdf';actions.append(v,download);body.append(actions)}}
      card.append(visual,body);gallery.append(card)
    }
    if(!gallery.children.length)gallery.append(el('p','notice','No certificates added yet.'));
  }
  if(isDraft){
    const note=el('div','draft-banner','Local draft preview — only visible in this browser. '),a=el('a','','Return to editor');a.href='editor.html';note.append(a);document.body.prepend(note);
    document.querySelectorAll('a[href]').forEach(a=>{const h=a.getAttribute('href');if(h&&/^[a-z0-9-]+\.html(?:#.*)?$/i.test(h)&&!h.startsWith('editor.html')){const [f,hash]=h.split('#');a.href=f+'?draft=1'+(hash?'#'+hash:'')}});
  }
})();
