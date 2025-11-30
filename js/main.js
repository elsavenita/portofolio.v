// main.js - sederhana: hijack form submit untuk contoh dan active nav
document.addEventListener('DOMContentLoaded',function(){
  // highlight active nav based on url
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.sidebar a').forEach(a=>{
    if(a.getAttribute('href')===path) a.classList.add('active');
  });

  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      alert('Terima kasih! Pesan Anda telah dikirim (simulasi).');
      form.reset();
    });
  }
});
