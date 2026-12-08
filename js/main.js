// ===== WhatsApp: todos los botones .js-wa abren el chat con el mensaje ya escrito =====
const WA = '5492494490707';
const MENSAJE = 'Hola Franco! Vi tu portfolio y me interesa una página web para mi negocio.';
const linkWa = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(MENSAJE);

document.querySelectorAll('.js-wa').forEach(function (boton) {
  boton.href = linkWa;
});

// ===== Año del footer =====
document.getElementById('anio').textContent = new Date().getFullYear();

// ===== Video: carrusel de reels y visor =====
const pista = document.querySelector('.js-reels');
if (pista) {
  const ant = document.querySelector('.js-video-ant');
  const sig = document.querySelector('.js-video-sig');
  const paso = function () { return pista.querySelector('li').offsetWidth + 16; };
  const actualizar = function () {
    ant.disabled = pista.scrollLeft < 5;
    sig.disabled = pista.scrollLeft + pista.clientWidth > pista.scrollWidth - 5;
  };
  ant.addEventListener('click', function () { pista.scrollBy({ left: -paso(), behavior: 'smooth' }); });
  sig.addEventListener('click', function () { pista.scrollBy({ left: paso(), behavior: 'smooth' }); });
  pista.addEventListener('scroll', actualizar, { passive: true });
  window.addEventListener('resize', actualizar);
  actualizar();

  // El iframe de Instagram se carga recién al abrir, así la página sigue rápida
  const visor = document.querySelector('.js-visor');
  const marco = visor.querySelector('.visor__marco');
  pista.querySelectorAll('[data-reel]').forEach(function (tarjeta) {
    tarjeta.addEventListener('click', function () {
      const nombre = tarjeta.querySelector('.reel__texto').lastChild.textContent;
      marco.innerHTML = '<iframe src="https://www.instagram.com/reel/' + tarjeta.dataset.reel +
        '/embed/" title="' + nombre + '" allow="autoplay; encrypted-media" allowfullscreen></iframe>';
      visor.showModal();
    });
  });
  const cerrar = function () { visor.close(); };
  document.querySelector('.js-visor-cerrar').addEventListener('click', cerrar);
  visor.addEventListener('click', function (e) { if (e.target === visor) cerrar(); });
  visor.addEventListener('close', function () { marco.innerHTML = ''; });
}
