const poem = [
  'Det knirker let på skolens tag.<br>En klokke slår et enkelt slag.<br>Fra kanen lyder det i kor<br>»Kom med en tur rundt om vor jord!«',
  'Ét sted er julen hvid af sne,<br>et andet kan I palmer se.<br>Ét rigtigt svar, et lille hop,<br>så går det mod det næste stop.',
  'Når kanen vender hjem mod nord,<br>så gem på rejsens sidste ord.<br>Det ord, der slutter jeres færd,<br>er tyve julepoint værd!',
];

export function openFlight(player, mode, onWord) {
  const key = 'julemysteriet-2026:kanetur:' + player;
  let stage = 1;
  try {
    const saved = Number(localStorage.getItem(key));
    if (Number.isInteger(saved) && saved >= 1 && saved <= 24) stage = saved;
  } catch { /* Spillet kan også spilles uden lokal lagring. */ }
  function save(next) {
    try { localStorage.setItem(key, String(next)); } catch {}
  }

  const modal = document.createElement('dialog');
  modal.className = 'juleport kanetur';
  modal.setAttribute('aria-labelledby', 'flight-title');
  modal.innerHTML = `
    <button class="close-flight" type="button" aria-label="Luk gåde 8">Luk ×</button>
    <div class="intro">
      <span class="stars" aria-hidden="true">✦</span>
      <h2 id="flight-title">Jorden rundt på 24 stop</h2>
      ${poem.map(verse => '<p>' + verse + '</p>').join('')}
      <button class="start-flight" type="button" autofocus>${stage === 1 ? 'Start kaneturen' : 'Fortsæt fra stop ' + stage} →</button>
      ${stage > 1 ? '<button class="restart" type="button">Start forfra</button>' : ''}
    </div>`;
  modal.querySelector('.close-flight').onclick = () => modal.close();
  modal.addEventListener('close', () => modal.remove(), {once:true});
  modal.querySelector('.start-flight').onclick = () => start(stage);
  const restart = modal.querySelector('.restart');
  if (restart) restart.onclick = () => start(1);
  document.body.append(modal);
  modal.showModal();

  function start(first) {
    const frame = document.createElement('iframe');
    frame.title = 'Julemandens gådespil';
    frame.kanetur = {
      stage: first, save, close: () => modal.close(),
      finishText: mode === 'team' ? 'Husk at trykke på »Send svar« i kalenderen.'
        : mode === 'guest' ? 'Log ind med jeres hold, og send ordet i gåde 8.' : 'I har besøgt alle 24 lande. Glædelig jul!',
      finishButton: mode === 'team' ? 'Brug ordet i gåde 8 →' : 'Tilbage til kalenderen',
      finish(word) {
        if (!modal.open) return;
        modal.close();
        if (mode === 'team') onWord(word);
      }
    };
    const header = document.createElement('header');
    header.innerHTML = '<h2 id="flight-title">Gåde 8 · Julemandens gådespil</h2>';
    frame.src = new URL('./index.html', import.meta.url).href;
    modal.classList.add('playing');
    modal.querySelector('.intro').replaceWith(header, frame);
    modal.scrollTop = 0;
    frame.focus();
  }
}
