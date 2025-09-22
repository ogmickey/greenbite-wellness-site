/* === Hamburger Menu  === */

document.querySelectorAll('.accordion').forEach(btn => {
  btn.addEventListener('click', () => {
    const panel = btn.nextElementSibling;
    panel.style.display = panel.style.display === 'block' ? 'none' : 'block';
  });
});

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
navLinks.classList.toggle("open");});

/* === Slogan and Tips  === */

const SLOGANS = [
  "Eat clean, train dirty, live healthy.",
  "Small steps, big health.",
  "Fuel your day. Move your body. Calm your mind.",
  "Balance > perfection.",
  "Fresh food. Fresh mind."
];

function initHome() {
  // rotate slogans
  let i = 0;
  const el = document.getElementById('hero-slogan');

  function rotate() {
    el.classList.add('fade');
    setTimeout(() => {
      el.textContent = SLOGANS[i % SLOGANS.length];
      el.classList.remove('fade');
      i++;
    }, 300);
  }

  rotate();
  setInterval(rotate, 4000);

  // tip of day based on date
  const tips = [
    "Drink at least 8 cups of water today.",
    "Swap refined carbs for whole grains.",
    "Take a 10-minute walk after lunch.",
    "Aim for 7 to 9 hours of sleep tonight.",
    "Stretch for 5 minutes every morning."
  ];
  const todayIndex = (new Date()).getDate() % tips.length;

  document.getElementById('tip-of-day').textContent = tips[todayIndex];
  document.getElementById('tip-date').textContent = `Tip for ${new Date().toLocaleDateString()}`;
}

// Call the function after DOM is loaded
document.addEventListener('DOMContentLoaded', initHome);



/* === Mindfulness=== */

document.addEventListener("DOMContentLoaded", () => {
  /* === BREATHING CIRCLE ANIMATION === */
  const breathCircle = document.getElementById("breath-circle");
  const breathLengthSelect = document.getElementById("breath-length");
  const startBreathBtn = document.getElementById("start-breath");
  const stopBreathBtn = document.getElementById("stop-breath");

  let breathingInterval;

  function startBreathing() {
    const duration = parseInt(breathLengthSelect.value) * 1000;

    let step = 0;
    const phases = ["Inhale", "Hold", "Exhale"];

    breathingInterval = setInterval(() => {
      const currentPhase = phases[step % 3];

      if (currentPhase === "Inhale") {
        breathCircle.style.transform = "scale(1.2)";
      } else if (currentPhase === "Hold") {
        // Pause at current size
      } else {
        breathCircle.style.transform = "scale(1)";
      }

      step++;
    }, duration);

    startBreathBtn.disabled = true;
    stopBreathBtn.disabled = false;
  }

  function stopBreathing() {
    clearInterval(breathingInterval);
    breathCircle.style.transform = "scale(1)";
    startBreathBtn.disabled = false;
    stopBreathBtn.disabled = true;
  }

  startBreathBtn.addEventListener("click", startBreathing);
  stopBreathBtn.addEventListener("click", stopBreathing);

  /* === MEDITATION TIMER === */
  const display = document.getElementById("meditation-display");
  const minutesInput = document.getElementById("med-min");
  const startTimerBtn = document.getElementById("start-meditation");
  const resetTimerBtn = document.getElementById("reset-meditation");
  const message = document.getElementById("med-msg");

  let timer;
  let timeLeft = 0;

  function updateDisplay() {
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    display.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function startMeditation() {
    const minutes = parseInt(minutesInput.value);
    timeLeft = minutes * 60;

    updateDisplay();

    timer = setInterval(() => {
      timeLeft--;
      updateDisplay();

      if (timeLeft <= 0) {
        clearInterval(timer);
        message.textContent = "Session complete! Well done. ✅";
        incrementCompletedSessions();
      }
    }, 1000);

    startTimerBtn.disabled = true;
    resetTimerBtn.disabled = false;
    message.textContent = "";
  }

  function resetMeditation() {
    clearInterval(timer);
    timeLeft = parseInt(minutesInput.value) * 60;
    updateDisplay();
    message.textContent = "";
    startTimerBtn.disabled = false;
    resetTimerBtn.disabled = true;
  }

  startTimerBtn.addEventListener("click", startMeditation);
  resetTimerBtn.addEventListener("click", resetMeditation);
  updateDisplay(); // Set initial display

  /* === AMBIENT SOUND === */
  const ambientAudio = document.getElementById("ambient-audio");
  const toggleAudioBtn = document.getElementById("toggle-ambient");
  const muteAudioBtn = document.getElementById("mute-ambient");
  const status = document.getElementById("ambient-status");

  toggleAudioBtn.addEventListener("click", () => {
    if (ambientAudio.paused) {
      ambientAudio.play();
      toggleAudioBtn.textContent = "Pause Ambient";
      status.textContent = "Ambient sound playing...";
    } else {
      ambientAudio.pause();
      toggleAudioBtn.textContent = "Play Ambient";
      status.textContent = "Ambient sound paused.";
    }
  });

  muteAudioBtn.addEventListener("click", () => {
    ambientAudio.muted = !ambientAudio.muted;
    muteAudioBtn.textContent = ambientAudio.muted ? "Unmute" : "Mute";
    status.textContent = ambientAudio.muted ? "Muted" : "Playing...";
  });

  /* === TRACK COMPLETED SESSIONS === */
  function incrementCompletedSessions() {
    const key = "completedSessions";
    let count = localStorage.getItem(key) || 0;
    count = parseInt(count) + 1;
    localStorage.setItem(key, count);
    message.textContent += ` You've completed ${count} session${count > 1 ? "s" : ""}. 🌿`;
  }
});


/* === Recipe  === */

let recipes = [];

const recipeGrid = document.getElementById("recipes-grid");
const searchInput = document.getElementById("recipe-search");
const categorySelect = document.getElementById("recipe-category");
const modal = document.getElementById("recipe-modal");
const modalContent = document.getElementById("modal-content");
const closeModal = document.getElementById("close-modal");

// Fetch recipes from JSON
fetch("json/recipe.json")
    .then((res) => res.json())
    .then((data) => {
      recipes = data;
      renderRecipes(recipes);});

function renderRecipes(list) {
recipeGrid.innerHTML = "";
    if (list.length === 0) 
    {
      recipeGrid.innerHTML = "<p>No recipes found.</p>";
      return;
    }

    list.forEach((r) => 
    {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${r.img}" alt="${r.title}" style="cursor:pointer" />
        <h3>${r.title}</h3>`;

      // On click, show modal
      card.querySelector("img").addEventListener("click", () => showModal(r));
      recipeGrid.appendChild(card);
    });
}

    function filterRecipes() 
    {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const category = categorySelect.value;

        const filtered = recipes.filter((r) => {
            const matchesSearch = r.title.toLowerCase().includes(searchTerm);
            const matchesCat = category === "all" || r.category === category;
        return matchesSearch && matchesCat;
    });

    renderRecipes(filtered);
}

  function showModal(recipe) {
    modalContent.innerHTML = `
      <h2>${recipe.title}</h2>
      <p><strong>Description:</strong> ${recipe.description}</p>
      <p><strong>Ingredients:</strong><br>${recipe.ingredients.join("<br>")}</p>
      <p><strong>Steps:</strong><br>${recipe.steps.join("<br>")}</p>
      <p><strong>Nutrition:</strong> ${recipe.nutrition.calories} cal, ${recipe.nutrition.protein}g protein</p>`;
    modal.style.display = "flex";
  }

    closeModal.addEventListener("click", () => {
    modal.style.display = "none";});

// Close modal on outside click
modal.addEventListener("click", (e) => {
if (e.target === modal) modal.style.display = "none";});

// Filter events
searchInput.addEventListener("input", filterRecipes);
categorySelect.addEventListener("change", filterRecipes);

