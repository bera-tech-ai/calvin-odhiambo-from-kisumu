const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
smoothScrollLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

const lightboxOverlay = document.createElement('div');
lightboxOverlay.className = 'lightbox-overlay';
lightboxOverlay.innerHTML = '<button class="lightbox-close">&times;</button><img class="lightbox-image" src="" alt="Enlarged image">';
document.body.appendChild(lightboxOverlay);

const lightboxImage = lightboxOverlay.querySelector('.lightbox-image');
const lightboxClose = lightboxOverlay.querySelector('.lightbox-close');

function openLightbox(src) {
  lightboxImage.src = src;
  lightboxOverlay.classList.add('active');
}

function closeLightbox() {
  lightboxOverlay.classList.remove('active');
  lightboxImage.src = '';
}

document.querySelectorAll('.gallery-image, .portfolio-image, .nature-image').forEach(img => {
  img.addEventListener('click', function() {
    openLightbox(this.src);
  });
});

lightboxClose.addEventListener('click', closeLightbox);

lightboxOverlay.addEventListener('click', function(e) {
  if (e.target === this) {
    closeLightbox();
  }
});

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape' && lightboxOverlay.classList.contains('active')) {
    closeLightbox();
  }
});

const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      message: formData.get('message')
    };
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (response.ok) {
        alert('Thank you! We will get back to you soon.');
        this.reset();
      } else {
        alert('Something went wrong. Please try again later.');
      }
    } catch (error) {
      alert('Something went wrong. Please try again later.');
    }
  });
}

const sectionsToReveal = document.querySelectorAll('section');
const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

sectionsToReveal.forEach(section => {
  sectionObserver.observe(section);
});

const header = document.querySelector('header');
if (header) {
  const headerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);
  headerObserver.observe(header);
}

module.exports = {
  openLightbox,
  closeLightbox,
  smoothScrollLinks,
  contactForm,
  sectionObserver
};