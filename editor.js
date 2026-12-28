(() => {
 'use strict';
 const P=window.Portfolio;
 let state=P.draft()||P.defaults(), dirty=false;
 const $=id=>document.getElementById(id), status=$('status');
 const out=(s,error=false)=>{status.textContent=s;status.classList.toggle('error',error)};
 const mark=()=>{dirty=true;out('Unsaved changes')};
 const fields=[['headline','Home introduction',true],['status','Current status'],['internshipShort','Short internship heading'],['cgpa','CGPA'],['deansList','Dean’s List semesters'],['about','About me',true],['aspirations','Career aspirations',true],['degree','Degree programme',true],['institution','University'],['graduation','Graduation'],['availability','Internship availability'],['email','Professional email'],['linkedin','LinkedIn URL']];
 const node=(tag,cls,txt)=>{let n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
 function field(obj,key,label,large=false){const l=node('label','edit-field'+(large?' full':''));l.append(node('span','',label));const input=node(large?'textarea':'input');if(!large){input.type=key==='email'?'email':key==='linkedin'?'url':'text';} input.name=key;input.value=obj[key]||'';if(large)input.rows=3;input.addEventListener('input',()=>{obj[key]=input.value;mark()});l.append(input);return l}
 function readFile(f,allowed){return new Promise((resolve,reject)=>{if(!f||!allowed.includes(f.type)||f.size>3*1024*1024){reject(Error('Choose a supported file under 3 MB.'));return}const fr=new FileReader();fr.onload=()=>resolve(fr.result);fr.onerror=()=>reject(Error('Unable to read file.'));fr.readAsDataURL(f)})}
 const imageTypes=['image/jpeg','image/png','image/webp'];
 function upload(parent,label,types,onFile){const wrap=node('label','file-edit');wrap.append(node('span','',label));const input=node('input');input.type='file';input.accept=types.join(',');input.addEventListener('change',async()=>{try{if(!input.files[0])return;const f=input.files[0],s=await readFile(f,types);onFile(s,f);mark()}catch(e){out(e.message,true)}});wrap.append(input);parent.append(wrap)}
 function renderProfile(){$('profile-fields').replaceChildren(...fields.map(f=>field(state.profile,...f)));$('photo-preview').src=state.profile.photo}
 function item(type,obj,i){const det=node('details','edit-item');det.append(node('summary','',obj.title||'New entry'));const grid=node('div','field-grid');det.append(grid);const act=node('div','item-actions');
   if(type==='skills'){grid.append(field(obj,'title','Skill category'),field(obj,'description','Skills and tools',true))}
   if(type==='projects'){grid.append(field(obj,'title','Project title'),field(obj,'category','Category / year'),field(obj,'description','Description',true),field(obj,'tags','Skills (comma separated)',true),field(obj,'link','Website or project page',true));
     if(obj.image){const img=node('img','item-thumb');img.src=obj.image;img.alt='Project cover';grid.append(img)}
     upload(grid,'Replace cover photograph',imageTypes,(s)=>{obj.image=s;rerender(type,i)});
     const label=node('label');const chk=node('input');chk.type='checkbox';chk.checked=obj.visible!==false;chk.addEventListener('change',()=>{obj.visible=chk.checked;mark()});label.append(chk,document.createTextNode(' Show on portfolio'));act.append(label);
     if(obj.id.startsWith('custom-')){const remove=node('button','danger','Remove project');remove.type='button';remove.onclick=()=>{if(confirm('Remove this project?')){state.projects.splice(i,1);render(type);mark()}};act.append(remove)}
   }
   if(type==='certificates'){grid.append(field(obj,'title','Certificate or award name'),field(obj,'issuer','Issuer / organisation'),field(obj,'date','Award date'));
     if(obj.preview){const img=node('img','item-thumb');img.src=obj.preview;img.alt='Certificate preview';grid.append(img)}
     if(obj.file){const a=node('a','text-link','Open current certificate');a.href=P.dataUrlFile(obj.file);a.target='_blank';a.rel='noopener noreferrer';grid.append(a)}
     upload(grid,'Upload or replace certificate',['application/pdf',...imageTypes],(s,f)=>{obj.file=s;obj.filename=f.name;obj.preview=imageTypes.includes(f.type)?s:'';rerender(type,i)});
   }
   if(type!=='projects'){const b=node('button','danger','Remove');b.type='button';b.onclick=()=>{if(confirm('Remove this entry?')){(type==='skills'?state.profile.skills:state[type]).splice(i,1);render(type);mark()}};act.append(b)}
   det.append(act);return det
 }
 function render(type){const list=type==='skills'?state.profile.skills:state[type];$(type+'-list').replaceChildren(...list.map((x,i)=>item(type,x,i)))}
 function rerender(type,i){render(type);$(type+'-list').children[i]?.setAttribute('open','')}
 const renderAll=()=>{renderProfile();['skills','projects','certificates'].forEach(render)};
 $('photo-upload').addEventListener('change',async e=>{try{if(!e.target.files[0])return;state.profile.photo=await readFile(e.target.files[0],imageTypes);renderProfile();mark()}catch(e){out(e.message,true)}});
 document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{const type=b.dataset.add, a=type==='skills'?state.profile.skills:state[type];a.push(type==='skills'?{title:'',description:''}:type==='projects'?{id:'custom-'+Date.now(),title:'',category:'',description:'',tags:'',image:'',link:'',visible:true}:{title:'',issuer:'',date:'',file:'',preview:'',filename:''});rerender(type,a.length-1);mark()});
 const prepared=()=>{const d=P.validate(state);if(d.projects.some(x=>x.visible&&!x.title.trim()))throw Error('Add a title to every visible project.');if(d.certificates.some(x=>!x.title.trim()))throw Error('Add a name to every certificate.');return d};
 function save(){try{const d=prepared();localStorage.setItem(P.KEY,JSON.stringify(d));dirty=false;out('Draft saved on this device');return true}catch(e){out('Could not save draft: '+(e.name==='QuotaExceededError'?'Browser storage is full. Export website data instead.':e.message),true);return false}}
 function download(name,content,type){const blob=new Blob([content],{type}),u=URL.createObjectURL(blob),a=node('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)}
 $('save').onclick=save;$('preview').onclick=()=>{if(save())location.href='index.html?draft=1'};
 $('backup').onclick=()=>{try{download('portfolio-backup.json',JSON.stringify(prepared(),null,2),'application/json');out('JSON backup downloaded')}catch(e){out(e.message,true)}};
 $('publish').onclick=()=>{try{download('portfolio-data.js','window.PORTFOLIO_DATA = '+JSON.stringify(prepared(),null,2).replace(/</g,'\\u003c')+';\n','text/javascript');out('Website data downloaded. Replace portfolio-data.js in your repository to publish.')}catch(e){out(e.message,true)}};
 $('import').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;if(f.size>25*1024*1024)throw Error('Backup is too large.');const next=P.validate(JSON.parse(await f.text()));if(!confirm('Replace your current editor content with this backup?'))return;state=next;renderAll();mark()}catch(err){out('Import failed: '+err.message,true)}finally{e.target.value=''}};
 $('reset').onclick=()=>{if(confirm('Discard local changes and reload the published portfolio?')){try{localStorage.removeItem(P.KEY)}catch{}state=P.defaults();renderAll();dirty=false;out('Published content restored')}};
 window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}});
 renderAll();if(P.draft())out('Saved draft loaded');
})();
