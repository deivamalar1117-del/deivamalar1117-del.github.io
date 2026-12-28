(() => {
 'use strict';
 const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const node=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
 const root=document.documentElement, appearance=$('.appearance');
 const applyAppearance=choice=>{if(!['light','soft','dark'].includes(choice))choice='light';root.dataset.theme=choice;$$('[data-appearance]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.appearance===choice)));try{localStorage.setItem('deiva.studio.appearance',choice)}catch{}};
 let saved='light';try{saved=localStorage.getItem('deiva.studio.appearance')||'light'}catch{}
 applyAppearance(document.body.hasAttribute('data-editor')?'light':saved);
 $$('[data-appearance]').forEach(b=>b.addEventListener('click',()=>{applyAppearance(b.dataset.appearance);appearance.open=false;appearance.querySelector('summary').focus()}));
 document.addEventListener('click',e=>{if(appearance?.open&&!appearance.contains(e.target))appearance.open=false});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&appearance?.open){appearance.open=false;appearance.querySelector('summary').focus()}});
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const canvas=$('#circuit-canvas');
 if(canvas){
  const ctx=canvas.getContext('2d');
  if(ctx){
   let w=0,h=0,dpr=1,paths=[];
   const resize=()=>{const r=canvas.getBoundingClientRect();w=r.width;h=r.height;dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);paths=[];for(let i=0;i<11;i++){const x=w*(.49+(i%4)*.13),y=h*(.05+i*.085);paths.push([[x,y],[x+w*.08,y],[x+w*.12,y+h*.07],[w*(.88+(i%3)*.06),y+h*.07],[w+3,y+h*.07]])}draw(0);};
   const draw=t=>{ctx.clearRect(0,0,w,h);const dark=root.dataset.theme==='dark';ctx.lineWidth=1.3;for(let i=0;i<paths.length;i++){const points=paths[i];ctx.strokeStyle=dark?'rgba(140,238,218,.19)':'rgba(18,139,120,.19)';ctx.beginPath();points.forEach((p,j)=>j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();ctx.strokeStyle=dark?'#94dbc7':'#4eae9c';ctx.beginPath();ctx.arc(points[0][0],points[0][1],4,0,Math.PI*2);ctx.stroke();const f=((t*.00018+i*.11)%1)*(points.length-1),k=Math.min(points.length-2,Math.floor(f)),p=points[k],q=points[k+1],u=f-k;ctx.beginPath();ctx.arc(p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u,2.8,0,Math.PI*2);ctx.fillStyle=dark?'#b1f8e4':'#159e88';ctx.fill()}};
   resize();window.addEventListener('resize',resize);if(!reduced){let last=0;function animate(t){if(!document.hidden&&t-last>30){draw(t);last=t}requestAnimationFrame(animate)}requestAnimationFrame(animate)}
  }
 }
 const typing=$('#studio-specialty');
 if(typing&&!reduced){const words=['Embedded systems & IoT','Electronics & prototyping','Edge AI & engineering testing'];let i=0;setInterval(()=>{if(document.hidden)return;i=(i+1)%words.length;typing.textContent=words[i]},3000)}
 // Each tab uses the owner's existing case-study evidence. No third-party video.
 const entries={
 'fyp':[
  {name:'Overview',text:'A low-cost event-triggered monitoring prototype for small tilapia ponds. The team visited the aquaculture study site in Kluang, Johor. The project uses motion sensing and edge AI to identify potential monitor lizard intrusions.',pics:[['fyp-site-aerial.webp','Aerial view of the study site'],['fyp-harvest.webp','Harvesting activity at the aquaculture site'],['fyp-site-visit.webp','Site visit with cooperative representatives']],href:'fyp.html#fieldwork'},
  {name:'Hardware',text:'The assembled ESP32-CAM, PIR sensor and active buzzer are shown alongside the miniature pond model and circuit schematic. Motion triggers the buzzer before image capture.',pics:[['fyp-assembled-hardware.webp','Actual assembled hardware'],['miniature-pond.png','Miniature pond prototype'],['circuit-schematic.jpeg','Proteus circuit schematic']],href:'fyp.html#hardware'},
  {name:'Software & AI',text:'Edge Impulse FOMO performs centroid-based detection on the ESP32-CAM. A confirmed predator at the selected 80% confidence threshold triggers a Telegram image alert. The device then returns to deep sleep.',pics:[['fyp-fomo-centroid.webp','Conceptual centroid detection illustration'],['fyp-telegram-alerts.webp','Telegram alert examples'],['model-test.png','Edge Impulse model testing'],['predator-test.png','Serial Monitor detection output']],href:'fyp.html#software'},
  {name:'Statistics',text:'The 550-epoch run achieved the highest mean test accuracy in the plotted comparison. The 400-epoch model was chosen for ESP32-CAM deployment based on preliminary practical detection performance; the regression does not establish causation.',pics:[['fyp-epoch-regression.png','Epochs vs. mean testing accuracy'],['fyp-t-distribution.webp','Two-tailed t-distribution']],href:'fyp.html#statistics'},
  {name:'Testing',text:'Controlled trials evaluated predator, non-predator and no-motion conditions. Outdoor detection remained a limitation; the prototype was not demonstrated as a long-term commercial farm deployment.',metrics:[['100%','Indoor predator detection (5/5)'],['60%','Outdoor predator detection (3/5, Session 2)']],pics:[['fyp-telegram-alerts.webp','Examples of alerts during testing']],href:'fyp.html#testing'}
 ],
 'environment-safety':[
  {name:'Overview',text:'The Environment and Safety Monitoring System and Smart Fun Run are one project. The checkpoint concept combines environmental sensing with SOS reporting and a proposed event safety dashboard.',pics:[['fun-run-hardware.png','ESP32 checkpoint breadboard model'],['fun-run-block-diagram.jpg','Architecture from team progress report']],href:'environment-safety.html'},
  {name:'Hardware',text:'ESP32, DHT22 and an SOS push button form the sensor and emergency input hardware. Wi-Fi telemetry supports remote monitoring.',pics:[['fun-run-hardware.png','ESP32, DHT22 and SOS push button']],href:'environment-safety.html#hardware'},
  {name:'Architecture',text:'The firmware repository documents the ThingSpeak telemetry path. The team report proposes Flask middleware and a Streamlit/Leaflet dashboard.',pics:[['fun-run-block-diagram.jpg','Original IoT block diagram']],href:'environment-safety.html#architecture'},
  {name:'Software',text:'The firmware uses periodic sensor readings, interrupt-driven SOS handling and Wi-Fi recovery. The dashboard and mutex-protected backend design are proposed components, not independently measured performance.',pics:[['fun-run-flowchart.png','Original firmware and dashboard flowchart']],href:'environment-safety.html#software'},
  {name:'GitHub',text:'Explore the documented implementation and team project source code.',pics:[['fun-run-hardware.png','Environment and safety monitoring prototype']],href:'environment-safety.html#case-section-6',links:[['My IoT firmware','https://github.com/deivamalar1117-del/Environment-and-safety-monitoring-system'],['Team repository','https://github.com/cn230010-mir/Smart-Fun-Run-TeamB-Component5']]}
 ],
 'traffic-light':[
  {name:'Overview',text:'An Arduino-based miniature four-way traffic intersection with vehicle detection, adaptive sequencing, pedestrian crossing alerts and LCD messages.',pics:[['traffic-final.jpeg','Completed intersection prototype']],href:'traffic-light.html'},
  {name:'Hardware',text:'Original hardware construction and circuit evidence from the group project.',pics:[['traffic-hardware-prep.jpeg','LED and LCD hardware'],['traffic-construction.jpeg','Construction and wiring'],['traffic-circuit.jpeg','Proteus circuit diagram']],href:'traffic-light.html#case-section-4'},
  {name:'Control & results',text:'The group compared the traffic signal cycle and demonstrated the LCD warning messages on the physical prototype.',pics:[['traffic-cycle.png','Traffic light cycle graph'],['traffic-lcd.jpeg','Live LCD warning message']],href:'traffic-light.html#case-section-5'}
 ],
 'pid':[
  {name:'Overview',text:'PI and PID controller simulation in GNU Octave, with a comparison of time-domain step responses.',pics:[['pid-open-loop.jpeg','Open-loop step response']],href:'pid.html'},
  {name:'Simulation',text:'The group assessed how controller gain changes affect the step response, using PI and derivative gain comparisons.',pics:[['pid-pi-gains.png','PI gain comparison'],['pid-derivative.png','Derivative gain comparison']],href:'pid.html#case-section-3'},
  {name:'Results',text:'Performance indicators included overshoot, rise time, settling time and stability. The plots are original simulation outputs, not physical hardware measurements.',pics:[['pid-derivative.png','PID step response comparison']],href:'pid.html#case-section-4'}
 ],
 'motion-sensor-cad':[
  {name:'Overview',text:'A ceiling-mounted motion light sensor concept modelled in AutoCAD as a group assignment.',pics:[['cad-model.png','Original 3D CAD model']],href:'motion-sensor-cad.html'},
  {name:'Drawings',text:'Dimensioned technical drawings show the sensor and enclosure geometry from three viewpoints.',pics:[['cad-top.png','Top view'],['cad-front.png','Front view'],['cad-side.png','Side view']],href:'motion-sensor-cad.html#case-section-3'},
  {name:'Skills',text:'The coursework demonstrates 3D modelling, dimensioning, technical drawing and engineering documentation.',pics:[['cad-model.png','Rendered model']],href:'motion-sensor-cad.html#case-section-4'}
 ],
 'tablet-architecture':[
  {name:'Overview',text:'Individual computer architecture research on a commercial Samsung Galaxy Tab S9 Ultra 5G, rather than a device built by the student.',pics:[['tablet-image.jpeg','Reference product illustration from the coursework']],href:'tablet-architecture.html'},
  {name:'Architecture',text:'The assignment examined processor, memory, storage, wireless connectivity, display and battery specifications.',pics:[['tablet-image.jpeg','Tablet architecture case study']],href:'tablet-architecture.html#case-section-3'}
 ]
 };
 const explorer=$('[data-project-explorer]');
 if(!explorer||!window.Portfolio)return;
 const params=new URLSearchParams(location.search),data=params.get('draft')==='1'?(Portfolio.draft()||Portfolio.defaults()):Portfolio.defaults();
 const projects=data.projects.filter(p=>p.visible!==false&&p.title);
 if(!projects.length)return;
 const list=$('[data-project-list]',explorer),panel=$('[data-project-panel]',explorer),search=$('[data-explorer-search]',explorer);
 const groups={ai:['fyp'],embedded:['fyp','traffic-light','environment-safety'],iot:['fyp','environment-safety'],control:['pid','traffic-light','fyp'],design:['motion-sensor-cad','tablet-architecture']};
 let available=projects,selected=projects[0],tabIndex=0,imageIndex=0;
 const filter=params.get('filter');if(groups[filter]){available=projects.filter(p=>groups[filter].includes(p.id));if(available.length)selected=available[0];}
 const detailLink=x=>{if(!x)return'';if(params.get('draft')==='1'&&/^[a-z0-9-]+\.html(?:#.*)?$/i.test(x)){const [f,hash]=x.split('#');return f+'?draft=1'+(hash?'#'+hash:'')}return x};
 function anchor(label,href,style='btn outline'){const a=node('a',style,label);a.href=detailLink(href);if(href.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}return a}
 function showImage(src,caption){const d=$('.lightbox');if(d){const img=$('img',d);img.src=src;img.alt=caption;$('p',d).textContent=caption;d.showModal()}else window.open(src,'_blank','noopener')}
 function drawList(){list.replaceChildren();if(!available.length){list.append(node('p','panel-empty','No matching projects.'));panel.replaceChildren(node('p','panel-empty','Try a different search.'));return}for(const p of available){const btn=node('button','project-option');btn.type='button';btn.setAttribute('aria-pressed',String(p.id===selected.id));const img=node('img');img.alt='';img.src=p.image||'deiva-portrait.jpg';btn.append(img,node('span','',p.title),node('span','option-arrow','›'));btn.addEventListener('click',()=>{selected=p;tabIndex=0;imageIndex=0;drawList();render();const match=$$('button',list).find(b=>b.getAttribute('aria-pressed')==='true');match?.focus()});list.append(btn)}}
 function render(){
  const detail=entries[selected.id]||[{name:'Overview',text:selected.description,pics:selected.image?[[selected.image,selected.title]]:[],href:selected.link}];const tabs=detail.map((d,i)=>i===0?{...d,text:selected.description||d.text,pics:selected.image?[[selected.image,selected.title],...(d.pics||[]).filter(p=>p[0]!==selected.image)]:d.pics}:d);
  tabIndex=Math.min(tabIndex,tabs.length-1);const t=tabs[tabIndex];panel.replaceChildren();
  panel.append(node('p','panel-kicker',selected.category),node('h3','panel-title',selected.title));
  const tablist=node('div','panel-tabs');tablist.setAttribute('role','tablist');tablist.setAttribute('aria-label','Project evidence sections');
  tabs.forEach((item,i)=>{const b=node('button','',item.name);b.type='button';b.id='studio-tab-'+i;b.setAttribute('role','tab');b.setAttribute('aria-selected',String(i===tabIndex));b.setAttribute('aria-controls','studio-tabpanel');b.tabIndex=i===tabIndex?0:-1;b.onclick=()=>{tabIndex=i;imageIndex=0;render();$('#studio-tab-'+i)?.focus()};b.addEventListener('keydown',e=>{let k=-1;if(e.key==='ArrowRight')k=(i+1)%tabs.length;if(e.key==='ArrowLeft')k=(i+tabs.length-1)%tabs.length;if(e.key==='Home')k=0;if(e.key==='End')k=tabs.length-1;if(k>=0){e.preventDefault();tabIndex=k;imageIndex=0;render();$('#studio-tab-'+k)?.focus()}});tablist.append(b)});panel.append(tablist);
  const content=node('div','panel-content');content.id='studio-tabpanel';content.setAttribute('role','tabpanel');content.setAttribute('aria-labelledby','studio-tab-'+tabIndex);content.append(node('p','',t.text||''));
  if(t.metrics){const metrics=node('div','panel-metrics');for(const [value,label] of t.metrics){const v=node('div');v.append(node('strong','',value),node('span','',label));metrics.append(v)}content.append(metrics)}
  if(t.pics?.length){const photo=node('div','panel-photo'),im=node('img'),zoom=node('button'),caption=node('div','panel-caption'),captionText=node('span'),note=node('span','','Click to enlarge ↗');zoom.type='button';zoom.append(im);caption.append(captionText,note);photo.append(zoom,caption);content.append(photo);const thumbs=node('div','panel-images');
   const update=i=>{imageIndex=i;const [src,desc]=t.pics[i];im.src=src;im.alt=desc;captionText.textContent=desc;zoom.setAttribute('aria-label','Enlarge '+desc);zoom.onclick=()=>showImage(src,desc);$$('button',thumbs).forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))};
   for(const [i,[src,desc]] of t.pics.entries()){const b=node('button');b.type='button';b.setAttribute('aria-label','Show '+desc);const thumb=node('img');thumb.src=src;thumb.alt='';b.append(thumb);b.onclick=()=>update(i);thumbs.append(b)}if(t.pics.length>1)content.append(thumbs);update(Math.min(imageIndex,t.pics.length-1))}
  if(tabIndex===0&&selected.tags){const tags=node('div','tags');selected.tags.split(',').map(s=>s.trim()).filter(Boolean).forEach(s=>tags.append(node('span','tag',s)));content.append(tags)}
  const actions=node('div','panel-actions');const href=t.href||selected.link;if(href)actions.append(anchor('Open full case study ↗',href,'btn'));for(const [label,href] of t.links||[])actions.append(anchor(label+' ↗',href));content.append(actions);panel.append(content);
 }
 search.addEventListener('input',()=>{const q=search.value.toLowerCase().trim();available=projects.filter(p=>[p.title,p.category,p.description,p.tags].join(' ').toLowerCase().includes(q));if(!available.some(p=>p.id===selected.id)){selected=available[0]||projects[0];tabIndex=0;imageIndex=0}drawList();if(available.length)render()});
 drawList();if(available.length)render();explorer.classList.add('ready');
})();
