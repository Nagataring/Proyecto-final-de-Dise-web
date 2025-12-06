// main.js - interactions: top button, sweetalert, tooltips, modal download
document.addEventListener('DOMContentLoaded', function(){
  // top button
  const topBtn = document.getElementById('topBtn');
  window.addEventListener('scroll', ()=>{
    if(window.scrollY > 300) topBtn.style.display = 'block'; else topBtn.style.display = 'none';
  });
  topBtn.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));

  // SweetAlert form handler
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      // Basic validation
      const name = document.getElementById('name').value.trim();
      if(!name){ Swal.fire('Por favor','Escribe tu nombre','warning'); return; }
      Swal.fire({title:'Enviado', text:'Gracias por contactarnos, te confirmaremos pronto.', icon:'success'});
      contactForm.reset();
    });
  }

  // Modal download
  const modal = document.getElementById('promoModal');
  const openModal = document.getElementById('openPromo');
  const closeModal = document.getElementById('closePromo');
  if(openModal && modal){
    openModal.addEventListener('click', ()=> modal.style.display='flex');
  }
  if(closeModal){ closeModal.addEventListener('click', ()=> modal.style.display='none'); }
  const dl = document.getElementById('dlPromo');
  if(dl){ dl.addEventListener('click', ()=>{ window.location.href='assets/promo.pdf'; }); }

  // Tooltips (bootstrap)
  var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
  tooltipTriggerList.map(function (el) { return new bootstrap.Tooltip(el) })
});