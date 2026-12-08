// ===== WhatsApp: todos los botones .js-wa abren el chat con el mensaje ya escrito =====
const WA = '5492494490707';
const MENSAJE = 'Hola Franco! Vi tu portfolio y me interesa una página web para mi negocio.';
const linkWa = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(MENSAJE);

document.querySelectorAll('.js-wa').forEach(function (boton) {
  boton.href = linkWa;
});

// ===== Año del footer =====
document.getElementById('anio').textContent = new Date().getFullYear();
