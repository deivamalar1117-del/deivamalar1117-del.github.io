(() => {
 const menu=document.querySelector('.menu'),nav=document.querySelector('.nav-links');
 menu?.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(opened));menu.textContent=opened?'Close':'Menu'});
 const dialog=document.querySelector('.lightbox');
 document.querySelectorAll('.photo-btn').forEach(btn=>btn.addEventListener('click',()=>{
  if(!dialog){window.open(btn.querySelector('img').src,'_blank','noopener');return}
  const img=btn.querySelector('img');dialog.querySelector('img').src=img.src;dialog.querySelector('img').alt=img.alt;dialog.querySelector('p').textContent=btn.closest('figure')?.querySelector('figcaption')?.textContent||img.alt;dialog.showModal();
 }));
 dialog?.querySelector('.close').addEventListener('click',()=>dialog.close());
 dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
})();
