/* Minimal JS: gallery modal + smooth scroll */
document.addEventListener('DOMContentLoaded', function(){
  // Gallery modal
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modalImg');
  const modalClose = document.getElementById('modalClose');
  document.querySelectorAll('.gallery-item').forEach(img => {
    img.addEventListener('click', e => {
      modalImg.src = e.target.src;
      modal.setAttribute('aria-hidden','false');
      document.body.style.overflow = 'hidden';
    });
  });
  modalClose.addEventListener('click', () => {
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  });
  modal.addEventListener('click', (e) => {
    if(e.target === modal) { modal.setAttribute('aria-hidden','true'); document.body.style.overflow = ''; }
  });

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      e.preventDefault();
      const t = document.querySelector(this.getAttribute('href'));
      if(t) t.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });
});
