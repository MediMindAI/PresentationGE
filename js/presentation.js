// ========================================
// MediMind Presentation - Logic Code
// Extracted from presentation-standalone.html
// ========================================

// Translation data - loaded synchronously via <script src="i18n/en.js"> and <script src="i18n/ka.js">
// The i18n scripts set window.translations before this file runs
if (!window.translations) window.translations = { en: {}, ka: {} };
var translations = window.translations;

// Slide titles for sidebar
const slideTitles = [
  'MediMind',
  'Global AI Trends',
  'Structured Data',
  'Accelerating Momentum',
  'Agentic Capabilities',
  'Informed Patient',
  'Georgian Ecosystem',
  '1+4 Incentives Model',
  'Financial Sustainability',
  'FHIR AI-Native EMR',
  'What We Offer',
  'Our Solutions for Doctors',
  'Doctor Solutions Value',
  'AI Medical Chatbot',
  'Case Discussion',
  'Patient Case Hub',
  'AI Lab Analysis',
  'MediScribe \u2013 Voice to Docs',
  'MediScribe \u2013 AI Templates',
  'Hospital Command Center',
  'Patient Card & Scoring',
  'AI Patient Screening',
  'Recruitment & Consent',
  'Solutions for Patients',
  'Portal Value Proposition',
  'Telemedicine & Scheduling',
  'Health Records & Wearables',
  'Messaging, Billing & Care',
  'Solutions for Hospital Management',
  'Hospital Management Value',
  'Revenue Cycle & Claims',
  'Patient Financial Intelligence',
  'Hospital Command Center',
  'Performance Analytics',
  'Thank You'
];

// Sidebar Controller
class SidebarController {
  constructor(presentation) {
    this.presentation = presentation;
    this.sidebar = document.getElementById('slidesSidebar');
    this.slidesContainer = document.getElementById('sidebarSlides');
    this.toggleBtn = document.getElementById('sidebarToggle');
    this.openBtn = document.getElementById('sidebarOpenBtn');
    this.countEl = document.getElementById('sidebarCount');

    this.init();
  }

  init() {
    // Set slide count badge
    if (this.countEl) {
      this.countEl.textContent = this.presentation.totalSlides;
    }

    // Generate slide thumbnails
    this.generateSlideThumbs();

    // Event listeners
    this.toggleBtn.addEventListener('click', () => this.close());
    this.openBtn.addEventListener('click', () => this.open());

    // Keyboard shortcut: 'S' to toggle sidebar
    document.addEventListener('keydown', (e) => {
      if (e.key === 's' || e.key === 'S') {
        if (!e.ctrlKey && !e.metaKey) {
          e.preventDefault();
          this.toggle();
        }
      }
    });

    // Click on presentation body closes sidebar
    const presentationEl = document.getElementById('presentation');
    if (presentationEl) {
      presentationEl.addEventListener('click', () => this.close());
    }

    // Sidebar starts closed - click button or press 'S' to open
  }

  generateSlideThumbs() {
    // Calculate scale factor based on sidebar thumbnail width vs actual viewport
    const thumbWidth = 260; // usable width inside sidebar (280 - padding)
    this._updateThumbScale(thumbWidth);

    const fragment = document.createDocumentFragment();

    for (let i = 0; i < this.presentation.totalSlides; i++) {
      const thumb = document.createElement('div');
      thumb.className = 'slide-thumb' + (i === 0 ? ' active' : '');

      // Preview container (16:9)
      const preview = document.createElement('div');
      preview.className = 'slide-thumb-preview';

      // Number badge overlay
      const badge = document.createElement('span');
      badge.className = 'slide-thumb-number';
      badge.textContent = i + 1;
      preview.appendChild(badge);

      // Inner container at full viewport size, scaled down via CSS
      const inner = document.createElement('div');
      inner.className = 'slide-thumb-preview-inner';

      // Clone slide content into thumbnail
      const slide = this.presentation.slides[i];
      if (slide) {
        const clone = slide.cloneNode(true);
        // Override slide's default hidden state (opacity:0, visibility:hidden)
        clone.style.opacity = '1';
        clone.style.visibility = 'visible';
        clone.style.position = 'relative';
        clone.style.width = '100%';
        clone.style.height = '100%';
        // Reduce slide padding so content fills more of the preview
        clone.style.padding = '20px';
        clone.classList.remove('active');
        clone.removeAttribute('id');
        inner.appendChild(clone);
      }

      preview.appendChild(inner);
      thumb.appendChild(preview);

      // Title text below preview
      const title = document.createElement('div');
      title.className = 'slide-thumb-title';
      title.textContent = slideTitles[i] || 'Slide ' + (i + 1);
      thumb.appendChild(title);

      thumb.addEventListener('click', () => {
        this.presentation.goTo(i);
      });

      fragment.appendChild(thumb);
    }

    this.slidesContainer.appendChild(fragment);

    // Listen for resize to update scale
    window.addEventListener('resize', () => {
      this._updateThumbScale(thumbWidth);
    });
  }

  _updateThumbScale(thumbWidth) {
    const sourceWidth = window.innerWidth;
    const sourceHeight = window.innerHeight;
    const scale = thumbWidth / sourceWidth;

    document.documentElement.style.setProperty('--thumb-source-width', sourceWidth + 'px');
    document.documentElement.style.setProperty('--thumb-source-height', sourceHeight + 'px');
    document.documentElement.style.setProperty('--thumb-scale', scale);
  }

  updateActiveTumb(index) {
    const thumbs = this.slidesContainer.querySelectorAll('.slide-thumb');
    thumbs.forEach((thumb, i) => {
      thumb.classList.toggle('active', i === index);
    });

    // Scroll active thumb into view
    const activeThumb = thumbs[index];
    if (activeThumb) {
      activeThumb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  toggle() {
    if (document.body.classList.contains('sidebar-open')) {
      this.close();
    } else {
      this.open();
    }
  }

  open() {
    document.body.classList.add('sidebar-open');
  }

  close() {
    document.body.classList.remove('sidebar-open');
  }
}

// Presentation Controller
class Presentation {
  constructor() {
    // Exclude hidden slides from the presentation
    this.slides = document.querySelectorAll('.slide:not(.slide-hidden)');
    this.currentSlide = 0;
    this.totalSlides = this.slides.length;

    this.prevBtn = document.getElementById('prevBtn');
    this.nextBtn = document.getElementById('nextBtn');
    this.currentSlideEl = document.getElementById('currentSlide');
    this.totalSlidesEl = document.getElementById('totalSlides');
    this.progressDotsContainer = document.querySelector('.progress-dots');

    // New elements
    this.progressBarFill = document.getElementById('progressBarFill');
    this.currentSlideNum = document.getElementById('currentSlideNum');
    this.totalSlidesNum = document.getElementById('totalSlidesNum');
    this.keyboardHints = document.getElementById('keyboardHints');

    this.sidebarController = null;

    this.init();
  }

  init() {
    // Set total slides
    this.totalSlidesEl.textContent = this.totalSlides;
    this.totalSlidesNum.textContent = this.totalSlides;

    // Generate progress dots
    this.generateProgressDots();

    // Initialize sidebar
    this.sidebarController = new SidebarController(this);

    // Add event listeners
    this.prevBtn.addEventListener('click', () => this.prev());
    this.nextBtn.addEventListener('click', () => this.next());

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        this.next();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        this.prev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        this.goTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        this.goTo(this.totalSlides - 1);
      } else if (e.key === 'f' || e.key === 'F') {
        // Fullscreen toggle
        if (!e.ctrlKey && !e.metaKey) {
          e.preventDefault();
          this.toggleFullscreen();
        }
      } else if (e.key === 'Escape' && document.fullscreenElement) {
        // Exit fullscreen handled by browser
      }
    });

    // Touch/swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    document.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    });

    document.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      this.handleSwipe();
    });

    this.handleSwipe = () => {
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          this.next();
        } else {
          this.prev();
        }
      }
    };

    // Hide keyboard hints after 5 seconds
    setTimeout(() => {
      if (this.keyboardHints) {
        this.keyboardHints.classList.add('hidden');
      }
    }, 5000);

    // Initial state
    this.updateUI();
  }

  toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.log('Fullscreen error:', err);
      });
    } else {
      document.exitFullscreen();
    }
  }

  generateProgressDots() {
    for (let i = 0; i < this.totalSlides; i++) {
      const dot = document.createElement('div');
      dot.className = 'progress-dot' + (i === 0 ? ' active' : '');
      dot.addEventListener('click', () => this.goTo(i));
      this.progressDotsContainer.appendChild(dot);
    }
  }

  goTo(index) {
    if (index < 0 || index >= this.totalSlides) return;

    // Remove active class from current slide
    this.slides[this.currentSlide].classList.remove('active');

    // Update current slide
    this.currentSlide = index;

    // Add active class to new slide
    this.slides[this.currentSlide].classList.add('active');

    this.updateUI();
  }

  next() {
    if (this.currentSlide < this.totalSlides - 1) {
      this.goTo(this.currentSlide + 1);
    }
  }

  prev() {
    if (this.currentSlide > 0) {
      this.goTo(this.currentSlide - 1);
    }
  }

  updateUI() {
    // Update counter
    this.currentSlideEl.textContent = this.currentSlide + 1;
    this.currentSlideNum.textContent = this.currentSlide + 1;

    // Update progress bar
    const progress = ((this.currentSlide + 1) / this.totalSlides) * 100;
    this.progressBarFill.style.width = progress + '%';

    // Update progress dots
    const dots = this.progressDotsContainer.querySelectorAll('.progress-dot');
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === this.currentSlide);
    });

    // Update sidebar
    if (this.sidebarController) {
      this.sidebarController.updateActiveTumb(this.currentSlide);
    }

    // Update button states
    this.prevBtn.style.opacity = this.currentSlide === 0 ? '0.3' : '1';
    this.nextBtn.style.opacity = this.currentSlide === this.totalSlides - 1 ? '0.3' : '1';
  }
}

// ========================================
// Gallery Carousel Logic
// ========================================
function initGalleries() {
  document.querySelectorAll('.feature-gallery-container').forEach(container => {
    const track = container.querySelector('.feature-gallery-track');
    const images = track.querySelectorAll('.feature-gallery-image');
    const dotsContainer = container.querySelector('.feature-gallery-dots');
    const counter = container.querySelector('.feature-gallery-counter');
    const total = images.length;

    // Create dots
    if (dotsContainer) {
      for (let i = 0; i < total; i++) {
        const dot = document.createElement('div');
        dot.className = 'feature-gallery-dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => galleryGoTo(container, i));
        dotsContainer.appendChild(dot);
      }
    }

    // Store state
    container._galleryIndex = 0;
    container._galleryTotal = total;
  });
}

function galleryGoTo(container, index) {
  const track = container.querySelector('.feature-gallery-track');
  const total = container._galleryTotal;
  if (index < 0 || index >= total) return;
  container._galleryIndex = index;
  track.style.transform = `translateX(-${index * 100}%)`;
  updateGalleryState(container);
}

function galleryNext(btn) {
  const container = btn.closest('.feature-gallery-container');
  const next = container._galleryIndex + 1;
  if (next < container._galleryTotal) galleryGoTo(container, next);
}

function galleryPrev(btn) {
  const container = btn.closest('.feature-gallery-container');
  const prev = container._galleryIndex - 1;
  if (prev >= 0) galleryGoTo(container, prev);
}

function updateGalleryState(container) {
  const index = container._galleryIndex;
  const total = container._galleryTotal;

  // Update dots
  container.querySelectorAll('.feature-gallery-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });

  // Update counter
  const counter = container.querySelector('.feature-gallery-counter');
  if (counter) counter.textContent = `${index + 1} / ${total}`;

  // Update nav button visibility
  const prev = container.querySelector('.feature-gallery-nav.prev');
  const next = container.querySelector('.feature-gallery-nav.next');
  if (prev) prev.style.opacity = index === 0 ? '0.3' : '1';
  if (next) next.style.opacity = index === total - 1 ? '0.3' : '1';
}

// ========================================
// Language Translation System
// ========================================

let currentLang = localStorage.getItem('presentationLang') || 'en';

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('presentationLang', lang);

  // Set language attribute on body for CSS scaling
  document.body.dataset.lang = lang;

  // Update button states
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // Update all translatable elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const text = translations[lang][key];
    if (text) {
      if (el.dataset.i18nHtml === 'true') {
        el.innerHTML = text;
      } else {
        el.textContent = text;
      }
    }
  });
}

// Initialize presentation
document.addEventListener('DOMContentLoaded', () => {
  new Presentation();
  initGalleries();

  // Wire up language toggle buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  // Initialize language from localStorage
  setLanguage(currentLang);

  // ========================================
  // Feature: Draggable Cards (snap-back) — Global
  // ========================================
  function makeDraggable(card) {
    // Strip fill-mode animations so inline transforms aren't blocked
    card.addEventListener('animationend', function handler() {
      card.style.animation = 'none';
      card.removeEventListener('animationend', handler);
    });

    let startX, startY, isDragging = false;

    function onStart(e) {
      e.preventDefault();
      e.stopPropagation();
      isDragging = true;
      card.style.animation = 'none';
      const pos = e.touches ? e.touches[0] : e;
      startX = pos.clientX;
      startY = pos.clientY;
      card.style.transition = 'none';
      card.style.zIndex = '100';
      card.style.transform = 'scale(1.05)';
      card.style.boxShadow = '0 12px 40px rgba(20,184,166,0.25)';
    }

    function onMove(e) {
      if (!isDragging) return;
      e.preventDefault();
      const pos = e.touches ? e.touches[0] : e;
      const dx = pos.clientX - startX;
      const dy = pos.clientY - startY;
      const rotate = dx * 0.08;
      card.style.transform = `translate(${dx}px, ${dy}px) rotate(${rotate}deg) scale(1.05)`;
    }

    function onEnd() {
      if (!isDragging) return;
      isDragging = false;
      card.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.4s ease';
      card.style.transform = 'translate(0, 0) rotate(0deg) scale(1)';
      card.style.boxShadow = '';
      card.style.zIndex = '';
      setTimeout(() => {
        if (!isDragging) {
          card.style.transition = '';
          card.style.transform = '';
        }
      }, 550);
    }

    card.addEventListener('mousedown', onStart);
    card.addEventListener('touchstart', onStart, { passive: false });
    document.addEventListener('mousemove', onMove);
    document.addEventListener('touchmove', onMove, { passive: false });
    document.addEventListener('mouseup', onEnd);
    document.addEventListener('touchend', onEnd);
  }

  // Apply drag to all card-like elements across every slide
  document.querySelectorAll([
    '.nucleus-pillar',
    '.card',
    '.mini-card',
    '.output-card',
    '.dash-card',
    '.quote-box',
    '.reality-card',
    '.competitive-card',
    '.ai-native-card',
    '.timeline-item',
    '.orbital-item',
    '.aspect-card',
    '.offer-card',
    '.vp-card'
  ].join(', ')).forEach(makeDraggable);

  // ========================================
  // Feature: Interactive Hub Circle
  // ========================================
  const hub = document.querySelector('.nucleus-hub');
  if (hub) {
    // Hover: speed up rings and brighten glow
    hub.addEventListener('mouseenter', () => {
      const ring1 = hub.querySelector('.nucleus-hub-ring-1');
      const ring2 = hub.querySelector('.nucleus-hub-ring-2');
      const glow = hub.querySelector('.nucleus-hub-glow');
      const orbit = hub.querySelector('.nucleus-orbit-track');
      if (ring1) ring1.style.animationDuration = '5s';
      if (ring2) ring2.style.animationDuration = '4s';
      if (glow) glow.style.opacity = '1';
      if (orbit) orbit.style.animationDuration = '8s';
    });

    hub.addEventListener('mouseleave', () => {
      const ring1 = hub.querySelector('.nucleus-hub-ring-1');
      const ring2 = hub.querySelector('.nucleus-hub-ring-2');
      const glow = hub.querySelector('.nucleus-hub-glow');
      const orbit = hub.querySelector('.nucleus-orbit-track');
      if (ring1) ring1.style.animationDuration = '';
      if (ring2) ring2.style.animationDuration = '';
      if (glow) glow.style.opacity = '';
      if (orbit) orbit.style.animationDuration = '';
    });

    // Click: shockwave burst
    hub.addEventListener('click', () => {
      const ring = document.createElement('div');
      Object.assign(ring.style, {
        position: 'absolute', top: '50%', left: '50%',
        width: '10px', height: '10px',
        borderRadius: '50%',
        border: '2px solid var(--accent-teal)',
        transform: 'translate(-50%, -50%) scale(1)',
        opacity: '1', pointerEvents: 'none', zIndex: '20',
        transition: 'transform 0.8s ease-out, opacity 0.8s ease-out'
      });
      hub.appendChild(ring);

      requestAnimationFrame(() => {
        ring.style.transform = 'translate(-50%, -50%) scale(18)';
        ring.style.opacity = '0';
      });

      // Flash the core
      const core = hub.querySelector('.nucleus-hub-core');
      if (core) {
        core.style.transition = 'box-shadow 0.15s ease';
        core.style.boxShadow = '0 0 60px rgba(20,184,166,0.7), inset 0 0 30px rgba(75,180,230,0.5)';
        setTimeout(() => { core.style.boxShadow = ''; core.style.transition = ''; }, 400);
      }

      // Clean up ring
      setTimeout(() => ring.remove(), 900);
    });
  }
});
