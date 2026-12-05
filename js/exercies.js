// Exercise browser

const API_URL =
  "https://wger.de/api/v2/exerciseinfo/?limit=1000&language__code=en";
const MUSCLE_API_URL = "https://wger.de/api/v2/muscle/?limit=100";
const ENGLISH_LANGUAGE_ID = 2;
const PAGE_SIZE = 15;

const fallbackExercises = [
  {
    translations: [{ language: 2, name: "Bench Press" }],
    category: { name: "Chest" },
    equipment: [{ name: "Barbell" }],
    muscles: [{ id: 4, name_en: "Chest", name: "Pectoralis major" }],
  },
  {
    translations: [{ language: 2, name: "Squat" }],
    category: { name: "Legs" },
    equipment: [{ name: "Barbell" }],
    muscles: [{ id: 10, name_en: "", name: "Quadriceps femoris" }],
  },
  {
    translations: [{ language: 2, name: "Pull-up" }],
    category: { name: "Back" },
    equipment: [{ name: "Pull-up bar" }],
    muscles: [{ id: 12, name_en: "", name: "Latissimus dorsi" }],
  },
];

let exercises = [];
let visibleCount = PAGE_SIZE;

const loadMoreButton = document.querySelector("#load-more");
const exerciseGrid = document.querySelector("#exercise-grid");
const statusMessage = document.querySelector("#status-message");
const countMessage = document.querySelector("#exercise-count");
const searchInput = document.querySelector("#search-input");
const muscleFilter = document.querySelector("#muscle-filter");
const clearSearchButton = document.querySelector("#clear-search");

function getName(exercise) {
  const translation = exercise.translations.find(
    (t) => t.language === ENGLISH_LANGUAGE_ID,
  );
  return translation?.name || "Unnamed exercise";
}

async function loadMuscles() {
  try {
    const response = await fetch(MUSCLE_API_URL);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();

    for (const muscle of data.results) {
      const option = document.createElement("option");
      option.value = muscle.id;
      option.textContent = muscle.name_en || muscle.name;
      muscleFilter.append(option);
    }
  } catch (error) {
    console.error(error);
  }
}

async function loadExercises() {
  statusMessage.textContent = "Loading exercises...";
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    exercises = data.results;
    statusMessage.textContent = "";
  } catch (error) {
    console.error(error);
    exercises = fallbackExercises;
    statusMessage.textContent =
      "The server is not available, showing offline data.";
  }
  updateExercises();
}

function render(list) {
  exerciseGrid.textContent = "";

  for (const exercise of list) {
    const card = document.createElement("article");
    card.classList.add("exercise-card");

    const body = document.createElement("div");
    body.classList.add("card-body");

    const category = document.createElement("span");
    category.classList.add("category-badge");
    category.textContent = exercise.category?.name || "Uncategorized";

    const title = document.createElement("h2");
    title.textContent = getName(exercise);

    const equipment = document.createElement("p");
    equipment.classList.add("exercise-detail");
    equipment.textContent =
      "Equipment: " +
      (exercise.equipment.map((e) => e.name).join(", ") || "None listed");

    const muscles = document.createElement("p");
    muscles.classList.add("exercise-detail");
    muscles.textContent =
      "Muscles: " +
      (exercise.muscles.map((m) => m.name_en || m.name).join(", ") ||
        "Not specified");

    body.append(category, title, equipment, muscles);
    card.append(body);
    exerciseGrid.append(card);
  }
}

function updateExercises() {
  const search = searchInput.value.trim().toLowerCase();
  const muscleId = muscleFilter.value;

  const results = exercises.filter((exercise) => {
    const matchesName = getName(exercise).toLowerCase().includes(search);
    const matchesMuscle =
      muscleId === "" ||
      exercise.muscles.some((m) => String(m.id) === muscleId);
    return matchesName && matchesMuscle;
  });

  render(results.slice(0, visibleCount));

  if (results.length === 0) {
    countMessage.textContent = "No exercises found.";
  } else {
    const shown = Math.min(visibleCount, results.length);
    countMessage.textContent = `Showing ${shown} of ${results.length} exercises`;
  }

  loadMoreButton.hidden = visibleCount >= results.length;
}

function filtersChanged() {
  visibleCount = PAGE_SIZE;
  updateExercises();
}

searchInput.addEventListener("input", filtersChanged);
muscleFilter.addEventListener("change", filtersChanged);

clearSearchButton.addEventListener("click", () => {
  searchInput.value = "";
  muscleFilter.value = "";
  filtersChanged();
  searchInput.focus();
});

loadMoreButton.addEventListener("click", () => {
  visibleCount += PAGE_SIZE;
  updateExercises();
});

loadMuscles();
loadExercises();
