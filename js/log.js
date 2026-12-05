const API_URL = "https://jsonplaceholder.typicode.com/posts";

const form = document.querySelector("#logpr-form");
const log_status = document.querySelector("#log_status");

async function submit(data) {
  log_status.textContent = "Submitting...";
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const message = await response.json();
    log_status.textContent = `Personal best logged successfully! PB id: ${message.id}.`;
    form.reset();
  } catch (error) {
    console.error(error);
    log_status.textContent = "Submitting failed! Try again!";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = {
    name: document.querySelector("#name").value,
    email: document.querySelector("#email").value,
    exercise: document.querySelector("#exercise").value,
    weight: Number(document.querySelector("#weight").value),
    repetition: Number(document.querySelector("#repetition").value),
    date: document.querySelector("#date").value,
    description: document.querySelector("#description").value,
    worldrecord: document.querySelector("#worldrecord").checked,
  };

  submit(data);
});
