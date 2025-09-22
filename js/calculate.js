/* === Calorie & nutrition Calculator === */

document.addEventListener('DOMContentLoaded', () => {
  console.log("✅ Greenbite calculator script loaded");

  const form = document.getElementById('calorie-form');
  const results = document.getElementById('calc-results');
  const messageBox = document.getElementById('message-box');

  const bmrVal = document.getElementById('bmr-val');
  const tdeeVal = document.getElementById('tdee-val');

  const carbsBar = document.getElementById('carbs-bar');
  const proteinBar = document.getElementById('protein-bar');
  const fatBar = document.getElementById('fat-bar');

  const carbsG = document.getElementById('carbs-g');
  const proteinG = document.getElementById('protein-g');
  const fatG = document.getElementById('fat-g');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const age = Number(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;
    const height = Number(document.getElementById('height').value);
    const weight = Number(document.getElementById('weight').value);
    const activity = Number(document.getElementById('activity').value);

    if (age < 10 || height < 50 || weight < 20 || isNaN(age) || isNaN(height) || isNaN(weight)) {
      messageBox.textContent = '⚠️ Please enter valid values.';
      messageBox.style.display = 'block';
      results.classList.add('hidden');
      return;
    } else {
      messageBox.style.display = 'none';
    }

    // BMR
    let bmr;
    if (gender === 'male') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    const tdee = bmr * activity;

    // Macros
    const carbsGrams = (tdee * 0.50) / 4;
    const proteinGrams = (tdee * 0.20) / 4;
    const fatGrams = (tdee * 0.30) / 9;

    bmrVal.textContent = Math.round(bmr);
    tdeeVal.textContent = Math.round(tdee);

    carbsG.textContent = `${Math.round(carbsGrams)} g / day`;
    proteinG.textContent = `${Math.round(proteinGrams)} g / day`;
    fatG.textContent = `${Math.round(fatGrams)} g / day`;

    // Animate bars
    const total = carbsGrams + proteinGrams + fatGrams;
    carbsBar.style.width = `${(carbsGrams / total) * 100}%`;
    proteinBar.style.width = `${(proteinGrams / total) * 100}%`;
    fatBar.style.width = `${(fatGrams / total) * 100}%`;

    results.classList.remove('hidden');
  });
});

