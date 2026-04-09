const DEFAULT_LOVE_NOTES = [
  'Porque contigo hasta los días normales se sienten especiales.',
  'Porque tu forma de mirar hace que todo se vea más bonito.',
  'Porque contigo el tiempo corre rápido y el corazón va despacito.',
  'Porque eres mi lugar favorito incluso sin moverme de donde estoy.',
  'Porque tu sonrisa siempre consigue arreglarme el día.'
];

const HEART_SYMBOL = '\u2665';
const SPARKLE_SYMBOL = '\u2726';

let experienceStarted = false;
let loveNoteIndex = -1;
let loveNoteIntervalId = null;
let interactionsEnabled = false;

fetch('Img/treelove.svg')
  .then((res) => res.text())
  .then((svgText) => {
    const container = document.getElementById('tree-container');
    if (!container) {
      startExperience();
      return;
    }

    container.innerHTML = svgText;
    const svg = container.querySelector('svg');
    if (!svg) {
      startExperience();
      return;
    }

    const allPaths = Array.from(svg.querySelectorAll('path'));

    allPaths.forEach((path) => {
      path.style.stroke = '#222';
      path.style.strokeWidth = '2.5';
      path.style.fillOpacity = '0';
      const length = path.getTotalLength();
      path.style.strokeDasharray = length;
      path.style.strokeDashoffset = length;
      path.style.transition = 'none';
    });

    setTimeout(() => {
      allPaths.forEach((path, i) => {
        path.style.transition = `stroke-dashoffset 1.2s cubic-bezier(.77,0,.18,1) ${i * 0.08}s, fill-opacity 0.5s ${0.9 + i * 0.08}s`;
        path.style.strokeDashoffset = 0;
        setTimeout(() => {
          path.style.fillOpacity = '1';
          path.style.stroke = '';
          path.style.strokeWidth = '';
        }, 1200 + i * 80);
      });

      const totalDuration = 1200 + (allPaths.length - 1) * 80 + 500;
      setTimeout(() => {
        svg.classList.add('move-and-scale');
        setTimeout(() => {
          startExperience();
        }, 1200);
      }, totalDuration);
    }, 50);

    const heartPaths = allPaths.filter((el) => {
      const style = el.getAttribute('style') || '';
      return style.includes('#FC6F58') || style.includes('#C1321F');
    });

    heartPaths.forEach((path) => {
      path.classList.add('animated-heart');
    });
  })
  .catch((error) => {
    console.error('No se pudo cargar el arbol SVG:', error);
    startExperience();
  });

function startExperience() {
  if (experienceStarted) return;
  experienceStarted = true;

  showDedicationText();
  startFloatingObjects();
  showCountdown();
  initLoveNotes();
  enableLoveInteractions();
  playBackgroundMusic();
}

function getURLParam(name) {
  const url = new URL(window.location.href);
  return url.searchParams.get(name);
}

function showDedicationText() {
  const container = document.getElementById('dedication-text');
  if (!container) return;

  let text = getURLParam('text');
  if (!text) {
    text = `Para una personita muy especial:\n\nDesde el primer momento supe que eras tú. Tu sonrisa, tu voz, tu forma de ser... todo en ti me hace sentir en casa.\n\nGracias por hacerme feliz incluso en silencio, y por llenar mis días de amor.\n\nTe aprecio más de lo que las palabras pueden expresar.`;
  } else {
    text = text.replace(/\\n/g, '\n');
  }

  container.classList.add('typing');

  let i = 0;
  function type() {
    if (i <= text.length) {
      container.textContent = text.slice(0, i);
      i += 1;
      setTimeout(type, text[i - 2] === '\n' ? 350 : 42);
    } else {
      setTimeout(showSignature, 600);
    }
  }

  type();
}

function showSignature() {
  const dedication = document.getElementById('dedication-text');
  if (!dedication) return;

  let signature = dedication.querySelector('#signature');
  if (!signature) {
    signature = document.createElement('div');
    signature.id = 'signature';
    signature.className = 'signature';
    dedication.appendChild(signature);
  }

  const firma = getURLParam('firma');
  signature.textContent = firma || 'Con amor, Pablo';
  signature.classList.add('visible');
}

function startFloatingObjects() {
  const container = document.getElementById('floating-objects');
  if (!container) return;

  let count = 0;

  function spawn() {
    const el = document.createElement('div');
    el.className = 'floating-petal';
    el.style.left = `${Math.random() * 90 + 2}%`;
    el.style.top = `${100 + Math.random() * 10}%`;
    el.style.opacity = 0.7 + Math.random() * 0.3;
    container.appendChild(el);

    const duration = 6000 + Math.random() * 4000;
    const drift = (Math.random() - 0.5) * 60;

    setTimeout(() => {
      el.style.transition = `transform ${duration}ms linear, opacity 1.2s`;
      el.style.transform = `translate(${drift}px, -110vh) scale(${0.8 + Math.random() * 0.6}) rotate(${Math.random() * 360}deg)`;
      el.style.opacity = 0.2;
    }, 30);

    setTimeout(() => {
      el.remove();
    }, duration + 2000);

    count += 1;
    if (count < 32) {
      setTimeout(spawn, 350 + Math.random() * 500);
    } else {
      setTimeout(spawn, 1200 + Math.random() * 1200);
    }
  }

  spawn();
}

function showCountdown() {
  const container = document.getElementById('countdown');
  if (!container) return;

  const startParam = getURLParam('start');
  const eventParam = getURLParam('event');
  const labelParam = getURLParam('label');
  const milestoneParam = getURLParam('milestone');

  const startDate = startParam ? new Date(`${startParam}T00:00:00`) : new Date('2026-03-22T00:00:00');
  const eventDate = eventParam ? new Date(`${eventParam}T00:00:00`) : new Date('2026-04-22T00:00:00');
  const label = labelParam || 'Llevamos juntos';
  const milestone = milestoneParam || 'nuestro próximo mes';

  function update() {
    const now = new Date();
    const diff = now - startDate;
    const days = Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
    const eventDiff = eventDate - now;

    if (eventDiff > 0) {
      const eventDays = Math.floor(eventDiff / (1000 * 60 * 60 * 24));
      const eventHours = Math.floor((eventDiff / (1000 * 60 * 60)) % 24);
      const eventMinutes = Math.floor((eventDiff / (1000 * 60)) % 60);
      const eventSeconds = Math.floor((eventDiff / 1000) % 60);

      container.innerHTML =
        `${label}: <b>${days}</b> días<br>` +
        `Faltan: <b>${eventDays}d ${eventHours}h ${eventMinutes}m ${eventSeconds}s</b> para ${milestone}`;
    } else {
      container.innerHTML =
        `${label}: <b>${days}</b> días<br>` +
        `Hoy celebramos <b>${milestone}</b>`;
    }

    container.classList.add('visible');
  }

  update();
  setInterval(update, 1000);
}

function initLoveNotes() {
  const card = document.getElementById('love-notes');
  const noteText = document.getElementById('love-note-text');
  const button = document.getElementById('love-note-button');

  if (!card || !noteText || !button) return;

  const notesParam = getURLParam('notes');
  const notes = notesParam
    ? notesParam.split('|').map((item) => item.trim()).filter(Boolean)
    : DEFAULT_LOVE_NOTES;

  if (!notes.length) {
    card.remove();
    return;
  }

  const noteTitle = getURLParam('notestitle');
  if (noteTitle) {
    const title = card.querySelector('.love-notes-label');
    if (title) title.textContent = noteTitle;
  }

  const buttonText = getURLParam('buttontext');
  if (buttonText) {
    button.textContent = buttonText;
  }

  function renderNote(index) {
    noteText.classList.add('is-changing');
    setTimeout(() => {
      loveNoteIndex = index;
      noteText.textContent = notes[loveNoteIndex];
      noteText.classList.remove('is-changing');
    }, 180);
  }

  function goToNextNote() {
    const nextIndex = (loveNoteIndex + 1) % notes.length;
    renderNote(nextIndex);
  }

  setTimeout(() => {
    card.classList.add('visible');
  }, 500);

  renderNote(0);

  if (loveNoteIntervalId) {
    clearInterval(loveNoteIntervalId);
  }

  if (notes.length > 1) {
    loveNoteIntervalId = setInterval(goToNextNote, 7000);
  }

  button.addEventListener('click', () => {
    goToNextNote();
    if (loveNoteIntervalId) {
      clearInterval(loveNoteIntervalId);
      loveNoteIntervalId = setInterval(goToNextNote, 7000);
    }
  });
}

function enableLoveInteractions() {
  if (interactionsEnabled) return;
  interactionsEnabled = true;

  const hint = document.getElementById('interaction-hint');
  if (hint) {
    setTimeout(() => {
      hint.classList.add('visible');
    }, 2000);
  }

  document.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    createLoveBurst(event.clientX, event.clientY);

    if (hint) {
      hint.classList.remove('visible');
      hint.classList.add('hidden');
    }
  }, { passive: true });
}

function createLoveBurst(x, y) {
  const container = document.getElementById('floating-objects');
  if (!container) return;

  for (let i = 0; i < 8; i += 1) {
    const heart = document.createElement('div');
    heart.className = 'burst-heart';
    heart.textContent = HEART_SYMBOL;
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    heart.style.fontSize = `${0.95 + Math.random() * 0.75}rem`;
    heart.style.color = ['#e85a7f', '#f07194', '#d94f73'][Math.floor(Math.random() * 3)];

    const angle = Math.random() * Math.PI * 2;
    const distance = 30 + Math.random() * 95;
    heart.style.setProperty('--burst-x', `${Math.cos(angle) * distance}px`);
    heart.style.setProperty('--burst-y', `${Math.sin(angle) * distance}px`);
    heart.style.setProperty('--burst-rotate', `${-35 + Math.random() * 70}deg`);

    heart.addEventListener('animationend', () => heart.remove(), { once: true });
    container.appendChild(heart);
  }

  for (let i = 0; i < 6; i += 1) {
    const sparkle = document.createElement('div');
    sparkle.className = 'burst-sparkle';
    sparkle.textContent = SPARKLE_SYMBOL;
    sparkle.style.left = `${x}px`;
    sparkle.style.top = `${y}px`;

    const angle = Math.random() * Math.PI * 2;
    const distance = 18 + Math.random() * 60;
    sparkle.style.setProperty('--burst-x', `${Math.cos(angle) * distance}px`);
    sparkle.style.setProperty('--burst-y', `${Math.sin(angle) * distance}px`);

    sparkle.addEventListener('animationend', () => sparkle.remove(), { once: true });
    container.appendChild(sparkle);
  }
}

function playBackgroundMusic() {
  const musicParam = getURLParam('music');
  let audio = document.getElementById('bg-music');

  if (!audio && musicParam) {
    audio = document.createElement('audio');
    audio.id = 'bg-music';
    audio.preload = 'auto';
    audio.src = musicParam;
    document.body.appendChild(audio);
  }

  if (!audio) return;

  audio.loop = true;

  const tryPlay = () => {
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  };

  tryPlay();
  document.addEventListener('pointerdown', tryPlay, { once: true, passive: true });
}
