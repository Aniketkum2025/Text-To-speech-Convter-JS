let speech = new SpeechSynthesisUtterance(); // Create object
let voices = [];
let voiceSelect = document.querySelector("select");

// Load voices
window.speechSynthesis.onvoiceschanged = () => {
  voices = window.speechSynthesis.getVoices();
  speech.voice = voices[0]; // Default voice

  // Populate dropdown
  voices.forEach((voice, i) => {
    let option = new Option(voice.name + " (" + voice.lang + ")", i);
    voiceSelect.options[i] = option;
  });
};

// Change voice
voiceSelect.addEventListener("change", () => {
  speech.voice = voices[voiceSelect.value];
});

// Speak text
document.querySelector("button").addEventListener("click", () => {
  speech.text = document.querySelector("textarea").value;
  window.speechSynthesis.speak(speech);
});
