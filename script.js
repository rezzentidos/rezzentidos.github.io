const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open', !expanded);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

document.querySelectorAll('[data-dialog]').forEach(trigger => {
  const dialog = document.getElementById(trigger.dataset.dialog);
  if (!dialog) return;
  trigger.addEventListener('click', () => dialog.showModal());
  dialog.querySelectorAll('[data-close-dialog]').forEach(button => {
    button.addEventListener('click', () => dialog.close());
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
});
const phoneForm = document.querySelector("#phone-search-form");
const phoneInput = document.querySelector("#phone-model");
const phoneResults = document.querySelector("#phone-results");
if (phoneForm && phoneInput && phoneResults) {
  const presets = [
    { name: "Equilibrada", values: [["General", 155], ["Punto rojo", 150], ["Mira 2x", 135], ["Mira 4x", 120], ["Mira francotirador", 85], ["Vista libre", 100]] },
    { name: "Rápida", values: [["General", 180], ["Punto rojo", 175], ["Mira 2x", 160], ["Mira 4x", 145], ["Mira francotirador", 100], ["Vista libre", 120]] }
  ];
  phoneForm.addEventListener("submit", event => {
    event.preventDefault();
    const model = phoneInput.value.trim();
    if (!model) return;
    phoneResults.replaceChildren();
    const heading = document.createElement("p");
    heading.className = "eyebrow";
    heading.textContent = "Opciones iniciales para " + model;
    phoneResults.append(heading);
    const grid = document.createElement("div");
    grid.className = "sensitivity-presets";
    presets.forEach(preset => {
      const card = document.createElement("article");
      card.className = "sensitivity-preset";
      const title = document.createElement("h4");
      title.textContent = preset.name;
      card.append(title);
      const list = document.createElement("dl");
      preset.values.forEach(([label, value]) => {
        const row = document.createElement("div");
        const term = document.createElement("dt");
        const detail = document.createElement("dd");
        term.textContent = label;
        detail.textContent = String(value);
        row.append(term, detail);
        list.append(row);
      });
      card.append(list);
      grid.append(card);
    });
    phoneResults.append(grid);
    const note = document.createElement("p");
    note.className = "search-note";
    note.textContent = "Son puntos de partida, no valores oficiales ni exclusivos de este modelo. Prueba en Entrenamiento y cambia de 5 en 5 según cómo sientas la mira.";
    phoneResults.append(note);
  });
  phoneInput.addEventListener("input", () => phoneResults.replaceChildren());
}