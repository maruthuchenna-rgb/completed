/* ===== AgroVerde Global Javascript ===== */

document.addEventListener('DOMContentLoaded', () => {
  // Page load transition
  document.body.style.opacity = '0';
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);

  /* ===== LOADER ===== */
  const loader = document.getElementById('loader');
  if (loader) {
    const hideLoader = () => { loader.classList.add('hidden'); setTimeout(() => loader.remove(), 600); };
    window.addEventListener('load', () => { setTimeout(hideLoader, 400); });
    if (document.readyState === 'complete') { setTimeout(hideLoader, 300); }
    setTimeout(hideLoader, 2500);
  }

  /* ===== CUSTOM CURSOR ===== */
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  
  if (dot && ring) {
    let mx = 0, my = 0, rx = 0, ry = 0;
    
    document.addEventListener('mousemove', e => {
      mx = e.clientX;
      my = e.clientY;
    });

    const animCursor = () => {
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';
      
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      
      requestAnimationFrame(animCursor);
    };
    requestAnimationFrame(animCursor);

    // Hover interactive scaling
    const hoverables = 'a, button, .feature-card, .blog-card, .service-item, .faq-header, .filter-tab, .social-link, .why-card, .crop-card, .process-step, .hblog-card, .gm-item';
    document.body.addEventListener('mouseenter', e => {
      if (e.target.matches && e.target.matches(hoverables)) {
        ring.style.transform = 'translate(-50%, -50%) scale(1.8)';
        ring.style.borderColor = 'var(--gold)';
        ring.style.backgroundColor = 'rgba(245, 166, 35, 0.08)';
      }
    }, true);

    document.body.addEventListener('mouseleave', e => {
      if (e.target.matches && e.target.matches(hoverables)) {
        ring.style.transform = 'translate(-50%, -50%) scale(1)';
        ring.style.borderColor = 'var(--green-light)';
        ring.style.backgroundColor = 'transparent';
      }
    }, true);
  }

  /* ===== FLOATING BACKGROUND PARTICLES ===== */
  const pContainer = document.getElementById('particles');
  if (pContainer) {
    const colors = ['#2d7a36', '#4caf50', '#f5a623', '#1a4a1f', '#8aa48e'];
    const count = 22;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const size = Math.random() * 50 + 20; // 20px to 70px
      p.style.cssText = `
        width: ${size}px; height: ${size}px;
        left: ${Math.random() * 100}%;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        animation-duration: ${Math.random() * 18 + 12}s;
        animation-delay: ${Math.random() * -18}s;
      `;
      pContainer.appendChild(p);
    }
  }

  /* ===== NAVBAR SCROLL EFFECT ===== */
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  
  window.addEventListener('scroll', () => {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }
    if (backToTop) {
      backToTop.classList.toggle('show', window.scrollY > 400);
    }
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ===== MOBILE HAMBURGER MENU ===== */
  const ham = document.getElementById('hamburger');
  const mob = document.getElementById('mobileMenu');
  const ov = document.getElementById('mobileOverlay');

  const toggleMenu = (open) => {
    if (ham && mob && ov) {
      ham.classList.toggle('active', open);
      mob.classList.toggle('open', open);
      ov.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    }
  };

  if (ham) ham.addEventListener('click', () => toggleMenu(!mob.classList.contains('open')));
  if (ov) ov.addEventListener('click', () => toggleMenu(false));
  if (mob) {
    mob.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', (e) => {
        // Close menu before navigation
        toggleMenu(false);
        // Let the link navigate normally (don't preventDefault)
      });
    });
  }

  /* ===== INTERSECTION OBSERVER FOR REVEALS & COUNTERS ===== */
  const revealEls = document.querySelectorAll('.reveal');
  
  const animateCount = (el, target) => {
    let start = 0;
    const dur = 2000; // 2 seconds
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / dur, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // Cubic out
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString();
      }
    };
    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          
          // Animate existing about-page progress bars
          entry.target.querySelectorAll('.prog-fill').forEach(bar => {
            bar.style.width = bar.dataset.width + '%';
          });

          // Animate why-us skill bars (CSS custom property approach)
           entry.target.querySelectorAll('.why-bar span[data-w]').forEach(span => {
             span.style.width = span.dataset.w;
           });
 
           entry.target.querySelectorAll('.harvest-card__bar span[data-w]').forEach(span => {
             span.style.width = span.dataset.w;
           });
 
           // Also handle if the why-card itself is the entry target
          const whyBar = entry.target.querySelector('.why-bar span[data-w]');
          if (whyBar) whyBar.style.width = whyBar.dataset.w;
          
          // Animate numbers
          entry.target.querySelectorAll('.ci-num[data-count], .stat-num[data-count]').forEach(num => {
            if (!num.classList.contains('counted')) {
              num.classList.add('counted');
              animateCount(num, +num.dataset.count);
            }
          });
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(el => observer.observe(el));
  } else {
    // Fallback if IntersectionObserver not supported
    revealEls.forEach(el => {
      el.classList.add('visible');
      el.querySelectorAll('.prog-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
      el.querySelectorAll('.ci-num[data-count], .stat-num[data-count]').forEach(num => {
        num.textContent = num.dataset.count;
      });
    });
  }

  /* ===== TIMELINE ITEMS — ALTERNATING SLIDE-IN ===== */
  const tlItems = document.querySelectorAll('.tl-item');
  if (tlItems.length && 'IntersectionObserver' in window) {
    const tlObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          tlObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });
    tlItems.forEach(item => tlObserver.observe(item));
  } else {
    tlItems.forEach(item => item.classList.add('visible'));
  }


  // Double trigger for About progress bars specifically (helps if page is half-scrolled)
  const progressSec = document.querySelector('.about-progress');
  if (progressSec && 'IntersectionObserver' in window) {
    const progressObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        progressSec.querySelectorAll('.prog-fill').forEach(bar => {
          bar.style.width = bar.dataset.width + '%';
        });
      }
    }, { threshold: 0.2 });
    progressObserver.observe(progressSec);
  }

  /* ===== FORM SUBMISSIONS ===== */
  // Newsletter Form
  const newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(form => {
    const btn = form.querySelector('button');
    const input = form.querySelector('input');
    if (!btn || !input) return;
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (val === '' || !val.includes('@')) {
        input.style.borderColor = '#ef4444';
        input.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.18)';
        if (val === '') {
          input.setAttribute('required', '');
          input.reportValidity();
          input.placeholder = '⚠ Email is required';
        } else {
          input.placeholder = '⚠ Please add @';
        }
        setTimeout(() => {
          input.style.borderColor = 'rgba(255,255,255,0.15)';
          input.style.boxShadow = 'none';
          input.placeholder = 'Your email address';
        }, 2500);
        return;
      }
      btn.textContent = '✓';
      btn.style.background = '#27ae60';
      input.value = '';
      setTimeout(() => {
        window.location.href = './404.html';
      }, 300);
    });
    input.addEventListener('input', function() {
      if (this.value.trim().includes('@')) {
        this.style.borderColor = 'rgba(255,255,255,0.15)';
        this.style.boxShadow = 'none';
        this.placeholder = 'Your email address';
      }
    });
  });

  // Contact Form Micro-interaction
   const contactForm = document.querySelector('.contact-form-box');
   if (contactForm) {
     const submitBtn = document.getElementById('formBtn');
     if (submitBtn) {
       submitBtn.addEventListener('click', (e) => {
         e.preventDefault();
         const requiredFields = contactForm.querySelectorAll('input[required], textarea[required]');
         for (const field of requiredFields) {
           if (field.value.trim() === '') { field.reportValidity(); field.focus(); return; }
         }
        const interestSelect = contactForm.querySelector('select');
        if (interestSelect && !interestSelect.value) { interestSelect.reportValidity(); return; }
        submitBtn.innerHTML = '✅ Sent Successfully!';
        submitBtn.style.background = 'linear-gradient(135deg, #27ae60, #1e8449)';
        Array.from(contactForm.elements).forEach(el => { if (el.tagName !== 'SELECT') el.value = ''; });
        if (interestSelect) interestSelect.selectedIndex = 0;
         setTimeout(() => {
           submitBtn.innerHTML = '<span>Send Message</span> 🌿';
           submitBtn.style.background = '';
         }, 3000);
       });
     }
   }

  /* ===== 3D CARD TILT EFFECT ===== */
  const tiltCards = document.querySelectorAll('.feature-card, .blog-card, .why-card, .crop-card, .hblog-card, .svc-card, .spotlight-card, .pulse-card, .editors-card, .harvest-card, .cmd-card, .weather-card');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      
      // Dynamic 3D tilt calculation
      card.style.transform = `translateY(-10px) rotateX(${-y * 12}deg) rotateY(${x * 12}deg)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ===== HOME HERO SLIDER ===== */
  const slider = document.querySelector('.ag-slider');
  if (slider) {
    const slides = slider.querySelectorAll('.ag-slide');
    const prevBtn = slider.querySelector('.ag-slider-btn--prev');
    const nextBtn = slider.querySelector('.ag-slider-btn--next');
    const indicators = slider.querySelectorAll('.ag-indicator');
    let currentIndex = 0;
    let slideInterval;

    const showSlide = (index) => {
      slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
      });
      indicators.forEach((indicator, i) => {
        indicator.classList.toggle('active', i === index);
      });
      currentIndex = index;
    };

    const nextSlide = () => {
      let index = currentIndex + 1;
      if (index >= slides.length) index = 0;
      showSlide(index);
    };

    const prevSlide = () => {
      let index = currentIndex - 1;
      if (index < 0) index = slides.length - 1;
      showSlide(index);
    };

    if (nextBtn) nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      nextSlide();
      resetInterval();
    });

    if (prevBtn) prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      prevSlide();
      resetInterval();
    });

    indicators.forEach((indicator, i) => {
      indicator.addEventListener('click', (e) => {
        e.stopPropagation();
        showSlide(i);
        resetInterval();
      });
    });

    const startInterval = () => {
      slideInterval = setInterval(nextSlide, 5000); // auto-slide every 5 seconds
    };

    const resetInterval = () => {
      clearInterval(slideInterval);
      startInterval();
    };

    startInterval();
  }

  /* ===== DASHBOARD DYNAMIC NAVIGATION & EVENT LISTENERS ===== */
  const dbMenuLinks = document.querySelectorAll('.db-menu-item a');
  dbMenuLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const li = link.closest('.db-menu-item');
      if (li && li.hasAttribute('data-target')) {
        const targetId = li.getAttribute('data-target');
        e.preventDefault();
        if (typeof dbSwitchPage === 'function') {
          dbSwitchPage(targetId);
        }
      }
    });
  });

  const dbToggleBtn = document.getElementById('sidebarToggle');
  const dbOverlay = document.getElementById('sidebarOverlay');
  if (dbToggleBtn) {
    dbToggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (typeof dbToggleSidebar === 'function') {
        dbToggleSidebar();
      }
    });
  }
  if (dbOverlay) {
    dbOverlay.addEventListener('click', (e) => {
      e.preventDefault();
      if (typeof dbCloseSidebar === 'function') {
        dbCloseSidebar();
      }
    });
  }
});

