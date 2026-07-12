/* ==========================================================================
   VIEIRA SOLUÇÕES — script.js
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Header: sombra/fundo ao rolar ---------- */
  const header = document.getElementById('header');
  const toggleHeaderState = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  toggleHeaderState();
  window.addEventListener('scroll', toggleHeaderState, { passive: true });

  /* ---------- Menu mobile ---------- */
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');

  navToggle.addEventListener('click', () => {
    nav.classList.toggle('is-open');
    navToggle.classList.toggle('is-open');
  });

  document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      navToggle.classList.remove('is-open');
    });
  });

  /* ---------- Scroll Reveal (Intersection Observer) ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = (index % 6) * 80;
          setTimeout(() => el.classList.add('is-visible'), delay);
          observer.unobserve(el);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px'
    });

    revealEls.forEach(el => observer.observe(el));
  } else {
    // Fallback: exibe tudo imediatamente
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- Formulário de orçamento -> WhatsApp ---------- */
  const form = document.getElementById('orcamentoForm');
  const WHATSAPP_NUMBER = '5541995490820';

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nome = document.getElementById('nome').value.trim();
      const telefone = document.getElementById('telefone').value.trim();
      const email = document.getElementById('email').value.trim();
      const servico = document.getElementById('servico').value.trim();
      const descricao = document.getElementById('descricao').value.trim();

      const mensagem =
`Olá! Gostaria de solicitar um orçamento.

Nome: ${nome}
Telefone: ${telefone}
Email: ${email}
Serviço: ${servico}
Descrição: ${descricao}`;

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
      window.open(url, '_blank', 'noopener');
    });
  }

});
