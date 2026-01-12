// Manejo del formulario de contacto
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulación de carga
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerHTML;
        btn.innerHTML = 'Enviando...';
        btn.disabled = true;

        setTimeout(() => {
            btn.innerHTML = '¡Mensaje Enviado!';
            btn.classList.replace('bg-primary', 'bg-green-500');
            contactForm.reset();
            
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.classList.replace('bg-green-500', 'bg-primary');
                btn.disabled = false;
            }, 3000);
        }, 1500);
    });
}









// Modal Apple Style - iOS Sheet
const modal = document.getElementById('waModal');
const sheet = document.getElementById('waSheet');

function openModal() {
  modal.classList.remove('hidden');
  modal.classList.add('flex');

  // Animación desde abajo (iOS)
  setTimeout(() => {
    sheet.classList.remove('translate-y-full');
  }, 10);
}

function closeModal() {
  sheet.classList.add('translate-y-full');

  setTimeout(() => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }, 300);
}

function copyNumber() {
  navigator.clipboard.writeText('+54 9 3512698844');
  alert('Número copiado');
}

// Cerrar al tocar el fondo (UX iOS)
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    closeModal();
  }
});



