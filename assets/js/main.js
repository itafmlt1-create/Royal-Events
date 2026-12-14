/* ==========================================================================
   ROYAL EVENTS — INTERACTIVE JAVASCRIPT
   Sticky Glass Navbar, Hero Background Slider, Gallery Filters, Lightbox,
   FAQ Accordion, Scroll Reveal, Animated Counters & Direct WhatsApp Booking
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '923069091818';

  /* ------------------------------------------------------------------------
     1. STICKY NAVBAR & ACTIVE SECTION HIGHLIGHT
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links-desktop a');
  const sections = document.querySelectorAll('section[id]');

  const handleScroll = () => {
    if (window.scrollY > 45) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    const scrollPos = window.scrollY + 160;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ------------------------------------------------------------------------
     2. MOBILE MENU DRAWER
     ------------------------------------------------------------------------ */
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileClose = document.getElementById('mobileMenuClose');
  const mobileOverlay = document.getElementById('mobileMenuOverlay');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  const toggleMobileMenu = (open) => {
    mobileOverlay.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (mobileToggle) mobileToggle.addEventListener('click', () => toggleMobileMenu(true));
  if (mobileClose) mobileClose.addEventListener('click', () => toggleMobileMenu(false));
  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => toggleMobileMenu(false));
  });

  /* ------------------------------------------------------------------------
     3. HERO BACKGROUND CROSS-FADE SLIDESHOW
     ------------------------------------------------------------------------ */
  const heroSlides = document.querySelectorAll('.hero-slide');
  if (heroSlides.length > 1) {
    let currentSlide = 0;
    setInterval(() => {
      heroSlides[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + 1) % heroSlides.length;
      heroSlides[currentSlide].classList.add('active');
    }, 5200);
  }

  /* ------------------------------------------------------------------------
     4. SCROLL REVEAL & COUNTER ANIMATIONS
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealItems.forEach((el) => revealObserver.observe(el));

  // Hero stat counter animation
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'), 10);
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 1500;
        const startTime = performance.now();

        const updateNum = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target) + suffix;
          if (progress < 1) {
            requestAnimationFrame(updateNum);
          } else {
            el.textContent = target + suffix;
          }
        };

        requestAnimationFrame(updateNum);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((c) => counterObserver.observe(c));

  /* ------------------------------------------------------------------------
     5. GALLERY CATEGORY FILTERING & FULL-SCREEN LIGHTBOX
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryGrid = document.getElementById('galleryGrid');
  const allGalleryItems = Array.from(document.querySelectorAll('.gallery-item'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      if (filter === 'all') {
        galleryGrid.classList.remove('filtered-mode');
      } else {
        galleryGrid.classList.add('filtered-mode');
      }

      allGalleryItems.forEach((item) => {
        const categories = item.getAttribute('data-category') || '';
        const match = filter === 'all' || categories.includes(filter);
        item.classList.toggle('hidden-item', !match);
      });
    });
  });

  // Lightbox Logic
  const lightbox = document.getElementById('royalLightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbTitle = document.getElementById('lightboxTitle');
  const lbCounter = document.getElementById('lightboxCounter');
  const lbWaLink = document.getElementById('lightboxWaBtn');
  const lbClose = document.getElementById('lightboxClose');
  const lbPrev = document.getElementById('lightboxPrev');
  const lbNext = document.getElementById('lightboxNext');

  let visibleItems = allGalleryItems;
  let activeIndex = 0;

  const updateLightboxSlide = (index) => {
    visibleItems = allGalleryItems.filter((item) => !item.classList.contains('hidden-item'));
    if (!visibleItems.length) return;

    activeIndex = (index + visibleItems.length) % visibleItems.length;
    const currentItem = visibleItems[activeIndex];
    const src = currentItem.getAttribute('data-full') || currentItem.querySelector('img').getAttribute('src');
    const title = currentItem.getAttribute('data-title') || 'Royal Events Showcase';
    const cat = currentItem.getAttribute('data-cat-label') || 'Royal Events';

    lbImg.src = src;
    lbImg.alt = title;
    lbTitle.textContent = title;
    lbCounter.textContent = `${cat}  ·  ${activeIndex + 1} / ${visibleItems.length}`;

    const waText = encodeURIComponent(
      `Assalam-o-Alaikum Royal Events! I loved the "${title}" (${cat}) setup in your website gallery and would like to inquire about booking & packages.`
    );
    lbWaLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;
  };

  allGalleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      visibleItems = allGalleryItems.filter((el) => !el.classList.contains('hidden-item'));
      const idx = visibleItems.indexOf(item);
      updateLightboxSlide(idx >= 0 ? idx : 0);
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', (e) => { e.stopPropagation(); updateLightboxSlide(activeIndex - 1); });
  if (lbNext) lbNext.addEventListener('click', (e) => { e.stopPropagation(); updateLightboxSlide(activeIndex + 1); });

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') updateLightboxSlide(activeIndex - 1);
    if (e.key === 'ArrowRight') updateLightboxSlide(activeIndex + 1);
  });

  /* ------------------------------------------------------------------------
     6. VENUE CARD "INQUIRE NOW" PRE-SELECTS BOOKING FORM
     ------------------------------------------------------------------------ */
  const venueSelectBtns = document.querySelectorAll('[data-select-venue]');
  const venueDropdown = document.getElementById('bookingVenue');

  venueSelectBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetVal = btn.getAttribute('data-select-venue');
      if (venueDropdown && targetVal) {
        venueDropdown.value = targetVal;
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. FAQ SINGLE-OPEN LUXURY ACCORDION
     ------------------------------------------------------------------------ */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const questionBtn = item.querySelector('.faq-question');
    questionBtn.addEventListener('click', () => {
      const isAlreadyOpen = item.classList.contains('active');
      faqItems.forEach((other) => other.classList.remove('active'));
      if (!isAlreadyOpen) {
        item.classList.add('active');
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. BOOKING FORM VALIDATION & DIRECT WHATSAPP SUBMISSION
     ------------------------------------------------------------------------ */
  const bookingForm = document.getElementById('royalBookingForm');
  const formHint = document.getElementById('bookingFormHint');

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('bookingName').value.trim();
      const phone = document.getElementById('bookingPhone').value.trim();
      const eventType = document.getElementById('bookingEventType').value;
      const venue = document.getElementById('bookingVenue').value;
      const guests = document.getElementById('bookingGuests').value.trim();
      const date = document.getElementById('bookingDate').value;
      const notes = document.getElementById('bookingMessage').value.trim();

      if (!name || !phone || !eventType || !venue) {
        formHint.style.color = '#ff8b8b';
        formHint.textContent = '✦ Please fill in your Name, Phone Number, Event Type, and Venue/Service selection.';
        return;
      }

      formHint.style.color = '#6df09c';
      formHint.textContent = '✦ Opening WhatsApp with your Royal Events booking inquiry...';

      const messageLines = [
        '*ROYAL EVENTS — NEW BOOKING INQUIRY*',
        '-----------------------------------',
        `*Client Name:* ${name}`,
        `*Contact Number:* ${phone}`,
        `*Event Type:* ${eventType}`,
        `*Venue / Package:* ${venue}`,
        guests ? `*Estimated Guests:* ${guests}` : null,
        date ? `*Preferred Date:* ${date}` : null,
        notes ? `*Special Requests:* ${notes}` : null,
        '-----------------------------------',
        'Sent via Royal Events Official Website'
      ].filter(Boolean).join('\n');

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messageLines)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }
});
