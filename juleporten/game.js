import {puzzles} from './gaader.js';

export function openGate(gateUrl, player, isOpen, returnWord) {
  const dialog = document.createElement('dialog');
  dialog.className = 'juleport';
  dialog.setAttribute('aria-labelledby', 'gate-title');
  dialog.innerHTML = `
    <header>
      <h2 id="gate-title">Juleporten</h2>
      <button id="easy-music-toggle" type="button" aria-pressed="true">Musik til</button>
      <button id="easy-close" type="button" aria-label="Luk Juleporten">Luk ×</button>
    </header>
    <div class="easy-stage">
      <img id="easy-gate" alt="Julelandet bag den lukkede, gyldne juleport">
      <img id="easy-village" hidden alt="Julemanden vinker fra stalden med sine rensdyr og den pakkede kane">
      <section id="easy-welcome" hidden>
        <p class="gate-label">Gåde 7 · 24 lys</p>
        <h3>Rejsen til Juleporten</h3>
        <p>Denne gåde er en rejse, der begynder med det første af noget. Jeres opgave er at finde det næste i rækken.</p>
        <p>Det næste hint er nummer to i en ny række. Nu skal I finde nummer tre.</p>
        <p>For hvert rigtigt svar tænder I et lys. Sådan fortsætter I, til I når vejs ende.</p>
        <p><strong>Svaret på gåden er det sidste svar i rækken.</strong></p>
        <p>Rigtig god fornøjelse!</p>
        <button id="easy-start">Start gåde 1</button>
      </section>
      <div class="easy-puzzle" hidden>
        <div id="easy-lights" aria-hidden="true"></div>
        <section class="easy-bench" aria-label="Juleportens gåder">
          <div id="easy-round">
            <div aria-live="polite" aria-atomic="true">
              <p id="easy-progress" class="gate-label"></p>
              <h3 id="easy-question"></h3>
            </div>
            <form id="easy-form">
              <label for="easy-answer">Hvad kommer efter?</label>
              <div><input id="easy-answer" required autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="80" enterkeyhint="go" aria-describedby="easy-question">
              <button aria-label="Tjek svar">→</button></div>
            </form>
            <p id="easy-feedback" role="status"></p>
          </div>
          <div id="easy-finished" hidden>
            <h3 tabindex="-1">Juleporten er åben!</h3>
            <p>I har tændt alle 24 lys. Jeres svar på gåde 7 er <strong></strong>.</p>
            <p id="easy-instructions"></p>
            <button id="easy-back">Tilbage til gåde 7</button>
          </div>
        </section>
      </div>
    </div>
    <audio id="easy-music" preload="none" loop></audio>
    <div class="easy-controls" hidden>
      <details id="easy-review">
        <summary>Spil en tidligere gåde igen</summary>
        <div id="easy-steps"></div>
        <button id="easy-resume">Fortsæt hvor I slap</button>
      </details>
      <button id="easy-restart">Start forfra</button>
    </div>`;
  const get = id => dialog.querySelector('#easy-' + id);
  const input = get('answer'), welcome = get('welcome'), finished = get('finished');
  const puzzle = dialog.querySelector('.easy-puzzle'), controls = dialog.querySelector('.easy-controls');
  const feedback = get('feedback'), review = get('review'), music = get('music');
  get('gate').src = gateUrl;
  get('village').src = new URL('./easy-one-santa-farewell.png', import.meta.url);
  music.src = new URL('./jingle-bells-lofi.m4a', import.meta.url);
  music.volume = 0.35;
  const key = 'julemysteriet-2026:port:' + player;
  const lights = puzzles.map(() => document.createElement('span'));
  get('lights').append(...lights);
  let progress = 0, word = '', musicEnabled = true, index, replay = null;
  try {
    musicEnabled = localStorage.getItem('juleporten-music') !== 'off';
    const saved = JSON.parse(localStorage.getItem(key));
    if (Number.isInteger(saved?.step) && saved.step > 0 && saved.step <= puzzles.length) {
      progress = saved.step;
      if (progress === puzzles.length) word = saved.word;
    }
  } catch { /* Spillet kan bruges uden lokal lagring. */ }

  function updateMusic() {
    get('music-toggle').textContent = musicEnabled ? 'Musik til' : 'Musik fra';
    get('music-toggle').setAttribute('aria-pressed', String(musicEnabled));
    if (musicEnabled && dialog.open && welcome.hidden && index < puzzles.length) {
      if (music.paused) music.play().catch(() => {});
    } else music.pause();
  }

  function show(next) {
    index = next;
    const complete = index === puzzles.length, lit = replay ?? progress;
    welcome.hidden = true;
    puzzle.hidden = false;
    controls.hidden = !progress;
    get('round').hidden = complete;
    finished.hidden = !complete;
    get('gate').hidden = lit === puzzles.length;
    get('village').hidden = !get('gate').hidden;
    lights.forEach((light, i) => light.classList.toggle('is-lit', i < lit));
    review.open = false;
    get('steps').replaceChildren(...puzzles.slice(0, progress).map((_, i) => {
      const button = document.createElement('button');
      button.textContent = i + 1;
      button.setAttribute('aria-label', 'Gåde ' + (i + 1));
      button.onclick = () => show(i);
      return button;
    }));
    updateMusic();
    if (complete) {
      finished.querySelector('strong').textContent = word;
      get('instructions').textContent = !isOpen ? 'Svarfristen er udløbet.'
        : player === 'preview' ? 'Her i forhåndsvisningen kan I ikke sende svar.'
        : player === 'guest' ? 'Log ind med jeres hold, og send svaret i kalenderen.'
        : 'Tryk på »Send svar« i kalenderen for at få point.';
      finished.querySelector('h3').focus();
    } else {
      get('progress').textContent = 'Gåde ' + (next + 1) + ' af ' + puzzles.length;
      get('question').textContent = puzzles[next][0];
      input.value = '';
      feedback.textContent = '';
      input.focus();
    }
  }

  const normalize = value => value.trim().normalize('NFC').toLocaleLowerCase('da-DK');
  async function check(submit) {
    const current = index;
    const guess = normalize(input.value);
    if (!guess || current >= puzzles.length) return;
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(guess));
    if (!dialog.open || index !== current || !welcome.hidden || guess !== normalize(input.value)) return;
    if (btoa(String.fromCharCode(...new Uint8Array(digest))) !== puzzles[current][1]) {
      if (submit) {
        feedback.textContent = 'Prøv igen. Hvad kommer som det næste i rækken?';
        input.select();
      }
      return;
    }
    const next = current + 1;
    if (replay !== null) replay = Math.max(replay, next);
    if (next > progress) {
      progress = next;
      if (next === puzzles.length) word = guess;
      try { localStorage.setItem(key, JSON.stringify({step: progress, word})); } catch {}
    }
    show(next);
  }
  function intro() {
    welcome.hidden = false;
    puzzle.hidden = controls.hidden = true;
    get('gate').hidden = false;
    get('village').hidden = true;
    get('start').focus({preventScroll:true});
    dialog.scrollTop = 0;
    updateMusic();
  }

  get('music-toggle').onclick = () => {
    musicEnabled = !musicEnabled;
    try { localStorage.setItem('juleporten-music', musicEnabled ? 'on' : 'off'); } catch {}
    updateMusic();
  };
  get('start').onclick = () => show(0);
  get('restart').onclick = () => { replay = 0; intro(); };
  get('resume').onclick = () => { replay = null; show(progress); };
  input.onclick = updateMusic;
  input.oninput = event => {
    feedback.textContent = '';
    updateMusic();
    if (!event.isComposing) check(false);
  };
  input.oncompositionend = () => check(false);
  get('form').onsubmit = event => { event.preventDefault(); check(true); };
  function cleanup() { music.pause(); dialog.remove(); }
  function close() {
    dialog.close();
    cleanup();
  }
  get('back').onclick = () => { close(); returnWord(word); };
  get('close').onclick = close;
  dialog.onclose = cleanup;
  document.body.append(dialog);
  dialog.showModal();
  if (progress) show(progress);
  else intro();
}
