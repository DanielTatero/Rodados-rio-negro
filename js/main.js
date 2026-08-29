// Interactive JavaScript for Rodados Río Negro Website

document.addEventListener('DOMContentLoaded', () => {

  // 1. Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
      } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
    });

    // Close menu when clicking link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      });
    });
  }

  // 2. Guide Accordion Toggle
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isActive = item.classList.contains('active');

      // Close all accordion items
      document.querySelectorAll('.accordion-item').forEach(i => {
        i.classList.remove('active');
      });

      // Toggle current
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // 3. Calculator Live Price Updater & Form to WhatsApp
  const checkboxes = document.querySelectorAll('input[name="service"]');
  const calcTotalDisplay = document.getElementById('calcTotalDisplay');

  function updateTotal() {
    let total = 0;
    checkboxes.forEach(cb => {
      if (cb.checked) {
        const price = parseInt(cb.getAttribute('data-price') || '0', 10);
        total += price;
      }
    });

    if (calcTotalDisplay) {
      if (total > 0) {
        calcTotalDisplay.innerText = `$${total.toLocaleString('es-AR')}`;
      } else {
        calcTotalDisplay.innerText = '$0';
      }
    }
  }

  checkboxes.forEach(cb => {
    cb.addEventListener('change', updateTotal);
  });

  const quoteForm = document.getElementById('quoteForm');
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let selectedServices = [];
      let total = 0;

      checkboxes.forEach(cb => {
        if (cb.checked) {
          selectedServices.push(`• ${cb.value}`);
          total += parseInt(cb.getAttribute('data-price') || '0', 10);
        }
      });

      const neighborhood = document.getElementById('userNeighborhood').value.trim();
      const bikeType = document.getElementById('bikeType').value;

      if (selectedServices.length === 0) {
        alert('Por favor selecciona al menos un servicio para cotizar.');
        return;
      }

      let message = `*Hola Rodados Río Negro!* 👋\nQuisiera solicitar un turno / presupuesto para mi bicicleta.\n\n`;
      message += `*Servicios elegidos:*\n${selectedServices.join('\n')}\n\n`;
      if (total > 0) {
        message += `*Estimado total:* $${total.toLocaleString('es-AR')}\n`;
      }
      message += `*Tipo de bici:* ${bikeType}\n`;
      message += `*Barrio / Zona:* ${neighborhood || 'Zona Sur de Córdoba'}\n\n`;
      message += `¿Tienen disponibilidad próximamente? Muchas gracias!`;

      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/5493515527260?text=${encodedMessage}`;

      window.open(whatsappUrl, '_blank');
    });
  }

  // 4. Image Modal Viewer
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImg');
  const captionText = document.getElementById('modalCaption');
  const modalClose = document.getElementById('modalClose');

  const infographicImg = document.getElementById('infographicImg');
  if (infographicImg && modal) {
    infographicImg.parentElement.addEventListener('click', () => {
      modal.style.display = 'block';
      modalImg.src = infographicImg.src;
      captionText.innerText = "Infografía Oficial - Servicio de Carga de Líquido Antipinchazos | Rodados Río Negro";
    });
  }

  // Gallery images modal zoom
  const galleryCards = document.querySelectorAll('.gallery-card');
  galleryCards.forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('.gallery-img');
      const title = card.querySelector('h4')?.innerText || '';
      if (img && modal) {
        modal.style.display = 'block';
        modalImg.src = img.src;
        captionText.innerText = title;
      }
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener('click', () => {
      modal.style.display = 'none';
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.style.display = 'none';
      }
    });
  }

});
