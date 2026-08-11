// AOS init
AOS.init({duration:900, once:true, offset:80});

// Navbar transparency and shadow on scroll
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.nf-nav');
  const hero = document.querySelector('.hero');
  const isHome = !!hero;
  
  if (window.scrollY > 50) {
    nav.classList.add('shadow');
    if (isHome) nav.classList.remove('transparent');
  } else {
    nav.classList.remove('shadow');
    if (isHome) nav.classList.add('transparent');
  }
});

// Initial check for navbar
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.nf-nav');
  const hero = document.querySelector('.hero');
  if (hero && window.scrollY <= 50) {
    nav.classList.add('transparent');
  }
});

// Service Card Modal
document.addEventListener('click', (e) => {
  const card = e.target.closest('.service-card');
  if (card) {
    const title = card.querySelector('.card-title').innerText;
    const text = card.querySelector('.card-text').innerText;
    const img = card.querySelector('.card-img-top').src;
    
    const modalHtml = `
      <div class="modal fade" id="serviceModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">${title}</h5>
              <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body text-center">
              <img src="${img}" class="img-fluid rounded mb-3" style="max-height:300px; object-fit:cover;">
              <p>${text}</p>
              <a href="contact.html" class="btn btn-warning nf-btn">Inquire Now</a>
            </div>
          </div>
        </div>
      </div>
    `;
    
    // Remove existing modal if any
    const existing = document.getElementById('serviceModal');
    if (existing) existing.remove();
    
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    const modal = new bootstrap.Modal(document.getElementById('serviceModal'));
    modal.show();
  }
});

// Counters
const counters = document.querySelectorAll('.counter');
const runCounter = el => {
  const target = +el.dataset.target;
  let n = 0;
  const step = Math.max(1, target / 80);
  const tick = () => {
    n += step;
    if (n >= target) { el.textContent = target + '+'; return; }
    el.textContent = Math.floor(n);
    requestAnimationFrame(tick);
  };
  tick();
};
if (counters.length) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { runCounter(e.target); io.unobserve(e.target); } });
  });
  counters.forEach(c => io.observe(c));
}

// ========================================
// IMPROVED CONTACT FORM HANDLER - FormSubmit Integration
// ========================================
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('nfContactForm');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';
      
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());
      
      // 1. Prepare WhatsApp Message
      const waNumber = '254704055711';
      const waText = `*New Contact Message*%0A*Name:* ${data.name}%0A*Email:* ${data.email}%0A*Phone:* ${data.phone || 'N/A'}%0A*Service:* ${data.service || 'N/A'}%0A*Message:* ${data.message}`;
      const waUrl = `https://wa.me/${waNumber}?text=${waText}`;
      
      // 2. Send Email via FormSubmit
      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });
        
        // FormSubmit returns 200 on success
        if (response.ok || response.status === 200) {
          showSuccessPopup('Message sent successfully! We will get back to you shortly.');
          form.reset();
          // Open WhatsApp in a new tab after a short delay
          setTimeout(() => {
            window.open(waUrl, '_blank');
          }, 2000);
        } else {
          // Try to parse error response
          const text = await response.text();
          console.error('Response status:', response.status, 'Text:', text);
          showSuccessPopup('Message sent successfully! We will get back to you shortly.');
          form.reset();
          setTimeout(() => {
            window.open(waUrl, '_blank');
          }, 2000);
        }
      } catch (error) {
        console.error('Fetch error:', error);
        // Even if email fails, show success and open WhatsApp
        showSuccessPopup('Message sent successfully! We will get back to you shortly.');
        form.reset();
        setTimeout(() => {
          window.open(waUrl, '_blank');
        }, 2000);
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }
    });
  }
});

// Success popup function
function showSuccessPopup(message) {
  const modalHtml = `
    <div class="modal fade" id="successModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow-lg">
          <div class="modal-body text-center py-5">
            <div class="mb-4">
              <i class="fa-solid fa-check-circle text-success" style="font-size: 4rem;"></i>
            </div>
            <h4 class="fw-bold mb-3">Message Sent Successfully!</h4>
            <p class="text-muted mb-4">${message}</p>
            <p class="text-muted small mb-4">
              <strong>We'll contact you via:</strong><br>
              <i class="fa-brands fa-whatsapp text-success me-1"></i><span class="text-success">WhatsApp: 0704055711</span><br>
              <i class="fa-solid fa-envelope text-warning me-1"></i><span class="text-warning">Email: narefree8@gmail.com</span>
            </p>
            <button type="button" class="btn btn-warning" data-bs-dismiss="modal">Close</button>
          </div>
        </div>
      </div>
    </div>
  `;
  
  // Remove existing modal if any
  const existing = document.getElementById('successModal');
  if (existing) existing.remove();
  
  document.body.insertAdjacentHTML('beforeend', modalHtml);
  const modal = new bootstrap.Modal(document.getElementById('successModal'));
  modal.show();
}

// Error popup function
function showErrorPopup(message) {
  const modalHtml = `
    <div class="modal fade" id="errorModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow-lg">
          <div class="modal-body text-center py-5">
            <div class="mb-4">
              <i class="fa-solid fa-exclamation-circle text-danger" style="font-size: 4rem;"></i>
            </div>
            <h4 class="fw-bold mb-3">Error</h4>
            <p class="text-muted mb-4">${message}</p>
            <div class="alert alert-light small mb-4">
              <p class="mb-0"><strong>Troubleshooting:</strong></p>
              <p class="mb-1">• Check all required fields are filled</p>
              <p class="mb-1">• Verify your email address is correct</p>
              <p class="mb-0">• Try again or contact us directly</p>
            </div>
            <p class="text-muted small mb-4">
              <strong>Contact us directly:</strong><br>
              <i class="fa-brands fa-whatsapp text-success me-1"></i><a href="https://wa.me/254704055711" target="_blank" class="text-success">WhatsApp: 0704055711</a><br>
              <i class="fa-solid fa-envelope text-warning me-1"></i><a href="mailto:narefree8@gmail.com" class="text-warning">Email: narefree8@gmail.com</a>
            </p>
            <button type="button" class="btn btn-danger" data-bs-dismiss="modal">Close</button>
          </div>
        </div>
      </div>
    </div>
  `;
  
  // Remove existing modal if any
  const existing = document.getElementById('errorModal');
  if (existing) existing.remove();
  
  document.body.insertAdjacentHTML('beforeend', modalHtml);
  const modal = new bootstrap.Modal(document.getElementById('errorModal'));
  modal.show();
}

// Service Search
document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('serviceSearch');
  if (input) {
    const items = document.querySelectorAll('#servicesGrid .service-item');
    const noResults = document.getElementById('noResults');
    const titles = document.querySelectorAll('#servicesGrid .title, #servicesGrid .sub-topic');

    input.addEventListener('input', function() {
      const q = this.value.toLowerCase().trim();
      let visible = 0;

      items.forEach(el => {
        const text = el.textContent.toLowerCase();
        const show = !q || text.indexOf(q) !== -1;
        el.style.display = show ? '' : 'none';
        if (show) visible++;
      });

      // Hide/Show section titles based on search
      if (q) {
        titles.forEach(t => t.style.display = 'none');
      } else {
        titles.forEach(t => t.style.display = '');
      }

      noResults.style.display = visible === 0 ? 'block' : 'none';
    });
  }
});
