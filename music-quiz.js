const quizWidth = 5160;
const quizHeight = 3648;
const pdfWidth = 1190.5512;
const pdfHeight = 841.692;
const secretColumn = 6;

// Grid lines measured on the quiz image. Rows follow the printed order.
const columns = [2483, 2653, 2826, 2996, 3169, 3340, 3511, 3684, 3857, 4028,
  4199, 4372, 4542, 4717, 4888, 5060];
const rowLines = [2261, 2434, 2604, 2778, 2948, 3119, 3292, 3465];
const rows = [
  { number: 2, start: 2, length: 6 },
  { number: 7, start: 3, length: 6 },
  { number: 1, start: 2, length: 6 },
  { number: 4, start: 0, length: 15 },
  { number: 3, start: 2, length: 9 },
  { number: 6, start: 2, length: 8 },
  { number: 5, start: 1, length: 8 },
];

async function readQuizData(imageUrl) {
  const response = await fetch(imageUrl);
  const bytes = new DataView(await response.arrayBuffer());
  if (bytes.byteLength < 33 || bytes.getUint32(0) !== 0x89504e47
      || bytes.getUint32(16) !== quizWidth || bytes.getUint32(20) !== quizHeight) return null;

  // Keep the music and clue text in the private PNG until the calendar releases it.
  const decoder = new TextDecoder();
  for (let offset = 8; offset + 12 <= bytes.byteLength;) {
    const length = bytes.getUint32(offset);
    const next = offset + 12 + length;
    if (next > bytes.byteLength) return null;
    if (bytes.getUint32(offset + 4) === 0x74455874) { // PNG tEXt
      const chunk = decoder.decode(new Uint8Array(bytes.buffer, offset + 8, length));
      if (chunk.startsWith('Julemusikquiz\0')) return JSON.parse(chunk.slice('Julemusikquiz\0'.length));
    }
    offset = next;
  }
  return null;
}

function place(element, x, y, width, height, imageWidth, imageHeight) {
  Object.assign(element.style, {
    left: x / imageWidth * 100 + '%',
    top: y / imageHeight * 100 + '%',
    width: width / imageWidth * 100 + '%',
    height: height / imageHeight * 100 + '%',
  });
}

function addMusicLinks(overlay, links) {
  for (const { label, id, rect: [x, y, width, height] } of links) {
    const link = document.createElement('a');
    link.className = 'music-quiz-link';
    link.href = 'https://www.youtube.com/watch?v=' + encodeURIComponent(id);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', label + ' (åbner i en ny fane)');
    place(link, x, pdfHeight - y - height, width, height, pdfWidth, pdfHeight);
    overlay.append(link);
  }
}

function addCrossword(overlay, clues) {
  const fields = rows.map(() => []);
  rows.forEach(({ number, start, length }, row) => {
    for (let col = start; col < start + length; col++) {
      const letter = col - start + 1;
      const secret = col === secretColumn;
      const input = document.createElement('input');
      input.type = 'text';
      input.maxLength = 1;
      input.autocomplete = 'off';
      input.autocapitalize = 'characters';
      input.spellcheck = false;
      input.className = secret ? 'music-quiz-cell music-quiz-cell-secret' : 'music-quiz-cell';
      const clue = letter === 1 ? ' ' + clues[number - 1] : '';
      input.setAttribute('aria-label', `Spørgsmål ${number}, bogstav ${letter} af ${length}.${clue}${secret ? ' Gyldent felt.' : ''}`);
      place(input, columns[col] + 4, rowLines[row] + 4, columns[col + 1] - columns[col] - 8,
        rowLines[row + 1] - rowLines[row] - 8, quizWidth, quizHeight);
      input.addEventListener('focus', () => input.select());
      input.addEventListener('input', () => {
        input.value = input.value.toLocaleUpperCase('da-DK').match(/\p{L}/u)?.[0] ?? '';
        if (input.value) fields[row][col + 1]?.focus();
      });
      input.addEventListener('paste', event => {
        const letters = event.clipboardData.getData('text').toLocaleUpperCase('da-DK').match(/\p{L}/gu);
        if (!letters?.length) return;
        event.preventDefault();
        let next = col;
        for (const value of letters) {
          if (!fields[row][next]) break;
          fields[row][next++].value = value;
        }
        (fields[row][next] ?? fields[row][next - 1]).focus();
      });
      input.addEventListener('keydown', event => {
        const targets = {
          ArrowLeft: fields[row][col - 1],
          ArrowRight: fields[row][col + 1],
          ArrowUp: fields[row - 1]?.[col],
          ArrowDown: fields[row + 1]?.[col],
          Backspace: input.value ? null : fields[row][col - 1],
        };
        const target = targets[event.key];
        if (!target) return;
        event.preventDefault();
        if (event.key === 'Backspace') target.value = '';
        target.focus();
      });
      fields[row][col] = input;
      overlay.append(input);
    }
  });
}

export async function createMusicQuizOverlay(imageUrl) {
  try {
    const quiz = await readQuizData(imageUrl);
    if (!quiz) return null;
    const overlay = document.createElement('div');
    overlay.className = 'music-quiz-overlay';
    overlay.setAttribute('role', 'group');
    overlay.setAttribute('aria-label', 'Musiklinks og krydsord');
    addMusicLinks(overlay, quiz.links);
    addCrossword(overlay, quiz.clues);
    return overlay;
  } catch {
    return null;
  }
}
