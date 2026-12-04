// Yumusak kaydirma ve sabit menu yukseklik dengelemesi
document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.nav-links a, .hero a');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();

          // Hareketi azaltma tercihi kontrolu
          const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

          const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 0;
          const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: prefersReducedMotion ? 'auto' : 'smooth'
          });

          // URL hash guncellemesi (tarayici gecmisi icin)
          history.pushState(null, '', targetId);
        }
      }
    });
  });
});
