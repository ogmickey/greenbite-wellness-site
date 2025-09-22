/* === Workout Plan === */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById("workout-form");
  const workoutPlan = document.getElementById("workout-plan");

  let allWorkouts = [];

  // Load the workouts JSON
  fetch("json/workout.json")
    .then(res => {
      if (!res.ok) throw new Error("Failed to load workouts.json");
      return res.json();
    })
    .then(data => {
      allWorkouts = data.workouts;
    })
    .catch(err => {
      workoutPlan.innerHTML = `<p>Failed to load workouts.</p>`;
      console.error(err);
    });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const bodyPart = document.getElementById("body-part").value;
    const equipment = document.getElementById("equipment").value;
    const roundsInput = document.getElementById("rounds");
    let rounds = 1;
    if (roundsInput) {
      rounds = parseInt(roundsInput.value, 10);
      if (isNaN(rounds) || rounds < 1) {
        rounds = 1;
      }
    }

    // Ensure workouts data has been loaded
    if (!allWorkouts || allWorkouts.length === 0) {
      workoutPlan.innerHTML = `<p>Loading workouts... please wait.</p>`;
      return;
    }

    // Filter matching workouts
    const filtered = allWorkouts.filter(
      w => w.bodyPart === bodyPart && w.equipment === equipment
    );

    if (filtered.length === 0) {
      workoutPlan.innerHTML = `<p>No workouts found for selected options.</p>`;
      return;
    }

    // Build workout plan HTML
    let html = `<h3>Workout Plan (${rounds} round${rounds > 1 ? 's' : ''})</h3>`;

    for (let round = 1; round <= rounds; round++) {
      html += `<div><strong>Round ${round}</strong></div>`;
      
      // Shuffle filtered array
      const shuffled = filtered
        .slice()  // copy
        .sort(() => Math.random() - 0.5);

      // Choose up to 3 exercises or fewer if filtered too small
      const selected = shuffled.slice(0, Math.min(3, shuffled.length));

      selected.forEach(ex => {
        html += `
          <div class="exercise">
            <span>${ex.name}</span>
            <span>${ex.reps ? ex.reps : ''}</span>
          </div>
        `;
      });
    }

    workoutPlan.innerHTML = html;
  });
});