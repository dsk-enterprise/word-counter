const textInput = document.getElementById("textInput");
const wordLimit = document.getElementById("wordLimit");
const limitMessage = document.getElementById("limitMessage");
const copyMessage = document.getElementById("copyMessage");

const wordCount = document.getElementById("wordCount");
const charCount = document.getElementById("charCount");
const charNoSpacesCount = document.getElementById("charNoSpacesCount");
const sentenceCount = document.getElementById("sentenceCount");
const paragraphCount = document.getElementById("paragraphCount");
const readingTime = document.getElementById("readingTime");
const speakingTime = document.getElementById("speakingTime");

const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");

const maxWords = 3000;

function getWords(text) {
  const trimmedText = text.trim();

  if (trimmedText === "") {
    return [];
  }

  return trimmedText.split(/\s+/);
}

function updateStats() {
  const text = textInput.value;
  const words = getWords(text);
  const totalWords = words.length;

  wordCount.textContent = totalWords;
  charCount.textContent = text.length;
  charNoSpacesCount.textContent = text.replace(/\s/g, "").length;

  const sentences = text
    .split(/[.!?]+/)
    .filter(sentence => sentence.trim().length > 0);

  sentenceCount.textContent = sentences.length;

  const paragraphs = text
    .split(/\n+/)
    .filter(paragraph => paragraph.trim().length > 0);

  paragraphCount.textContent = paragraphs.length;

  const estimatedReadingTime = Math.ceil(totalWords / 200);
  const estimatedSpeakingTime = Math.ceil(totalWords / 130);

  readingTime.textContent = totalWords === 0 ? "0 min" : `${estimatedReadingTime} min`;
  speakingTime.textContent = totalWords === 0 ? "0 min" : `${estimatedSpeakingTime} min`;

  wordLimit.textContent = `${totalWords} / ${maxWords} words`;

  if (totalWords > maxWords) {
    limitMessage.textContent = "You are over the 3000-word limit.";
    wordLimit.classList.add("over-limit");
  } else {
    limitMessage.textContent = "";
    wordLimit.classList.remove("over-limit");
  }
}

function clearText() {
  textInput.value = "";
  copyMessage.textContent = "";
  updateStats();
  textInput.focus();
}

function copyText() {
  const text = textInput.value;

  if (text.trim() === "") {
    copyMessage.textContent = "There is no text to copy.";
    return;
  }

  navigator.clipboard.writeText(text).then(() => {
    copyMessage.textContent = "Text copied to clipboard!";

    setTimeout(() => {
      copyMessage.textContent = "";
    }, 2000);
  });
}

textInput.addEventListener("input", updateStats);
clearBtn.addEventListener("click", clearText);
copyBtn.addEventListener("click", copyText);

updateStats();