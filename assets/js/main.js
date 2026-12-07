/*=============== HOME SPLIT TEXT ===============*/
const { animate, text, stagger } = anime

const { chars: chars1 } = text.split('.home__profession-1', {  chars: true})
const { chars: chars2 } = text.split('.home__profession-2', {  chars: true})

animate(chars1, {
  y: [
    { to: ['100%', '0%'] },
    { to: '-100%', delay: 4000, ease: 'in(3)' }
  ],
  duration: 900,
  ease: 'out(3)',
  delay: stagger(80),
  loop: true,
})

animate(chars2, {
  y: [
    { to: ['100%', '0%'] },
    { to: '-100%', delay: 4000, ease: 'in(3)' }
  ],
  duration: 900,
  ease: 'out(3)',
  delay: stagger(80),
  loop: true,
})


/*=============== SWIPER PROJECTS ===============*/
const swiperProjects = new Swiper('.projects__swiper', {
  loop: true,
  spaceBetween: 24,
  slidesPerView: 3,
  grabCursor: true,
  speed: 600,

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },

  breakpoints: {
    0: {
      slidesPerView: 1,
      spaceBetween: 16,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    1150: {
      slidesPerView: 3,
      spaceBetween: 24,
    },
  }
});


/*=============== WORK TABS ===============*/
const tabs = document.querySelectorAll('[data-target]'),
          tabContents = document.querySelectorAll('[data-content]')

          tabs.forEach((tab) => {
            tab.addEventListener('click',() =>{
              const targetSelector = tab.dataset.target,
              targetContent = document.querySelector(targetSelector)

              //disable all content and active tabs
              tabContents.forEach((content) => content.classList.remove('work-active') )
              tabs.forEach((t)=> t.classList.remove('work-active'))

              //Active the tab and corresponding content

              tab.classList.add('work-active')
              targetContent.classList.add('work-active')
            })
          })


/*=============== SERVICES ACCORDION ===============*/
const servicesButtons = document.querySelectorAll('.services__button')

servicesButtons.forEach(button => {
  // Add your height to services info
  const heightInfo = document.querySelector('.services__info')
  heightInfo.style.height = heightInfo.scrollHeight + 'px'

  button.addEventListener('click', () => {
    const servicesCards = document.querySelectorAll('.services__card'),
          currentCard = button.parentNode,
          currentInfo = currentCard.querySelector('.services__info'),
          isCardOpen = currentCard.classList.contains('services-open')

    // Close all other services info
    servicesCards.forEach(card => {
      card.classList.replace('services-open', 'services-close')

         const info = card.querySelector('.services__info')
      info.style.height = '0'

      // Open only if not already open
    if (!isCardOpen) {
      currentCard.classList.replace('services-close', 'services-open')
      currentInfo.style.height = currentInfo.scrollHeight + 'px'
    }

    })
  })
})


/*=============== TESTIMONIALS OF DUPLICATE CARDS ===============*/
// Duplicate images to make the animation work
const tracks = document.querySelectorAll('.testimonials__content')

tracks.forEach(track => {
  const cards = [...track.children] // spread to make a static copy

  // Duplicate cards only once
  for (const card of cards) {
    track.appendChild(card.cloneNode(true))
  }
})


/*=============== SEND EMAIL IN CONTACT ===============*/
const copyBtn = document.getElementById('contact-btn')

copyBtn.addEventListener('click', () => {
  window.location.href = 'mailto:ntrinhan712@gmail.com'
})


/*=============== CURRENT YEAR OF THE FOOTER ===============*/ 
const textYear = document.getElementById('footer-year'),
      currentYear = new Date().getFullYear()

// Each year it is updated to the current year
textYear.textContent = currentYear


/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]')

const scrollActive = () => {
  // We get the position by scrolling down
  const scrollY = window.scrollY

  sections.forEach(section => {
    const id = section.id,                     // id of each section
          top = section.offsetTop - 50,        // Distance from the top edge
          height = section.offsetHeight,       // Element height
          link = document.querySelector('.nav__menu a[href*= '+ id +']')

    if (!link)return
    link.classList.toggle('active-link', scrollY > top && scrollY <= top + height)
  });
};

window.addEventListener('scroll', scrollActive)


/*=============== PLAYER VIDEO ===============*/
document.addEventListener("DOMContentLoaded", function() {
  // Tìm TẤT CẢ các lớp phủ video có trên trang (Project 8, 9, 10...)
  const videoOverlays = document.querySelectorAll('.video-overlay');

  // Duyệt qua từng lớp phủ và gán lệnh click riêng biệt cho chúng
  videoOverlays.forEach(function(overlay) {
    overlay.addEventListener('click', function() {
      
      // 1. Ẩn chính cái lớp phủ vừa được click
      this.classList.add('hidden');
      
      // 2. Tìm cái thẻ iframe chứa video nằm ĐÚNG TRONG CÙNG 1 project đó
      const container = this.closest('.video-container');
      const iframe = container.querySelector('.fb-video-iframe');

      // 3. Kích hoạt autoplay cho riêng video đó
      if (iframe) {
          let iframeSrc = iframe.getAttribute('src');
          if (iframeSrc.indexOf('autoplay=1') === -1) {
              let separator = iframeSrc.indexOf('?') !== -1 ? '&' : '?';
              iframe.setAttribute('src', iframeSrc + separator + 'autoplay=1');
          }
      }
    });
  });
});


/*=============== LOADING ===============*/
document.addEventListener("DOMContentLoaded", function() {
  const preloader = document.getElementById('preloader');
  const progressBar = document.getElementById('progressBar');
  const progressText = document.getElementById('progressText');

  const waitForImage = (img) => {
    if (!img) return Promise.resolve();

    const decodeSafe = () =>
      typeof img.decode === 'function' ? img.decode().catch(() => {}) : Promise.resolve();

    if (img.complete) {
      return img.naturalWidth > 0 ? decodeSafe() : Promise.resolve();
    }

    return new Promise((resolve) => {
      const done = () => {
        img.removeEventListener('load', onLoad);
        img.removeEventListener('error', onError);
        resolve();
      };
      const onLoad = () => decodeSafe().then(done);
      const onError = () => done();

      img.addEventListener('load', onLoad, { once: true });
      img.addEventListener('error', onError, { once: true });
    });
  };

  const homePerfil = document.querySelector('.home__perfil');
  const aboutPerfil = document.querySelector('.about__perfil');

  let imagesReady = false;
  Promise.all([waitForImage(homePerfil), waitForImage(aboutPerfil)]).then(() => {
    imagesReady = true;
  });

  if (preloader && progressBar && progressText) {
    let currentProgress = 0;

    const finishPreloader = () => {
      progressBar.style.width = '100%';
      progressText.textContent = '100%';

      setTimeout(function() {
        // 1. Kích hoạt hiệu ứng "Out" của màn hình Loading
        preloader.classList.add('loaded');

        // 2. Mở khóa cuộn trang và kích hoạt hiệu ứng "In" cho nội dung Website
        document.body.classList.remove('is-loading');
        document.body.classList.add('is-loaded');

        // 3. Kích hoạt chuỗi hiệu ứng Hero hòa nhịp ngay khi màn che vừa kéo lên
        setTimeout(function() {
          window.dispatchEvent(new CustomEvent('preloaderFinished'));
        }, 650);

        // 4. Dọn dẹp hoàn toàn preloader khỏi DOM sau 1.2 giây
        setTimeout(function() {
          preloader.style.display = 'none';
        }, 1200);
      }, 300);
    };

    const loadingInterval = setInterval(function() {
      if (!imagesReady) {
        if (currentProgress < 95) {
          const step = currentProgress < 70 ? Math.floor(Math.random() * 10) + 2 : 1;
          currentProgress = Math.min(95, currentProgress + step);
          progressBar.style.width = currentProgress + '%';
          progressText.textContent = currentProgress + '%';
        }
        return;
      }

      currentProgress += Math.floor(Math.random() * 12) + 4;

      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(loadingInterval);
        finishPreloader();
      } else {
        progressBar.style.width = currentProgress + '%';
        progressText.textContent = currentProgress + '%';
      }
    }, 35);
  } else {
    // Fallback if preloader is absent
    Promise.all([waitForImage(homePerfil), waitForImage(aboutPerfil)]).then(() => {
      window.dispatchEvent(new CustomEvent('preloaderFinished'));
    });
  }
});


/*=============== CHẶN XEM SOURCE ===============*/
// 1. Chặn Chuột phải (Để ẩn menu "Inspect/Kiểm tra" và "View Source/Xem nguồn")
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    // Không hiện thông báo gì cả để trải nghiệm mượt mà hơn
});

// 2. Chặn các phím tắt Developer Tools
document.addEventListener('keydown', function(e) {
    // Chặn F12
    if (e.key === 'F12' || e.keyCode === 123) {
        e.preventDefault();
        return false;
    }

    // Chặn các tổ hợp phím Ctrl + ...
    if (e.ctrlKey) {
        switch (e.key.toLowerCase()) {
            case 'u': // Chặn Ctrl + U (Xem source code)
            case 's': // Chặn Ctrl + S (Lưu trang web)
            case 'p': // Chặn Ctrl + P (In trang web - thường hiện code)
            // Lưu ý: KHÔNG chặn 'c' (Copy) và 'a' (Select All)
                e.preventDefault();
                return false;
        }

        // Chặn Ctrl + Shift + ... (Các phím mở DevTools)
        if (e.shiftKey) {
            switch (e.key.toLowerCase()) {
                case 'i': // Inspect Element
                case 'j': // Console
                case 'c': // Element Inspector
                    e.preventDefault();
                    return false;
            }
        }
    }
});


/* Hide custom cursor on links */
const cursor = document.querySelector('.cursor');

if (cursor) {
  let mouseX = -100;
  let mouseY = -100;
  let currentX = -100;
  let currentY = -100;
  let velX = 0;
  let velY = 0;
  let currentAngle = 0;
  let driftPhase = 0;
  let isCursorInitialized = false;
  let activeLink = null;

  const linkSelector = 'a, button, .custom-play-btn, .swiper-pagination-bullet';
  const imageSelector = 'img';
  const contrastSelector = 'h1, h2, h3, h4, p, span, b, i, address, .projects__card, .work__card, .services__card, .testimonials__card, .services__skill';

  const imageCanvasCache = new WeakMap();

  const isOpaqueImagePixel = (img, clientX, clientY) => {
    if (!img.complete || img.naturalWidth === 0 || img.naturalHeight === 0) {
      return false;
    }

    const rect = img.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return false;

    const relX = (clientX - rect.left) / rect.width;
    const relY = (clientY - rect.top) / rect.height;
    if (relX < 0 || relX > 1 || relY < 0 || relY > 1) return false;

    let cached = imageCanvasCache.get(img);
    if (!cached) {
      try {
        const maxDim = 300;
        const ratio = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
        const w = Math.max(1, Math.round(img.naturalWidth * ratio));
        const h = Math.max(1, Math.round(img.naturalHeight * ratio));

        const offscreen = document.createElement('canvas');
        offscreen.width = w;
        offscreen.height = h;
        const ctx = offscreen.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(img, 0, 0, w, h);

        ctx.getImageData(0, 0, 1, 1);
        cached = { ctx, width: w, height: h };
        imageCanvasCache.set(img, cached);
      } catch {
        cached = { tainted: true };
        imageCanvasCache.set(img, cached);
      }
    }

    if (cached.tainted) return true;

    let imgX = relX;
    let imgY = relY;

    if (getComputedStyle(img).objectFit === 'cover') {
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const boxAspect = rect.width / rect.height;
      if (imgAspect > boxAspect) {
        const scale = boxAspect / imgAspect;
        imgX = (relX - 0.5) * scale + 0.5;
      } else {
        const scale = imgAspect / boxAspect;
        imgY = (relY - 0.5) * scale + 0.5;
      }
    }

    const px = Math.min(cached.width - 1, Math.max(0, Math.floor(imgX * cached.width)));
    const py = Math.min(cached.height - 1, Math.max(0, Math.floor(imgY * cached.height)));
    const alpha = cached.ctx.getImageData(px, py, 1, 1).data[3];

    return alpha > 20;
  };

  // Loose damped-spring physics + gentle ambient drift for fluid, organic motion
  const stiffness = 0.048;
  const damping = 0.78;

  const renderCursor = () => {
    driftPhase += 0.025;

    let targetX = mouseX;
    let targetY = mouseY;

    if (activeLink && activeLink.isConnected) {
      const rect = activeLink.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const linkCenterX = rect.left + rect.width / 2;
        const linkCenterY = rect.top + rect.height / 2;
        targetX = mouseX + (linkCenterX - mouseX) * 0.45;
        targetY = mouseY + (linkCenterY - mouseY) * 0.45;
      }
    } else if (isCursorInitialized) {
      targetX += Math.sin(driftPhase) * 6;
      targetY += Math.cos(driftPhase * 0.85) * 6;
    }

    velX = (velX + (targetX - currentX) * stiffness) * damping;
    velY = (velY + (targetY - currentY) * stiffness) * damping;

    currentX += velX;
    currentY += velY;

    const speed = Math.hypot(velX, velY);
    if (speed > 0.3) {
      currentAngle = Math.atan2(velY, velX || 0);
    }

    const stretch = Math.min(speed * 0.014, 0.28);
    const breathe = Math.sin(driftPhase * 1.1) * 0.035;
    const scaleX = 1 + stretch + breathe;
    const scaleY = 1 - stretch * 0.55 - breathe * 0.5;

    cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) rotate(${currentAngle}rad) scale(${scaleX}, ${scaleY})`;

    requestAnimationFrame(renderCursor);
  };

  requestAnimationFrame(renderCursor);

  const updateCursorState = (x, y) => {
    if (!isCursorInitialized) return;

    const stack = document.elementsFromPoint(x, y);
    let foundLink = null;
    let foundImage = false;
    let foundElement = false;

    for (const el of stack) {
      if (el === cursor) continue;

      if (!foundLink) {
        const link = el.closest(linkSelector);
        if (link) foundLink = link;
      }

      if (!foundImage && el.matches(imageSelector) && isOpaqueImagePixel(el, x, y)) {
        foundImage = true;
      }

      if (!foundElement && el.closest(contrastSelector)) {
        foundElement = true;
      }
    }

    activeLink = foundLink;
    cursor.classList.toggle('cursor-hide', Boolean(activeLink));
    cursor.classList.toggle('cursor-contrast', !activeLink && (foundImage || foundElement));
  };

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!isCursorInitialized) {
      currentX = mouseX;
      currentY = mouseY;
      velX = 0;
      velY = 0;
      cursor.classList.add('cursor-visible');
      isCursorInitialized = true;
    }

    updateCursorState(mouseX, mouseY);
  });

  window.addEventListener('scroll', () => {
    updateCursorState(mouseX, mouseY);
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    activeLink = null;
    velX = 0;
    velY = 0;
    cursor.classList.remove('cursor-visible', 'cursor-hide', 'cursor-contrast');
    isCursorInitialized = false;
  });
}

/*=============== SCROLL REVEAL ANIMATION ===============*/
document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const DURATION_SEC = 1.15; // Matches --reveal-duration (1.15s)
  const HALF_DURATION_SEC = DURATION_SEC / 2; // 0.575s (50% overlap point)

  const setupReveal = (el, directionClass, delaySec = 0) => {
    if (!el) return null;
    el.classList.add('reveal-item', directionClass);
    el.style.setProperty('--reveal-delay', `${delaySec}s`);
    return el;
  };

  const revealElement = (el) => {
    if (!el || el.classList.contains('is-revealed')) return;
    el.classList.add('is-revealed');
  };

  /*------------------------------------------------------------------
    1. HERO SECTION — SMOOTH SEQUENTIAL & OVERLAPPING ENTRANCE
  ------------------------------------------------------------------*/
  // 1. Profile image (top -> bottom)
  const heroPerfil = setupReveal(document.querySelector('.home__perfil'), 'reveal-from-top', 0);

  // 2. Intro text ("Hello, I'm Nguyễn Trí Nhân") (bottom -> top, overlaps at 50% of profile image)
  const heroData   = setupReveal(document.querySelector('.home__data'), 'reveal-from-bottom', HALF_DURATION_SEC);

  // 3. Professional title ("Creative Producer & Designer") (bottom -> top, identical fade-in to heroData)
  const heroInfo   = setupReveal(document.querySelector('.home__info'), 'reveal-from-bottom', HALF_DURATION_SEC * 2);

  // 4. Social icons & "View More" (top -> bottom, overlaps at 50% of Professional title)
  const heroSocial = setupReveal(document.querySelector('.home__social'), 'reveal-from-top', HALF_DURATION_SEC * 3);
  const heroCv     = setupReveal(document.querySelector('.home__cv'), 'reveal-from-top', HALF_DURATION_SEC * 3);

  const triggerHeroSequence = () => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        [heroPerfil, heroData, heroInfo, heroSocial, heroCv].forEach(revealElement);
      });
    });
  };

  window.addEventListener('preloaderFinished', triggerHeroSequence, { once: true });

  /*------------------------------------------------------------------
    2. SCROLL-TRIGGERED SECTIONS (Waits until section is clearly in view)
  ------------------------------------------------------------------*/
  const observedTargets = [];

  const registerObserverTarget = (triggerEl, itemsToReveal) => {
    const validItems = itemsToReveal.filter(Boolean);
    if (!triggerEl || !validItems.length) return;
    observedTargets.push({ triggerEl, itemsToReveal: validItems });
  };

  // --- SECTION 2: ABOUT ---
  const aboutSection = document.querySelector('#about');
  const aboutPerfil  = setupReveal(document.querySelector('.about__image'), 'reveal-from-right', 0.1);
  const aboutData    = setupReveal(document.querySelector('.about__data'), 'reveal-from-left', 0.25);
  registerObserverTarget(aboutSection, [aboutPerfil, aboutData]);

  // --- SECTION 3: PROJECTS ---
  const projectsSection = document.querySelector('#projects');
  const projectsTitle   = setupReveal(document.querySelector('#projects .section__title'), 'reveal-from-top', 0);
  const projectCards    = Array.from(document.querySelectorAll('#projects .projects__card'));
  const projectItems    = [projectsTitle];

  projectCards.forEach((card, index) => {
    const staggerDelay = 0.2 + (index % 3) * 0.22;
    projectItems.push(setupReveal(card, 'reveal-from-top', staggerDelay));
  });
  registerObserverTarget(projectsSection, projectItems);

  // --- SECTION 4: WORK EXPERIENCE ---
  const workSection = document.querySelector('.work.section');
  const workTitle   = setupReveal(document.querySelector('.work .section__title'), 'reveal-from-top', 0);
  const workTabs    = setupReveal(document.querySelector('.work__tabs'), 'reveal-from-top', 0.2);
  const workCards   = Array.from(document.querySelectorAll('.work__area .work__card'));
  const workItems   = [workTitle, workTabs];

  workCards.forEach((card, index) => {
    const staggerDelay = 0.35 + (index % 4) * 0.18;
    workItems.push(setupReveal(card, 'reveal-from-top', staggerDelay));
  });
  registerObserverTarget(workSection, workItems);

  // --- SECTION 5: SERVICES ---
  const servicesSection = document.querySelector('.services.section');
  const servicesTitle   = setupReveal(document.querySelector('.services .section__title'), 'reveal-from-top', 0);
  const serviceCards    = document.querySelectorAll('.services__container .services__card');
  const designerCard    = setupReveal(serviceCards[0], 'reveal-from-top', 0.2);
  const videoProdCard   = setupReveal(serviceCards[1], 'reveal-from-top', 0.2 + HALF_DURATION_SEC);
  registerObserverTarget(servicesSection, [servicesTitle, designerCard, videoProdCard]);

  // --- SECTION 6: TESTIMONIALS ---
  const testimonialsSection   = document.querySelector('.testimonials.section');
  const testimonialsTitle     = setupReveal(document.querySelector('.testimonials .section__title'), 'reveal-from-top', 0);
  const testimonialsContainer = setupReveal(document.querySelector('.testimonials__container'), 'reveal-from-top', 0.25);
  registerObserverTarget(testimonialsSection, [testimonialsTitle, testimonialsContainer]);

  // --- SECTION 7: CONTACT & FOOTER ---
  const contactSection = document.querySelector('#contact');
  registerObserverTarget(contactSection, [
    setupReveal(document.querySelector('#contact .section__title'), 'reveal-from-top', 0),
    setupReveal(document.querySelector('#contact .contact__description'), 'reveal-from-top', 0.15),
    setupReveal(document.querySelector('#contact .contact__button'), 'reveal-from-top', 0.3),
    setupReveal(document.querySelector('#contact .contact__info'), 'reveal-from-top', 0.45),
    setupReveal(document.querySelector('#contact .contact__social'), 'reveal-from-top', 0.6),
    setupReveal(document.querySelector('#contact .contact__write'), 'reveal-from-top', 0.75),
  ]);

  const footerSection = document.querySelector('.footer');
  registerObserverTarget(footerSection, [
    setupReveal(document.querySelector('.footer__copy'), 'reveal-from-top', 0.1),
    setupReveal(document.querySelector('.footer__year'), 'reveal-from-top', 0.3),
  ]);

  /*------------------------------------------------------------------
    INTERSECTION OBSERVER
  ------------------------------------------------------------------*/
  const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const match = observedTargets.find((item) => item.triggerEl === entry.target);
      if (match) {
        requestAnimationFrame(() => {
          match.itemsToReveal.forEach(revealElement);
        });
      }

      observer.unobserve(entry.target);
    });
  }, {
    root: null,
    rootMargin: '0px 0px -140px 0px',
    threshold: 0.08
  });

  observedTargets.forEach(({ triggerEl }) => {
    if (triggerEl.classList.contains('footer')) {
      const footerObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const match = observedTargets.find((item) => item.triggerEl === entry.target);
          if (match) match.itemsToReveal.forEach(revealElement);
          obs.unobserve(entry.target);
        });
      }, { root: null, rootMargin: '0px 0px -20px 0px', threshold: 0.05 });

      footerObserver.observe(triggerEl);
    } else {
      sectionObserver.observe(triggerEl);
    }
  });
});