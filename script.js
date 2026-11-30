const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open', !expanded);
  });
}

const guides = {
  sensibilidades: {
    kicker: '01 / AIM', title: 'Sensibilidades',
    intro: 'No existe un número perfecto para todos. Usa estos pasos para encontrar un ajuste cómodo en tu propio teléfono.',
    points: ['Empieza con tu configuración actual y cambia un control a la vez.', 'Practica unos minutos en el campo de entrenamiento antes de cambiar otra opción.', 'Si la mira se pasa del objetivo, baja un poco el valor; si se queda corta, súbelo poco a poco.']
  },
  hud: {
    kicker: '02 / CONTROL', title: 'Guía rápida de HUD',
    intro: 'Organiza los controles para que puedas moverte, apuntar y disparar sin tapar la pantalla.',
    points: ['Coloca los botones principales al alcance de tus pulgares.', 'Ajusta el tamaño y la transparencia hasta ver bien el combate.', 'Prueba la distribución en entrenamiento y cambia solo una cosa por vez.']
  },
  ajustes: {
    kicker: '03 / DEVICE', title: 'DPI y gráficos',
    intro: 'Cada teléfono se comporta distinto. Prioriza una imagen estable y controles cómodos.',
    points: ['Prueba primero los ajustes gráficos que ofrece el propio juego.', 'Si experimentas con DPI, anota el valor original para poder volver atrás.', 'Evita cambiar opciones del sistema que no conozcas; no son necesarias para jugar.']
  },
  codigos: {
    kicker: '04 / REWARDS', title: 'Códigos de Free Fire',
    intro: 'Todavía no hay códigos publicados aquí. Los códigos pueden caducar o depender de la región, así que no mostraremos códigos sin confirmar.',
    points: ['Comprueba siempre la fecha y región antes de intentar un canje.', 'No compartas tu contraseña ni códigos de inicio de sesión para reclamar recompensas.']
  },
  noticias: {
    kicker: '05 / ACTUALIDAD', title: 'Novedades',
    intro: 'Aún no hemos publicado noticias en esta sección.',
    points: ['Estamos preparando guías y novedades para la comunidad REZZENTIDOS.', 'Vuelve pronto para ver las próximas publicaciones.']
  },
  comunidad: {
    kicker: '06 / COMUNIDAD', title: 'Comunidad REZZENTIDOS',
    intro: 'Comparte consejos y novedades con otros jugadores de REZZENTIDOS.',
    points: ['Únete al canal de la comunidad desde el botón de abajo.', 'Mantén tus contraseñas y datos de acceso en privado.'],
    action: 'https://whatsapp.com/channel/0029Vb8dUkn1yT2BnUDkNK3C'
  }
};
const dialog = document.querySelector('#guide-dialog');
const title = document.querySelector('#guide-title');
const kicker = document.querySelector('#guide-kicker');
const intro = document.querySelector('#guide-intro');
const points = document.querySelector('#guide-points');
const action = document.querySelector('#guide-action');
function openGuide(name) {
  const guide = guides[name];
  if (!guide || !dialog) return;
  kicker.textContent = `REZZENTIDOS / ${guide.kicker}`;
  title.textContent = guide.title;
  intro.textContent = guide.intro;
  points.replaceChildren(...guide.points.map(point => {
    const item = document.createElement('li');
    item.textContent = point;
    return item;
  }));
  action.hidden = !guide.action;
  action.href = guide.action || '#';
  if (guide.action) action.innerHTML = 'Abrir comunidad <b>↗</b>';
  dialog.showModal();
}

document.querySelectorAll('[data-guide]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    openGuide(link.dataset.guide);
    if (nav?.contains(link)) {
      nav.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
    }
  });
});
nav?.querySelectorAll('a[href^="#"]').forEach(link => {
  const name = link.getAttribute('href').slice(1);
  if (!guides[name]) return;
  link.addEventListener('click', event => {
    event.preventDefault();
    openGuide(name);
    nav.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
  });
});
dialog?.querySelector('.guide-close')?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
