const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];

window.addEventListener('load', () => {
  setTimeout(() => $('#preloader')?.classList.add('done'), 450);
});

$('#year').textContent = new Date().getFullYear();

const menuButton = $('#menuBtn');
const mobileMenu = $('#mobileMenu');

menuButton?.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', isOpen);
});

$$('#mobileMenu a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.12 }
);

$$('[data-reveal]').forEach((element) => revealObserver.observe(element));

const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const element = entry.target;
      const target = Number(element.dataset.count);
      const duration = 900;
      const startTime = performance.now();

      const updateCount = (currentTime) => {
        const progress = Math.min(1, (currentTime - startTime) / duration);
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        element.textContent = `${Math.floor(target * easedProgress)}+`;

        if (progress < 1) requestAnimationFrame(updateCount);
      };

      requestAnimationFrame(updateCount);
      countObserver.unobserve(element);
    });
  },
  { threshold: 0.6 }
);

$$('[data-count]').forEach((element) => countObserver.observe(element));

const supportsFinePointer =
  matchMedia('(pointer:fine)').matches &&
  !matchMedia('(prefers-reduced-motion: reduce)').matches;

if (supportsFinePointer) {
  const cursorDot = $('.cursor-dot');
  const cursorRing = $('.cursor-ring');
  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;

  addEventListener('mousemove', (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  });

  (function animateCursorRing() {
    ringX += (mouseX - ringX) * 0.14;
    ringY += (mouseY - ringY) * 0.14;
    cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animateCursorRing);
  })();

  $$('a, button, .tilt').forEach((element) => {
    element.addEventListener('mouseenter', () => cursorRing.classList.add('active'));
    element.addEventListener('mouseleave', () => cursorRing.classList.remove('active'));
  });

  $$('.magnetic').forEach((element) => {
    element.addEventListener('mousemove', (event) => {
      const bounds = element.getBoundingClientRect();
      const offsetX = event.clientX - bounds.left - bounds.width / 2;
      const offsetY = event.clientY - bounds.top - bounds.height / 2;

      element.style.transform = `translate(${offsetX * 0.14}px, ${offsetY * 0.14}px)`;
    });

    element.addEventListener('mouseleave', () => {
      element.style.transform = '';
    });
  });

  $$('.tilt').forEach((element) => {
    element.addEventListener('mousemove', (event) => {
      const bounds = element.getBoundingClientRect();
      const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5;
      const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5;

      element.style.transform = `perspective(900px) rotateX(${-offsetY * 4}deg) rotateY(${offsetX * 5}deg) translateY(-2px)`;
    });

    element.addEventListener('mouseleave', () => {
      element.style.transform = '';
    });
  });

  const conan = $('#conanWrap');
  const heroVisual = $('.hero-visual');

  heroVisual?.addEventListener('mousemove', (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5;

    conan.style.transform = `rotateY(${offsetX * 8}deg) rotateX(${-offsetY * 5}deg) translate3d(${offsetX * 8}px, ${offsetY * 8}px, 0)`;
  });

  heroVisual?.addEventListener('mouseleave', () => {
    conan.style.transform = '';
  });
}

const certificateCards = $$('.cert-card');
const lightbox = $('#lightbox');
const lightboxImage = $('#lightboxImage');
const lightboxTitle = $('#lightboxTitle');
const lightboxMeta = $('#lightboxMeta');
const lightboxCount = $('#lightboxCount');
let certificateIndex = 0;

function showCertificate(index) {
  certificateIndex = (index + certificateCards.length) % certificateCards.length;
  const card = certificateCards[certificateIndex];

  lightboxImage.src = card.dataset.image;
  lightboxImage.alt = card.dataset.title;
  lightboxTitle.textContent = card.dataset.title;
  lightboxMeta.textContent = card.dataset.meta;
  lightboxCount.textContent = `${certificateIndex + 1} / ${certificateCards.length}`;
}

certificateCards.forEach((card, index) => {
  card.addEventListener('click', () => {
    showCertificate(index);
    lightbox.showModal();
    document.body.style.overflow = 'hidden';
  });
});

function closeLightbox() {
  lightbox.close();
  document.body.style.overflow = '';
}

$('.lightbox-close')?.addEventListener('click', closeLightbox);
$('.lightbox-nav.prev')?.addEventListener('click', () => {
  showCertificate(certificateIndex - 1);
});
$('.lightbox-nav.next')?.addEventListener('click', () => {
  showCertificate(certificateIndex + 1);
});

lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});

addEventListener('keydown', (event) => {
  if (!lightbox?.open) return;

  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') showCertificate(certificateIndex - 1);
  if (event.key === 'ArrowRight') showCertificate(certificateIndex + 1);
});

const portfolioRobot = $('#portfolioRobot');
if (portfolioRobot) {
  const greet = $('.robot-greet', portfolioRobot);
  const pause = $('.robot-pause', portfolioRobot);
  const message = $('.robot-message', portfolioRobot);
  const stage = portfolioRobot.parentElement;
  let resetReaction;

  greet.addEventListener('click', () => {
    clearTimeout(resetReaction);
    portfolioRobot.classList.add('robot-reacting');
    message.textContent = 'Selamat datang! Aku penjaga web ini. Silakan lihat-lihat, bro!';

    const lane = stage.getBoundingClientRect();
    const robot = portfolioRobot.getBoundingClientRect();
    const width = message.offsetWidth;
    const centered = robot.left + (robot.width - width) / 2;
    const left = Math.max(lane.left, Math.min(centered, lane.right - width));
    message.style.setProperty('--speech-left', `${left - robot.left}px`);
    message.classList.toggle('below', robot.top - lane.top < message.offsetHeight + 6);

    resetReaction = setTimeout(() => {
      portfolioRobot.classList.remove('robot-reacting');
      message.textContent = '';
    }, 4500);
  });

  pause.addEventListener('click', () => {
    const paused = pause.getAttribute('aria-pressed') === 'true';
    pause.setAttribute('aria-pressed', String(!paused));
  });
}
