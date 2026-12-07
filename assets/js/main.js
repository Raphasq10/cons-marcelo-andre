/* ==========================================================================
   MARCELO ANDRÉ CONSULTORIA EMPRESARIAL — Interatividade One-Page
   ========================================================================== */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '5545999611046';

  /* 1. Ano dinâmico no rodapé */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* 2. Header sticky + botão Voltar ao Topo + ScrollSpy */
  const header = document.getElementById('siteHeader');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function handleScroll() {
    const scrollY = window.scrollY;

    if (header) {
      header.classList.toggle('scrolled', scrollY > 40);
    }

    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle('visible', scrollY > 420);
    }

    // Active section highlight in navbar
    let currentId = 'inicio';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (scrollY >= top) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* 3. Menu mobile */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Abrir menu');
      });
    });
  }

  /* 4. Hero Carousel (01 | 02 | 03) */
  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroPageBtns = document.querySelectorAll('.hero-page-btn');
  let activeSlide = 0;
  let slideTimer = null;

  function showSlide(index) {
    activeSlide = index;
    heroSlides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
    heroPageBtns.forEach((btn, i) => {
      btn.classList.toggle('active', i === index);
    });
  }

  function startAutoSlide() {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => {
      showSlide((activeSlide + 1) % heroSlides.length);
    }, 6500);
  }

  if (heroSlides.length > 0) {
    heroPageBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = Number(btn.getAttribute('data-target'));
        showSlide(target);
        startAutoSlide();
      });
    });
    startAutoSlide();
  }

  /* 5. Filtro de Serviços */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      serviceCards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        const show = filter === 'all' || cat === filter;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  /* 6. Abas de Especialidades */
  const specialtyTabs = document.querySelectorAll('.specialty-tab');
  const specialtyPanels = document.querySelectorAll('.specialty-panel');

  function activateSpecialtyTab(tabName) {
    specialtyTabs.forEach((tab) => {
      const isMatch = tab.getAttribute('data-tab') === tabName;
      tab.classList.toggle('active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });

    specialtyPanels.forEach((panel) => {
      panel.classList.toggle('active', panel.id === `tab-${tabName}`);
    });
  }

  specialtyTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activateSpecialtyTab(tab.getAttribute('data-tab'));
    });
  });

  document.querySelectorAll('[data-jump-tab]').forEach((el) => {
    el.addEventListener('click', () => {
      activateSpecialtyTab(el.getAttribute('data-jump-tab'));
    });
  });

  /* 7. Pré-selecionar assunto ao clicar nos CTAs de serviço */
  const assuntoSelect = document.getElementById('wfAssunto');
  const nomeInput = document.getElementById('wfNome');

  document.querySelectorAll('[data-service]').forEach((link) => {
    link.addEventListener('click', () => {
      const serviceName = link.getAttribute('data-service');
      if (assuntoSelect && serviceName) {
        for (let i = 0; i < assuntoSelect.options.length; i++) {
          if (assuntoSelect.options[i].value === serviceName) {
            assuntoSelect.selectedIndex = i;
            break;
          }
        }
      }
      if (nomeInput) {
        setTimeout(() => nomeInput.focus({ preventScroll: true }), 600);
      }
    });
  });

  /* 8. Acordeão FAQ */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      faqItems.forEach((other) => {
        other.classList.remove('active');
        const otherBtn = other.querySelector('.faq-question');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* 9. Formulário que gera mensagem pronta para o WhatsApp */
  const whatsappForm = document.getElementById('whatsappForm');
  const formFeedback = document.getElementById('formFeedback');

  if (whatsappForm) {
    whatsappForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const nome = (document.getElementById('wfNome')?.value || '').trim();
      const empresa = (document.getElementById('wfEmpresa')?.value || '').trim();
      const assunto = (document.getElementById('wfAssunto')?.value || '').trim();
      const mensagem = (document.getElementById('wfMensagem')?.value || '').trim();

      if (!nome) {
        formFeedback.className = 'form-feedback';
        formFeedback.textContent = 'Por favor, informe seu nome para iniciarmos a conversa.';
        document.getElementById('wfNome')?.focus();
        return;
      }

      if (!assunto) {
        formFeedback.className = 'form-feedback';
        formFeedback.textContent = 'Por favor, selecione o assunto de interesse.';
        document.getElementById('wfAssunto')?.focus();
        return;
      }

      const linhas = [
        `Olá Marcelo, tudo bem? Vim pelo site da *Marcelo André Consultoria*.`,
        ``,
        `*Nome:* ${nome}`
      ];

      if (empresa) {
        linhas.push(`*Empresa:* ${empresa}`);
      }

      linhas.push(`*Interesse:* ${assunto}`);

      if (mensagem) {
        linhas.push(`*Mensagem:* ${mensagem}`);
      }

      const textoPronto = encodeURIComponent(linhas.join('\n'));
      const urlWhatsApp = `https://wa.me/${WHATSAPP_NUMBER}?text=${textoPronto}`;

      formFeedback.className = 'form-feedback success';
      formFeedback.textContent = 'Abrindo o WhatsApp com sua mensagem pronta...';

      window.open(urlWhatsApp, '_blank', 'noopener');
    });
  }

  /* 10. Scroll Reveal suave */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
