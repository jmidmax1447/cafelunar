/**
 * Café Lunar - Main JavaScript
 * Interactivity for moon-themed late-night café
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeroScrollFade();
  initNavbarScroll();
  initMobileNav();
  initActiveNavLink();
  initSmoothScroll();
  initFadeSections();
  initContactForm();
  initGalleryFilter();
  initFeaturedImages();
});

/**
 * Hero Overlay Scroll Fade Effect
 * Fades out the hero overlay as user scrolls down
 */
function initHeroScrollFade() {
  const heroOverlay = document.getElementById('heroOverlay');
  if (!heroOverlay) return;

  const scrollIndicator = heroOverlay.querySelector('.scroll-indicator');
  let ticking = false;

  function updateHeroOpacity() {
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;

    // Calculate opacity based on scroll position
    // Hero starts fading at 0 and is fully transparent at 80% of viewport height
    const fadeStart = 0;
    const fadeEnd = windowHeight * 0.8;

    let opacity = 1 - (scrollY - fadeStart) / (fadeEnd - fadeStart);
    opacity = Math.max(0, Math.min(1, opacity));

    heroOverlay.style.opacity = opacity;

    // Add class when fully faded for pointer-events
    if (opacity <= 0) {
      heroOverlay.classList.add('fade-out');
    } else {
      heroOverlay.classList.remove('fade-out');
    }

    // Fade scroll indicator faster
    if (scrollIndicator) {
      const indicatorOpacity = 1 - (scrollY / (windowHeight * 0.3));
      scrollIndicator.style.opacity = Math.max(0, indicatorOpacity);
    }

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateHeroOpacity);
      ticking = true;
    }
  }, { passive: true });

  // Initial call
  updateHeroOpacity();
}

/**
 * Navbar Background on Scroll
 * Adds solid background when scrolled past hero
 */
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  let ticking = false;

  function updateNavbar() {
    const scrollY = window.scrollY;
    const threshold = window.innerHeight * 0.1;

    if (scrollY > threshold) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  }, { passive: true });

  // Initial call
  updateNavbar();
}

/**
 * Mobile Navigation Toggle
 */
function initMobileNav() {
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (!navToggle || !navLinks) return;

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close menu when clicking a link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
      navToggle.classList.remove('active');
      navLinks.classList.remove('active');
    }
  });
}

/**
 * Set Active Navigation Link Based on Current Page
 */
function initActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a');

  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage) {
      link.classList.add('active');
    }
  });
}

/**
 * Smooth Scroll for Anchor Links
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const navHeight = document.querySelector('.navbar')?.offsetHeight || 70;
        const targetPosition = targetElement.offsetTop - navHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/**
 * Fade-in Sections on Scroll
 * Uses Intersection Observer for performant scroll animations
 */
function initFadeSections() {
  const fadeSections = document.querySelectorAll('.fade-section');

  if (!fadeSections.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Add staggered delay for child elements
        const cards = entry.target.querySelectorAll('.featured-card, .testimonial-card');
        cards.forEach((card, index) => {
          card.style.transitionDelay = `${index * 0.15}s`;
        });

        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeSections.forEach(section => {
    observer.observe(section);
  });

  // Also animate generic cards, menu items, and gallery items
  const animatedElements = document.querySelectorAll('.card:not(.featured-card):not(.testimonial-card), .menu-item, .gallery-item');

  if (animatedElements.length) {
    const elementObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          elementObserver.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    });

    animatedElements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      elementObserver.observe(el);
    });
  }
}

/**
 * Contact Form Handling
 */
function initContactForm() {
  const form = document.querySelector('.contact-form');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    // Basic validation
    if (!data.name || !data.email || !data.message) {
      showNotification('Please fill in all required fields.', 'error');
      return;
    }

    if (!isValidEmail(data.email)) {
      showNotification('Please enter a valid email address.', 'error');
      return;
    }

    // Simulate form submission
    console.log('Form submitted:', data);
    showNotification('Thank you for your message! We\'ll be in touch soon.', 'success');
    form.reset();
  });
}

/**
 * Email Validation Helper
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Show Notification Message
 */
function showNotification(message, type = 'info') {
  // Remove existing notifications
  const existing = document.querySelector('.notification');
  if (existing) existing.remove();

  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;

  // Styles for notification
  Object.assign(notification.style, {
    position: 'fixed',
    bottom: '2rem',
    right: '2rem',
    padding: '1rem 2rem',
    borderRadius: '8px',
    fontFamily: 'var(--font-heading)',
    fontSize: '0.9rem',
    zIndex: '9999',
    animation: 'slideIn 0.3s ease',
    backgroundColor: type === 'success' ? '#2ECC71' : type === 'error' ? '#E74C3C' : '#3498DB',
    color: '#FFFFFF'
  });

  document.body.appendChild(notification);

  // Auto-remove after 4 seconds
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 4000);
}

// Add keyframe animations for notifications
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
`;
document.head.appendChild(style);

/**
 * Featured Menu Images - Handle loading states
 */
function initFeaturedImages() {
  const featuredImages = document.querySelectorAll('.featured-image img');

  if (!featuredImages.length) return;

  featuredImages.forEach(img => {
    const placeholder = img.nextElementSibling;

    // Handle successful image load
    img.addEventListener('load', () => {
      img.style.opacity = '1';
      if (placeholder) {
        placeholder.style.opacity = '0';
      }
    });

    // Handle image load error - show placeholder
    img.addEventListener('error', () => {
      img.style.opacity = '0';
      if (placeholder) {
        placeholder.style.opacity = '0.7';
      }
    });

    // Check if image is already cached/loaded
    if (img.complete) {
      if (img.naturalHeight > 0) {
        img.style.opacity = '1';
        if (placeholder) {
          placeholder.style.opacity = '0';
        }
      } else {
        img.style.opacity = '0';
        if (placeholder) {
          placeholder.style.opacity = '0.7';
        }
      }
    }
  });
}

/**
 * Gallery Filter Functionality
 */
function initGalleryFilter() {
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryCards = document.querySelectorAll('.gallery-card');

  if (!filterBtns.length || !galleryCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      // Filter gallery items
      galleryCards.forEach(card => {
        const category = card.dataset.category;

        if (filter === 'all' || category === filter) {
          card.style.display = '';
          card.style.animation = 'fadeInUp 0.5s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/**
 * Gallery Lightbox (optional enhancement)
 */
function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img) {
        openLightbox(img.src, img.alt);
      }
    });
  });
}

function openLightbox(src, alt) {
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = `
    <div class="lightbox-content">
      <img src="${src}" alt="${alt}">
      <button class="lightbox-close">&times;</button>
    </div>
  `;

  Object.assign(lightbox.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(13, 27, 42, 0.95)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: '10000',
    cursor: 'pointer'
  });

  document.body.appendChild(lightbox);
  document.body.style.overflow = 'hidden';

  lightbox.addEventListener('click', () => {
    lightbox.remove();
    document.body.style.overflow = '';
  });
}

/**
 * Parallax effect for hero elements (optional, subtle)
 */
function initParallax() {
  const heroMoon = document.querySelector('.hero-moon');
  const heroStars = document.querySelectorAll('.hero-stars');

  if (!heroMoon) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Moon moves slower than scroll
    heroMoon.style.transform = `translateY(${scrollY * 0.3}px)`;

    // Stars move at different rates for depth
    heroStars.forEach((layer, index) => {
      const rate = 0.1 + (index * 0.05);
      layer.style.transform = `translateY(${scrollY * rate}px)`;
    });
  }, { passive: true });
}
