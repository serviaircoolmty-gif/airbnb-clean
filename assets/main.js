/* ==========================================================================
   AIRBNB CLEAN - INTERACTIVIDAD GENERAL (MAIN.JS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. BARRA DE PROGRESO DE SCROLL
  const scrollProgress = document.getElementById('scrollProgress');
  if (scrollProgress) {
    window.addEventListener('scroll', () => {
      const h = document.documentElement;
      const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      scrollProgress.style.width = pct + '%';
    });
  }

  // 2. EFECTO DE SOMBRA EN NAVBAR AL HACER SCROLL
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  // 3. MENÚ DE NAVEGACIÓN MÓVIL
  const mobileOpen = document.getElementById('mobileOpen');
  const mobileClose = document.getElementById('mobileClose');
  const mobileNav = document.getElementById('mobileNav');

  if (mobileOpen && mobileClose && mobileNav) {
    mobileOpen.addEventListener('click', () => {
      mobileNav.classList.add('open');
      document.body.style.overflow = 'hidden';
    });

    const closeMobile = () => {
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    };

    mobileClose.addEventListener('click', closeMobile);

    const mobileLinks = mobileNav.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', closeMobile);
    });
  }

  // 4. ANIMACIONES AL HACER SCROLL (REVEAL)
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  // 5. GENERAR ESTRELLAS PARA SECCIONES NOCTURNAS / BENTO STARS
  const starsContainers = document.querySelectorAll('.night-stars');
  starsContainers.forEach(container => {
    const isMini = container.classList.contains('mini');
    const starCount = isMini ? 25 : 55;
    for (let i = 0; i < starCount; i++) {
      const star = document.createElement('div');
      star.className = 'night-star';
      star.style.left = Math.random() * 100 + '%';
      star.style.top = Math.random() * 100 + '%';
      star.style.setProperty('--dur', (2 + Math.random() * 4) + 's');
      star.style.animationDelay = Math.random() * 4 + 's';
      star.style.width = (1 + Math.random() * 2) + 'px';
      star.style.height = star.style.width;
      container.appendChild(star);
    }
  });

  // 6. DETECTAR PÁGINA ACTIVA EN NAVBAR
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav a');
  navLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (linkPath === currentPath || (currentPath === 'index.html' && linkPath === '#') || (currentPath === '' && linkPath === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // 7. CONTROL DE PESTAÑAS (TABS) EN SERVICIOS.HTML
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  if (tabButtons.length > 0 && tabContents.length > 0) {
    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');
        
        tabButtons.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        
        btn.classList.add('active');
        const targetContent = document.getElementById(targetTab);
        if (targetContent) {
          targetContent.classList.add('active');
        }
      });
    });
  }

  // 8. PARALLAX SUAVE EN LOS ORBES DE GLOW
  const orbs = document.querySelectorAll('.glow-orb');
  if (orbs.length > 0) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      orbs.forEach((orb, index) => {
        const speed = (index + 1) * 0.08;
        orb.style.transform = `translateY(${scrollY * speed}px)`;
      });
    });
  }

  // 9. MANEJADOR DEL FORMULARIO DE CONTACTO A WHATSAPP
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const phone = document.getElementById('contactPhone').value.trim();
      const message = document.getElementById('contactMessage').value.trim();

      if (!name || !phone || !message) {
        alert('Por favor, completa los campos requeridos (Nombre, Teléfono y Mensaje).');
        return;
      }

      const formattedMessage = `Hola, mi nombre es *${name}*. Te escribo desde la página web de *Airbnb Clean*.\n\n` +
                               `*Mis datos de contacto:*\n` +
                               `- 📱 Teléfono: ${phone}\n` +
                               `- ✉️ Correo: ${email || 'No proporcionado'}\n\n` +
                               `*Mensaje:*\n${message}`;

      const whatsappNumber = '528182003017';
      const encodedText = encodeURIComponent(formattedMessage);
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

      window.open(whatsappUrl, '_blank');
    });
  }
});
