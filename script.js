const wordElements = document.querySelectorAll(".word");
const TOTAL_WORDS = wordElements.length;
let learnedWords = new Set(JSON.parse(localStorage.getItem("learnedWords") || "[]"));

const progressDiv = document.getElementById("progress");
const progressBar = document.getElementById("progressBar");

function updateProgress() {
  const count = learnedWords.size;
  progressDiv.textContent = `Прогресс: ${count} / ${TOTAL_WORDS} слов`;
  progressBar.style.width = `${(count / TOTAL_WORDS) * 100}%`;
}
updateProgress();

// Обработчик кликов на слова
wordElements.forEach(el => {
  el.addEventListener("click", () => {
    const w = el.dataset.word;
    speak(w);
    if (!learnedWords.has(w)) {
      learnedWords.add(w);
      localStorage.setItem("learnedWords", JSON.stringify([...learnedWords]));
      updateProgress();
    }
  });
});

function safeShowResponse(text, feeling) {
  const responseDiv = document.getElementById("response");
  responseDiv.textContent = "";
  const emoji = feeling === 'good' ? '👍' : '😔';
  const p = document.createElement('p');
  p.textContent = `${emoji} You wrote: "${text}".`;
  responseDiv.appendChild(p);

  const note = document.createElement('div');
  note.textContent = (feeling === 'good')
    ? 'Excellent practice!'
    : 'Keep practicing, you\'ll feel better soon.';
  responseDiv.appendChild(note);
}

function handleClick(feeling) {
  const input = document.getElementById("answer").value.trim();

  if (!input) {
    safeShowResponse('💡 Напиши своё чувство по-английски (например: I feel happy).', feeling);
    return;
  }

  if (!/^(i\s*(feel|am))/i.test(input)) {
    safeShowResponse('⚡ Совет: Начни фразу с I feel или I am. Например: I feel happy.', feeling);
    return;
  }

  safeShowResponse(input, feeling);
  speak(input);
}

function speak(text) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  speechSynthesis.speak(utterance);
}
