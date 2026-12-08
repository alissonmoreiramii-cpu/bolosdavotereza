/**
 * CADERNO DE BOLOS DA VÓ TEREZA - SCRIPTS DE CONVERSÃO & INTERATIVIDADE
 */

document.addEventListener('DOMContentLoaded', () => {
  initCountdown();
  initFAQ();
  initStickyBar();
  initSocialProofToast();
  initSmoothScroll();
});

/* ==========================================================================
   1. COUNTDOWN TIMER (URGÊNCIA REALISTA)
   ========================================================================== */
function initCountdown() {
  const timerDisplay = document.getElementById('countdown-timer');
  if (!timerDisplay) return;

  // Guarda ou recupera o tempo final (14 minutos e 35 segundos)
  let storedEndTime = localStorage.getItem('vt_offer_end_time');
  const now = new Date().getTime();

  if (!storedEndTime || now > parseInt(storedEndTime, 10)) {
    const newEndTime = now + (14 * 60 + 35) * 1000;
    localStorage.setItem('vt_offer_end_time', newEndTime);
    storedEndTime = newEndTime;
  }

  function updateTimer() {
    const currentTime = new Date().getTime();
    let diff = parseInt(storedEndTime, 10) - currentTime;

    if (diff <= 0) {
      // Reinicia sutilmente para não zerar em branco
      const resetTime = currentTime + (12 * 60 + 40) * 1000;
      localStorage.setItem('vt_offer_end_time', resetTime);
      diff = resetTime - currentTime;
    }

    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    const formattedMin = String(minutes).padStart(2, '0');
    const formattedSec = String(seconds).padStart(2, '0');

    timerDisplay.textContent = `${formattedMin}:${formattedSec}`;
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

/* ==========================================================================
   2. ACCORDION FAQ
   ========================================================================== */
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (!questionBtn) return;

    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Fecha todos os outros para manter a tela limpa
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
        }
      });

      // Alterna o atual
      if (isActive) {
        item.classList.remove('active');
      } else {
        item.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   3. BARRA STICKY INFERIOR MOBILE
   ========================================================================== */
function initStickyBar() {
  const stickyBar = document.getElementById('sticky-mobile-bar');
  const heroSection = document.getElementById('hero');

  if (!stickyBar || !heroSection) return;

  window.addEventListener('scroll', () => {
    const heroBottom = heroSection.getBoundingClientRect().bottom;
    const offerSection = document.getElementById('oferta');
    let isNearOffer = false;

    if (offerSection) {
      const offerRect = offerSection.getBoundingClientRect();
      // Oculta a barra quando a leitora já estiver na própria caixa de oferta
      if (offerRect.top <= 200 && offerRect.bottom >= 100) {
        isNearOffer = true;
      }
    }

    if (heroBottom < 0 && !isNearOffer) {
      stickyBar.classList.add('visible');
    } else {
      stickyBar.classList.remove('visible');
    }
  });
}

/* ==========================================================================
   4. TOAST DE PROVA SOCIAL DINÂMICA (COMPRAS RECENTES)
   ========================================================================== */
function initSocialProofToast() {
  const toast = document.getElementById('social-toast');
  const toastName = document.getElementById('toast-customer-name');
  const toastCity = document.getElementById('toast-customer-city');
  const toastTime = document.getElementById('toast-time-ago');

  if (!toast || !toastName) return;

  const buyers = [
    { name: 'Juliana Mendes', city: 'São Paulo - SP', time: 'há 2 minutos' },
    { name: 'Patrícia Rocha', city: 'Belo Horizonte - MG', time: 'há 4 minutos' },
    { name: 'Camila Ferreira', city: 'Curitiba - PR', time: 'há 1 minuto' },
    { name: 'Mariana Duarte', city: 'Rio de Janeiro - RJ', time: 'há 6 minutos' },
    { name: 'Fernanda Lima', city: 'Porto Alegre - RS', time: 'há 3 minutos' },
    { name: 'Aline Barbosa', city: 'Goiânia - GO', time: 'há 5 minutos' },
    { name: 'Renata Castro', city: 'Campinas - SP', time: 'há 2 minutos' }
  ];

  let currentIndex = 0;

  function showToast() {
    const buyer = buyers[currentIndex];
    toastName.textContent = buyer.name;
    toastCity.textContent = buyer.city;
    toastTime.textContent = buyer.time;

    toast.classList.add('active');

    setTimeout(() => {
      toast.classList.remove('active');
    }, 4500);

    currentIndex = (currentIndex + 1) % buyers.length;
  }

  // Primeira notificação em 6 segundos, depois a cada 18 segundos
  setTimeout(() => {
    showToast();
    setInterval(showToast, 18000);
  }, 6000);
}

/* ==========================================================================
   5. ROLAGEM SUAVE PARA O CHECKOUT
   ========================================================================== */
function initSmoothScroll() {
  const ctaButtons = document.querySelectorAll('a[href^="#"]');

  ctaButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const targetId = button.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
}
