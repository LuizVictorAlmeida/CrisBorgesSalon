const CONFIG = {
  whatsapp: '5511940870490', // WhatsApp real do Cris Borges Salon
  mensagemPadrao: 'Olá! Vim pelo site do Cris Borges Salon e gostaria de agendar um horário.'
};

const TONES = {
  morena: {
    img: 'img/morena.jpg',
    title: 'Morena Iluminada em Mel & Avelã',
    desc: 'Mechas sutis que criam profundidade e luminosidade ao redor do rosto, sem agredir o fundo natural e com retoque super espaçado.',
    tip: '✨ Ideal para quem quer iluminar mantendo baixa manutenção',
    msg: 'Olá! Vi o tom Morena Iluminada no site do Cris Borges Salon e gostaria de agendar uma avaliação.'
  },
  loira: {
    img: 'img/loira.jpg',
    title: 'Loira Solar & Esfumado Suave',
    desc: 'Loiro luminoso personalizado ao subtom da sua pele, com proteção da fibra durante todo o clareamento.',
    tip: '✨ Raiz esfumada para crescer com naturalidade e elegância',
    msg: 'Olá! Vi o tom Loira Solar no site do Cris Borges Salon e gostaria de agendar uma avaliação.'
  },
  acobreado: {
    img: 'img/acobreado.jpg',
    title: 'Ruivo & Acobreado Vibrante',
    desc: 'Nuances quentes e sofisticadas formuladas sob medida para manter o brilho intenso sem desbotamento precoce.',
    tip: '✨ Formulação exclusiva com tratamento pós-cor incluso',
    msg: 'Olá! Vi o tom Ruivo/Acobreado no site do Cris Borges Salon e gostaria de conversar sobre um horário.'
  },
  natural: {
    img: 'img/natural.jpg',
    title: 'Cobertura Impecável & Banho de Brilho',
    desc: 'Uniformidade de cor da raiz às pontas com pigmentos suaves que devolvem toque sedoso e aspecto espelhado.',
    tip: '✨ Perfeito para manter o cabelo sempre elegante no dia a dia',
    msg: 'Olá! Quero agendar Coloração / Banho de Brilho no Cris Borges Salon.'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  document.querySelectorAll('.js-wa').forEach((btn) => {
    const msg = btn.getAttribute('data-wa-msg') || CONFIG.mensagemPadrao;
    btn.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
    btn.target = '_blank';
    btn.rel = 'noopener noreferrer';
  });

  // Estúdio interativo de cores
  const swatches = document.querySelectorAll('.swatch');
  const prev = document.getElementById('tone-preview');
  const title = document.getElementById('tone-title');
  const desc = document.getElementById('tone-desc');
  const tip = document.getElementById('tone-tip');
  const cta = document.getElementById('tone-cta');

  function selectTone(key) {
    const t = TONES[key];
    if (!t) return;
    prev.style.opacity = '0.35';
    setTimeout(() => {
      prev.src = t.img;
      prev.alt = t.title;
      prev.style.opacity = '1';
    }, 110);
    title.textContent = t.title;
    desc.textContent = t.desc;
    tip.textContent = t.tip;
    cta.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t.msg)}`;
  }

  selectTone('morena');
  swatches.forEach((s) => {
    s.addEventListener('click', () => {
      swatches.forEach((x) => { x.classList.remove('active'); x.setAttribute('aria-selected', 'false'); });
      s.classList.add('active');
      s.setAttribute('aria-selected', 'true');
      selectTone(s.dataset.tone);
    });
  });

  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav-menu');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
});
