'use strict';

(() => {
  const form = document.querySelector('#coverage-form');
  const input = document.querySelector('#state-input');
  const result = document.querySelector('#coverage-result');
  const submitButton = form?.querySelector('button[type="submit"]');
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('#main-nav');

  // Normaliza acentos, caixa e espaços para comparar nomes sem diferenciar
  // "São Paulo", "SAO PAULO" ou "  sao   paulo ".
  function normalizeState(value) {
    return value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim()
      .replace(/\s+/g, ' ')
      .toLocaleLowerCase('pt-BR');
  }

  function showResult(message, state) {
    result.textContent = message;
    if (state) {
      result.dataset.state = state;
    } else {
      delete result.dataset.state;
    }
  }

  function isPlausibleStateName(value) {
    // Somente letras, espaços, ponto, apóstrofo e hífen; nunca interpretamos
    // o conteúdo digitado como HTML ou código.
    return /^[\p{L}\s.'-]+$/u.test(value);
  }

  async function readCoverageList() {
    const response = await fetch('data/estados.txt', {
      cache: 'no-store',
      credentials: 'same-origin',
      headers: { Accept: 'text/plain' }
    });

    if (!response.ok) {
      throw new Error('Não foi possível ler data/estados.txt.');
    }

    const rawText = await response.text();
    const states = rawText
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.length > 0 && !line.startsWith('#'))
      .map(normalizeState);

    if (states.length === 0) {
      throw new Error('A lista de cobertura está vazia.');
    }

    return new Set(states);
  }

  form?.addEventListener('submit', async (event) => {
    event.preventDefault();

    const typedState = input.value.trim();
    if (!typedState) {
      input.setAttribute('aria-invalid', 'true');
      showResult('Digite o nome de um estado para consultar.', 'error');
      input.focus();
      return;
    }

    if (typedState.length > 80 || !isPlausibleStateName(typedState)) {
      input.setAttribute('aria-invalid', 'true');
      showResult('Use apenas o nome do estado, sem números ou símbolos.', 'error');
      input.focus();
      return;
    }

    input.removeAttribute('aria-invalid');
    submitButton.disabled = true;
    submitButton.setAttribute('aria-busy', 'true');
    showResult('Consultando a lista de cobertura…', 'loading');

    try {
      // A lista é buscada novamente em cada consulta. Assim, alterações no
      // arquivo estados.txt entram em vigor sem recompilar ou reiniciar o site.
      const coveredStates = await readCoverageList();
      const normalizedInput = normalizeState(typedState);

      if (coveredStates.has(normalizedInput)) {
        showResult(`Boa notícia: ${typedState} está na área de cobertura ilustrativa da Sálvia Fibra.`, 'success');
      } else {
        showResult(`${typedState} não aparece na lista de cobertura desta demonstração. Você pode editar data/estados.txt para incluir outros estados.`, 'error');
      }
    } catch (error) {
      showResult('Não foi possível consultar a lista. Confira se o site está aberto por um servidor local e se data/estados.txt existe.', 'error');
    } finally {
      submitButton.disabled = false;
      submitButton.removeAttribute('aria-busy');
    }
  });

  input?.addEventListener('input', () => {
    input.removeAttribute('aria-invalid');
    if (result.dataset.state === 'error') showResult('');
  });

  menuToggle?.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    menuToggle.setAttribute('aria-label', expanded ? 'Abrir menu' : 'Fechar menu');
    mainNav?.classList.toggle('nav-open', !expanded);
  });

  mainNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle?.setAttribute('aria-expanded', 'false');
      menuToggle?.setAttribute('aria-label', 'Abrir menu');
      mainNav.classList.remove('nav-open');
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mainNav?.classList.contains('nav-open')) {
      mainNav.classList.remove('nav-open');
      menuToggle?.setAttribute('aria-expanded', 'false');
      menuToggle?.setAttribute('aria-label', 'Abrir menu');
      menuToggle?.focus();
    }
  });

  // Revelação por rolagem. Sem suporte a IntersectionObserver, o conteúdo
  // continua visível e funcional.
  const revealItems = document.querySelectorAll('[data-reveal]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('reveal-visible'));
  }
})();
