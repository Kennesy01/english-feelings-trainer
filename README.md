<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<title>English Feelings Trainer</title>
<style>
  body {
    font-family: Arial, sans-serif;
    background: #e8f6ff;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    margin: 0;
    padding: 0 15px;
  }
  h1 { color: #333; text-align: center; }
  input[type="text"] {
    padding: 10px; width: 320px; margin: 20px 0;
    border: 1px solid #ccc; border-radius: 6px; font-size: 16px;
  }
  .buttons { display: flex; gap: 20px; margin-bottom: 20px; flex-wrap: wrap; justify-content: center; }
  button {
    padding: 10px 20px; font-size: 16px;
    border: none; border-radius: 6px; cursor: pointer; transition: 0.3s;
  }
  .good { background: #4CAF50; color: #fff; }
  .good:hover { background: #45a049; }
  .bad { background: #f44336; color: #fff; }
  .bad:hover { background: #da190b; }
  #response {
    margin-top: 20px; font-size: 18px; color: #444;
    max-width: 500px; text-align: center;
  }
  .words {
    margin-top: 30px;
    background: #ffffff;
    padding: 20px;
    border-radius: 10px;
    max-width: 400px;
    box-shadow: 0 0 10px rgba(0,0,0,0.1);
  }
  .word {
    margin: 6px 0;
    padding: 6px;
    border-radius: 6px;
    cursor: pointer;
    transition: background 0.3s;
  }
  .word:hover { background: #f1f1f1; }
  .small { color: #777; font-size: 14px; margin-top: 10px; }
  #progress {
    margin-top: 15px;
    font-weight: bold;
    color: #333;
  }
  .bar-container {
    width: 100%; background: #ddd; border-radius: 6px; margin-top: 8px;
  }
  .bar {
    height: 20px;
    background: #4CAF50;
    border-radius: 6px;
    width: 0%;
    transition: width 0.4s ease;
  }
</style>
</head>
<body>

<h1>How are you today? / Как ты себя чувствуешь?</h1>

<input type="text" id="answer" placeholder="Напиши по-английски: I feel happy" />

<div class="buttons">
  <button class="good" onclick="handleClick('good')">I feel good</button>
  <button class="bad" onclick="handleClick('bad')">I feel bad</button>
</div>

<div id="response"></div>

<div class="words">
  <h3>🎯 New Words / Новые слова</h3>

  <div class="word" data-word="happy">😊 happy — счастливый</div>
  <div class="word" data-word="sad">😢 sad — грустный</div>
  <div class="word" data-word="tired">😴 tired — уставший</div>
  <div class="word" data-word="excited">🤩 excited — взволнованный</div>
  <div class="word" data-word="angry">😠 angry — сердитый</div>
  <div class="word" data-word="calm">😌 calm — спокойный</div>
  <div class="word" data-word="nervous">😬 nervous — нервный</div>
  <div class="word" data-word="surprised">😮 surprised — удивлённый</div>
  <div class="word" data-word="proud">😎 proud — гордый</div>
  <div class="word" data-word="bored">🥱 bored — скучающий</div>

  <div id="progress">Прогресс: 0 / 10 слов</div>
  <div class="bar-container"><div class="bar" id="progressBar"></div></div>

  <p class="small">Нажми на слово, чтобы услышать произношение и увеличить прогресс.</p>
</div>

<script>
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

function handleClick(feeling) {
  const input = document.getElementById("answer").value.trim();
  const responseDiv = document.getElementById("response");

  if (!input) {
    responseDiv.innerHTML = "💡 Напиши своё чувство по-английски (например: I feel happy).";
    return;
  }

  // Проверка на наличие I feel / I am
  if (!/^(i\s*(feel|am))/i.test(input)) {
    responseDiv.innerHTML =
      "⚡ Совет: Начни фразу с <b>I feel</b> или <b>I am</b>. Например: <i>I feel happy</i>.";
    return;
  }

  if (feeling === 'good') {
    responseDiv.innerHTML = `👍 Great! You wrote: "${input}". Excellent practice!`;
  } else {
    responseDiv.innerHTML = `😔 I see. You wrote: "${input}". Keep practicing, you'll feel better soon.`;
  }

  speak(input);
}

function speak(text) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  speechSynthesis.speak(utterance);
}
</script>

</body>
</html>
