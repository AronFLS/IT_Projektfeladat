/* calculator */

const form = document.querySelector(".calculator-form");

function oneRepMax(weight, repetition) {
  if (!weight || !repetition || weight <= 0 || repetition <= 0) return;

  const result =
    repetition === 1
      ? weight
      : weight * (100 / (48.8 + 53.8 * Math.exp(-0.075 * repetition)));

  document.querySelectorAll("tbody tr").forEach((row) => {
    const percentResult = row.querySelector("[data-percent]");
    const weightResult = row.querySelector(".weightResult");

    if (percentResult && weightResult) {
      const szazalek = Number(percentResult.dataset.percent);
      weightResult.textContent = `${((result * szazalek) / 100).toFixed(1)} kg`;
    }
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const weight = Number(document.getElementById("weight").value);
  const repetition = Number(document.getElementById("repetition").value);

  oneRepMax(weight, repetition);
});
