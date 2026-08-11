const modal=document.getElementById('projectModal');
const modalImage=document.getElementById('modalImage');
const modalTitle=document.getElementById('modalTitle');
const modalUrl=document.getElementById('modalUrl');
const projects={
 graf:['GRAF DICHTUNGEN','assets/graf-dichtungen.png','graf-dichtungen.de'],
 werkbank:['Werkbank360','assets/werkbank360.png','werkbank360.de'],
 santa:['SantaFeTex','assets/santafetex.png','santafetex.com'],
 xortec:['Xortec','assets/xortec.png','xortec.de'],
 catalyst:['Catalyst24','assets/catalyst24.png','catalyst24.de'],
 catalyzador:['Catalyzador','assets/catalyzador.png','catalyzador.com'],
 living:['Living Zone','assets/living-zone.png','living-zone.fr'],
 sofort:['Sofortsoftware24','assets/sofortsoftware24.png','sofortsoftware24.de'],
 varia:['Variakeys','assets/variakeys.png','variakeys.nl'],
 license:['LicenseLounge24','assets/licenselounge24.png','licenselounge24.de'],
 caviar:['Caviar House','assets/caviarhouse.png','caviarhouse.com']
};
function openModal(key){const p=projects[key];if(!p)return;modalImage.src=p[1];modalImage.alt=p[0]+' full page preview';modalTitle.textContent=p[0];modalUrl.textContent=p[2];modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow=''}
document.querySelectorAll('[data-project]').forEach(el=>el.addEventListener('click',()=>openModal(el.dataset.project)));
document.querySelectorAll('[data-close]').forEach(el=>el.addEventListener('click',closeModal));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('show')}),{threshold:.08});
document.querySelectorAll('.section-head,.project,.service-card,.product-copy,.product-panel,.statement,.about-copy,.timeline,.stack-list,.contact-inner').forEach(el=>{el.classList.add('reveal');observer.observe(el)});
const menu=document.querySelector('.menu-btn');
const primaryNav=document.querySelector('.nav nav');
menu?.addEventListener('click',()=>{
  if(!primaryNav)return;
  const isOpen=primaryNav.classList.toggle('mobile-open');
  primaryNav.setAttribute('aria-hidden',String(!isOpen));
});
primaryNav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  primaryNav.classList.remove('mobile-open');
  primaryNav.setAttribute('aria-hidden','true');
}));


const pluginProjects={
 locator:['Caviar House — Store Locator','assets/caviar-store-locator.jpg','Custom Shopware solution'],
 license:['License Manager — Variakeys / Sofortsoftware24','assets/license-manager.jpg','Custom Shopware administration plugin']
};
document.querySelectorAll('[data-plugin]').forEach(el=>el.addEventListener('click',()=>{
  const p=pluginProjects[el.dataset.plugin];
  if(!p)return;
  modalImage.src=p[1];
  modalImage.alt=p[0]+' full screenshot';
  modalTitle.textContent=p[0];
  modalUrl.textContent=p[2];
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
}));
