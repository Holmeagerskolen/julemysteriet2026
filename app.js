import {createClient} from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
import {url,key} from './config.js';
import { displayTeamName } from './team-name.js';
import { defaultPuzzlePoints } from './puzzle-points.js';
import { createMusicQuizOverlay } from './music-quiz.js?v=2';
const client=createClient(url,key);
const grid=document.querySelector('#puzzle-grid');
const previewRequested = new URLSearchParams(window.location.search).get('preview') === '1';
const previewStatus = document.querySelector('#preview-status');
const dates = ['2026-11-30', '2026-12-03', '2026-12-07', '2026-12-10',
  '2026-12-14', '2026-12-17', '2026-12-21', '2026-12-24'];
let activeTeam = null;
let playerId = null;
let calendarRequest = 0;
const imageUrls = new Map();
const puzzleDialog = document.querySelector('#puzzle-dialog');
const enlargedImage = document.querySelector('#enlarged-puzzle');
const enlargedTitle = document.querySelector('#enlarged-title');
const galleryPosition = document.querySelector('#gallery-position');
const galleryPrev = document.querySelector('#gallery-prev');
const galleryNext = document.querySelector('#gallery-next');
const galleryImageNext = document.querySelector('#gallery-image-next');
const galleryViewport = document.querySelector('#gallery-viewport');
const galleryOverlay = document.querySelector('#gallery-overlay');
const musicQuizHint = document.querySelector('#music-quiz-hint');
const musicQuizzes = new Map();
let galleryImages = [];
let galleryIndex = 0;
let galleryNumber;
let galleryRequest = 0;

async function showSlide(index) {
  const request = ++galleryRequest;
  galleryIndex = index;
  galleryImageNext.hidden = true;
  galleryViewport.classList.remove('has-music-quiz');
  galleryViewport.scrollLeft = 0;
  galleryOverlay.replaceChildren();
  musicQuizHint.hidden = true;
  galleryPrev.disabled = index === 0;
  galleryNext.disabled = index === galleryImages.length - 1;
  enlargedImage.removeAttribute('src');
  enlargedImage.alt = '';
  const label = (index + 1) + ' af ' + galleryImages.length;
  galleryPosition.textContent = label;
  try {
    const url = await imageUrl(galleryImages[index]);
    if (request !== galleryRequest || !puzzleDialog.open) return;
    let quiz = null;
    if (galleryNumber === 4 && index === 1) {
      if (!musicQuizzes.has(url)) musicQuizzes.set(url, createMusicQuizOverlay(url));
      quiz = await musicQuizzes.get(url);
      if (request !== galleryRequest || !puzzleDialog.open) return;
    }
    enlargedImage.src = url;
    enlargedImage.alt = 'Gåde ' + galleryNumber + ', billede ' + (index + 1);
    if (quiz) {
      enlargedImage.alt = 'Julemusikquiz. Find det hemmelige ord.';
      galleryOverlay.append(quiz);
      galleryViewport.classList.add('has-music-quiz');
      musicQuizHint.hidden = false;
    }
  } catch {
    if (request === galleryRequest) galleryPosition.textContent = label + ' · Billedet kunne ikke hentes.';
  }
}

enlargedImage.addEventListener('load', () => {
  galleryImageNext.hidden = !puzzleDialog.open || ![1, 2, 3].includes(galleryNumber)
    || galleryIndex !== 0 || galleryImages.length < 2;
});
galleryImageNext.addEventListener('click', () => {
  galleryNext.focus();
  showSlide(1);
});

galleryPrev.addEventListener('click', () => showSlide(galleryIndex - 1));
galleryNext.addEventListener('click', () => showSlide(galleryIndex + 1));
puzzleDialog.addEventListener('keydown', event => {
  if (event.defaultPrevented || galleryOverlay.contains(event.target)) return;
  if (event.key === 'ArrowLeft' && !galleryPrev.disabled) showSlide(galleryIndex - 1);
  if (event.key === 'ArrowRight' && !galleryNext.disabled) showSlide(galleryIndex + 1);
});
let nextCalendarUpdate;

async function load() {
  const request = ++calendarRequest;
  let preview = false;
  if (previewRequested) {
    const {data: isAdmin} = await client.rpc('is_admin');
    preview = isAdmin === true;
  }
  const {data, error} = preview
    ? await client.from('puzzles').select('number,opens_at,closes_at,points,puzzle_path,puzzle_paths')
    : await client.rpc('public_puzzle_gallery');
  if (request !== calendarRequest) return;
  previewStatus.hidden = !previewRequested;
  if (previewRequested) {
    previewStatus.textContent = preview
      ? 'Administratorvisning · Gemte gåder vises som åbne. Der kan ikke indsendes svar her.'
      : 'Forhåndsvisningen kræver, at du er logget ind som administrator.';
  }
  if (error) {
    grid.textContent = 'Gåderne kunne ikke indlæses. Prøv igen senere.';
    return;
  }

  clearTimeout(nextCalendarUpdate);
  const now = Date.now();
  let nextChange = Math.min(...data.flatMap(puzzle => [
    Date.parse(puzzle.opens_at), Date.parse(puzzle.closes_at),
  ]).filter(time => time > now));
  // Prøv igen, hvis enheden er lidt foran serveren ved åbningen.
  if (data.some(p => [7, 8].includes(p.number) && !p.puzzle_path && Date.parse(p.opens_at) <= now && now < Date.parse(p.closes_at))) {
    nextChange = Math.min(nextChange, now + 15000);
  }
  if (!preview && Number.isFinite(nextChange)) {
    nextCalendarUpdate = setTimeout(load, Math.min(nextChange - now + 1000, 2147483647));
  }

  const cards = document.createDocumentFragment();
  const dateFormat = new Intl.DateTimeFormat('da-DK', {
    timeZone: 'Europe/Copenhagen', dateStyle: 'medium', timeStyle: 'short',
  });
  for (let number = 1; number <= dates.length; number++) {
    const puzzle = data.find(row => row.number === number);
    // Gåde 7 og 8 frigives af serveren, også hvis elevens ur går forkert.
    const hasOpened = puzzle && (preview || ([7, 8].includes(number) ? !!puzzle.puzzle_path : now >= Date.parse(puzzle.opens_at)));
    const isOpen = hasOpened && (preview || now < Date.parse(puzzle.closes_at));
    const card = document.createElement('article');
    card.className = 'puzzle-card';

    const title = document.createElement('div');
    title.className = 'card-top';
    title.textContent = 'GÅDE ' + String(number).padStart(2, '0') + ' ✧';
    card.append(title);

    if (!hasOpened) {
      const gift = document.createElement('div');
      gift.className = 'puzzle-gift';
      gift.textContent = '🎁';
      gift.setAttribute('aria-hidden', 'true');
      card.append(gift);
    } else if (number === 7 && puzzle.puzzle_path) {
      card.append(gateButton(puzzle.puzzle_path, preview, isOpen));
    } else if (number === 8 && puzzle.puzzle_path) {
      card.append(flightButton(preview, isOpen));
    } else if (puzzle.puzzle_path) {
      const paths = puzzle.puzzle_paths?.[0] === puzzle.puzzle_path
        ? puzzle.puzzle_paths
        : [puzzle.puzzle_path];
      card.append(puzzlePreview(paths, number));
    }

    const date = document.createElement('strong');
    const opensAt = puzzle?.opens_at ?? dates[number - 1] + 'T08:00:00+01:00';
    date.textContent = dateFormat.format(new Date(opensAt)).toLocaleUpperCase('da-DK');
    const state = document.createElement('p');
    state.textContent = !hasOpened ? 'Åbner snart' : isOpen ? 'Åben' : 'Lukket';
    card.append(date, state);

    const points = document.createElement('span');
    points.className = 'points';
    points.textContent = (puzzle?.points ?? defaultPuzzlePoints(number)) + ' POINT';
    card.append(points);

    if (number === dates.length) {
      const deadline = document.createElement('p');
      deadline.className = 'puzzle-deadline';
      const deadlineTime = document.createElement('strong');
      const closesAt = puzzle?.closes_at ?? '2026-12-31T08:00:00+01:00';
      deadlineTime.textContent = new Intl.DateTimeFormat('da-DK', {
        timeZone: 'Europe/Copenhagen', dateStyle: 'long', timeStyle: 'short',
      }).format(new Date(closesAt));
      deadline.append('Svar inden ', deadlineTime, '.');
      card.append(deadline);
    }

    if (puzzle) {
      if (hasOpened && !isOpen && puzzle.solution_path) {
        card.append(imageDownload(puzzle.solution_path, 'loesning-' + number + '.png', 'Download løsningen'));
      }
      if (preview) {
        card.append(answerForm(number, null, true));
      } else if (activeTeam) {
        const bonus = number === 2 && hasOpened ? document.createElement('div') : null;
        if (isOpen) card.append(answerForm(number, bonus));
        if (bonus) {
          card.append(bonus);
          showPuzzleBonus(bonus);
        }
      }
    }
    cards.append(card);
  }
  grid.replaceChildren(cards);
}

function flightButton(preview, isOpen) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'kanetur-button';
  button.innerHTML = '<img src="kanetur/forside.webp" alt=""><span>Åbn Julemandens gådespil</span>';
  button.onclick = async () => {
    button.disabled = true;
    try {
      const {openFlight} = await import('./kanetur/open.js?v=1');
      if (!button.isConnected) return;
      const mode = preview || !isOpen ? 'practice' : activeTeam ? 'team' : 'guest';
      openFlight(preview ? 'preview' : playerId ?? 'guest', mode, word => {
        const input = grid.querySelector('.kanetur-button')?.closest('article').querySelector('.answer-form input:enabled');
        if (word && input) {
          input.value = word;
          input.focus();
        }
      });
    } catch {
      button.querySelector('span').textContent = 'Prøv at åbne igen';
    } finally {
      button.disabled = false;
    }
  };
  return button;
}

function gateButton(path, preview, isOpen) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'gate-button';
  button.innerHTML = '<img alt="" hidden><span>Åbn Juleporten</span>';
  const img = button.querySelector('img');
  imageUrl(path).then(url => {
    img.src = url;
    img.hidden = false;
  }).catch(() => {}); // Knappen kan stadig åbne spillet og prøve igen.
  button.addEventListener('click', async () => {
    button.disabled = true;
    try {
      const [{openGate}, gate] = await Promise.all([import('./juleporten/game.js?v=2'), imageUrl(path)]);
      if (!button.isConnected) return;
      openGate(gate, preview ? 'preview' : playerId ?? 'guest', isOpen, word => {
        const answer = grid.querySelector('.gate-button')?.closest('article').querySelector('.answer-form input:enabled');
        if (word && answer) {
          answer.value = word;
          answer.focus();
        }
      });
    } catch {
      button.querySelector('span').textContent = 'Prøv at åbne igen';
    } finally {
      button.disabled = false;
    }
  });
  return button;
}

function imageUrl(path) {
  if (!imageUrls.has(path)) {
    const pending = client.storage.from('puzzle-images').download(path)
      .then(({data, error}) => {
        if (error) throw error;
        return URL.createObjectURL(data);
      }).catch(error => {
        imageUrls.delete(path);
        throw error;
      });
    imageUrls.set(path, pending);
  }
  return imageUrls.get(path);
}

function imageDownload(path, filename, label) {
  const link = document.createElement('a');
  link.href = '#';
  link.download = filename;
  link.textContent = label + ' ↗';
  link.addEventListener('click', async event => {
    if (link.protocol === 'blob:') return;
    event.preventDefault();
    try {
      link.href = await imageUrl(path);
      link.textContent = label + ' ↗';
      link.click();
    } catch {
      link.textContent = 'Billedet kunne ikke hentes. Prøv igen.';
    }
  });
  return link;
}

function puzzlePreview(paths, number) {
  const preview = document.createElement('button');
  preview.type = 'button';
  preview.className = 'puzzle-preview';
  preview.setAttribute('aria-label', 'Vis gåde ' + number + ' i større format');
  preview.hidden = true;
  const thumbnail = document.createElement('img');
  thumbnail.alt = '';
  preview.append(thumbnail);
  imageUrl(paths[0]).then(url => {
    thumbnail.src = url;
    preview.hidden = false;
  }).catch(() => {
    // Leave the preview hidden if the image could not be loaded.
  });
  preview.addEventListener('click', () => {
    enlargedTitle.textContent = 'Gåde ' + number;
    puzzleDialog.classList.toggle('puzzle-dialog-wide', number === 4);
    galleryNumber = number;
    galleryImages = paths;
    puzzleDialog.showModal();
    showSlide(0);
  });
  return preview;
}

const status = document.querySelector('#team-status');
const headerTeam = document.querySelector('#header-team');
const headerLogin = document.querySelector('a.header-login');
const headerLogout = document.querySelector('#header-logout');
const authPanel = document.querySelector('#team-auth');
const signin = document.querySelector('#signin');
const createForm = document.querySelector('#create-team');
const logout = document.querySelector('#team-logout');
const rosterFields = document.querySelector('#roster-fields');
const addMember = document.querySelector('#add-member');
const saveTeam = document.querySelector('#save-team');
const teamToPuzzles = document.querySelector('#team-to-puzzles');
const accountEmail = username => username.trim().toLowerCase() + '@julemysteriet.invalid';

function appendMember(value = '') {
  const index = rosterFields.children.length;
  const label = document.createElement('label');
  label.textContent = index === 0 ? 'Holdkaptajn' : 'Medlem ' + (index + 1);
  const input = document.createElement('input');
  input.name = 'member';
  input.maxLength = 50;
  input.required = index === 0;
  input.value = value;
  label.append(input);
  rosterFields.append(label);
  addMember.disabled = index + 1 >= 50;
  return input;
}

addMember.addEventListener('click', () => appendMember().focus());
const rows = document.querySelector('#leaderboard-rows');
let sessionRequest = 0;

async function loadBoard() {
  const {data, error} = await client.rpc('leaderboard');
  rows.replaceChildren();
  if (error || !data.length) {
    rows.textContent = error ? 'Pointtavlen kunne ikke hentes.' : 'Der er endnu ingen tilmeldte hold.';
    return;
  }
  let placement = 1;
  data.forEach((team, index) => {
    if (index && team.points !== data[index - 1].points) placement = index + 1;
    const row = document.createElement('div');
    row.className = 'board-label';
    const name = document.createElement('span');
    name.textContent = placement + '. ' + displayTeamName(team.name);
    const points = document.createElement('strong');
    points.textContent = team.points;
    row.append(name, points);
    rows.append(row);
  });
}

async function showSession(session) {
  if (previewRequested && !session) {
    if (puzzleDialog.open) puzzleDialog.close();
    grid.replaceChildren();
  }
  const request = ++sessionRequest;
  const result = session ? await client.rpc('my_team_roster') : {};
  if (request !== sessionRequest) return;
  if (playerId !== (session?.user.id ?? null)) document.querySelector('dialog.juleport')?.close();
  playerId = session?.user.id ?? null;
  activeTeam = result.data?.name ?? null;
  if (session && !result.error) {
    createForm.team_name.value = activeTeam ?? '';
    const members = result.data?.members ?? [];
    rosterFields.replaceChildren();
    for (let i = 0; i < Math.max(4, members.length); i++) appendMember(members[i]);
    saveTeam.textContent = activeTeam ? 'Gem ændringer' : 'Opret hold ↗';
  }
  authPanel.hidden = Boolean(session);
  headerTeam.textContent = session ? 'Mit hold' : 'Opret dit hold';
  headerLogin.hidden = Boolean(session);
  headerLogout.hidden = !session;
  createForm.hidden = !session || Boolean(result.error);
  if (!session) {
    teamToPuzzles.hidden = true;
    createForm.querySelector('[role=status]').textContent = '';
  }
  logout.hidden = !session;
  status.textContent = result.error ? 'Holdet kunne ikke hentes. Prøv at genindlæse siden.'
    : activeTeam ? 'Du er logget ind for holdet ' + displayTeamName(activeTeam) + '.'
    : session ? 'Du er logget ind. Vælg et navn til jeres hold.' : '';
  load();
}

function handleForm(form, handler) {
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const button = form.querySelector('button:not([type=button])');
    if (button.disabled) return;
    const feedback = form.querySelector('[role=status]') ?? status;
    feedback.textContent = '';
    button.disabled = true;
    form.setAttribute('aria-busy', 'true');
    try {
      await handler(form, feedback);
    } catch {
      feedback.textContent = 'Forbindelsen blev afbrudt. Prøv igen.';
    } finally {
      button.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });
}

handleForm(document.querySelector('#signup'), async (form, feedback) => {
  const username = form.username.value.trim().toLowerCase();
  const password = form.password.value;
  if (new TextEncoder().encode(password).length > 72) {
    feedback.textContent = 'Vælg en kortere adgangskode.';
    return;
  }
  const {error} = await client.functions.invoke('register-player', {body: {username, password}});
  if (error) {
    const code = error.context?.status;
    feedback.textContent = code === 409 ? 'Brugernavnet er optaget. Vælg et andet.'
      : code === 429 ? 'Der er oprettet mange konti fra denne forbindelse. Prøv igen senere.'
      : 'Kontoen kunne ikke oprettes. Prøv igen.';
    return;
  }
  form.reset();
  signin.username.value = username;
  signin.password.value = '';
  signin.querySelector('[role=status]').textContent = 'Kontoen er oprettet. Log ind for at oprette dit hold.';
  signin.password.focus();
});

handleForm(signin, async (form, feedback) => {
  const username = form.username.value.trim().toLowerCase();
  if (!/^[a-z0-9_-]{3,30}$/.test(username)) {
    feedback.textContent = 'Forkert brugernavn eller adgangskode.';
    return;
  }
  const {error} = await client.auth.signInWithPassword({
    email: accountEmail(username), password: form.password.value,
  });
  if (!error) form.reset();
  else if (error.code === 'invalid_credentials') {
    feedback.textContent = 'Forkert brugernavn eller adgangskode.';
  } else if (error.status === 429) {
    feedback.textContent = 'For mange loginforsøg. Prøv igen om lidt.';
  } else {
    feedback.textContent = 'Du kunne ikke logge ind lige nu. Prøv igen.';
  }
});

handleForm(createForm, async (form, feedback) => {
  teamToPuzzles.hidden = true;
  const teamName = form.team_name.value.trim();
  if (teamName.length < 2) {
    feedback.textContent = 'Holdnavnet skal være mindst to tegn.';
    return;
  }
  const members = new FormData(form).getAll('member').map(name => name.trim());
  if (!members[0]) {
    feedback.textContent = 'Skriv et navn eller kaldenavn til holdkaptajnen.';
    return;
  }
  const {error} = await client.rpc('save_team_roster', {
    team_name: teamName, roster: members.filter(Boolean),
  });
  if (error) {
    feedback.textContent = error.code === '23505' ? 'Holdnavnet er allerede taget. Vælg et andet.'
      : 'Holdet kunne ikke oprettes. Prøv igen.';
    return;
  }
  const {data} = await client.auth.getSession();
  await showSession(data.session);
  feedback.textContent = 'Holdet er gemt.';
  teamToPuzzles.hidden = false;
  loadBoard();
});

async function signOut() {
  const {error} = await client.auth.signOut({scope: 'local'});
  if (error) {
    status.textContent = 'Du kunne ikke logges ud. Prøv igen.';
    status.scrollIntoView({block: 'center'});
  }
}

logout.addEventListener('click', signOut);
headerLogout.addEventListener('click', signOut);

function answerForm(number, bonus, preview = false) {
  const form = document.createElement('form');
  form.className = 'answer-form';
  form.innerHTML = '<label>Jeres svar<input name="guess" required></label><button class="button button-green">Send svar</button><p role="status"></p>';
  if (preview) {
    form.querySelector('input').disabled = true;
    form.querySelector('button').disabled = true;
    return form;
  }
  handleForm(form, async () => {
    const {data, error} = await client.rpc('submit_answer', {
      p_number: number, guess: form.guess.value.trim(),
    });
    const messages = {
      correct: 'Rigtigt! Holdet har fået point.',
      incorrect: 'Det var ikke det rigtige svar. Prøv igen.',
      already_solved: 'Jeres hold har allerede fået point for denne gåde.',
      closed: 'Gåden er ikke åben for svar.',
      no_team: 'Log ind og opret et hold for at svare.',
    };
    form.querySelector('[role="status"]').textContent = error ? 'Svaret kunne ikke sendes. Prøv igen.' : messages[data];
    if (data === 'correct' || data === 'already_solved') {
      form.guess.disabled = true;
      form.querySelector('button').hidden = true;
      if (bonus) showPuzzleBonus(bonus);
    }
    if (data === 'correct') loadBoard();
  });
  return form;
}

async function showPuzzleBonus(container) {
  const {data, error} = await client.rpc('puzzle_two_bonus_status');
  if (error || data === 'locked') return;
  container.replaceChildren();
  if (data === 'solved') {
    container.textContent = 'Hemmeligt bonusspørgsmål løst · 5 ekstra point';
    return;
  }

  const form = document.createElement('form');
  form.className = 'answer-form';
  form.innerHTML = '<label>Fortsæt! Der er et hemmeligt svar gemt dybere i gåden. <span>5 ekstra point</span><input name="guess" required></label><button class="button button-green">Send bonussvar</button><p role="status"></p>';
  handleForm(form, async (currentForm, feedback) => {
    const {data, error} = await client.rpc('submit_puzzle_two_bonus', {guess: currentForm.guess.value.trim()});
    const messages = {
      correct: 'Rigtigt! Holdet har fået 5 ekstra point.',
      incorrect: 'Det var ikke det rigtige bonussvar. Prøv igen.',
      already_solved: 'Jeres hold har allerede fået de 5 ekstra point.',
      locked: 'Bonussvaret er ikke tilgængeligt lige nu.',
    };
    feedback.textContent = error ? 'Bonussvaret kunne ikke sendes. Prøv igen.' : messages[data];
    if (data === 'correct' || data === 'already_solved') {
      currentForm.guess.disabled = true;
      currentForm.querySelector('button').hidden = true;
      loadBoard();
    }
  });
  container.append(form);
}

client.auth.onAuthStateChange((event, session) => {
  if (['INITIAL_SESSION', 'SIGNED_IN', 'SIGNED_OUT'].includes(event)) {
    setTimeout(() => showSession(session), 0);
  }
});
loadBoard();
