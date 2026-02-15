const container = document.getElementById("toast-container");

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function getAdvice() {
  const res = await fetch("https://api.adviceslip.com/advice");
  const data = await res.json();
  return data.slip.advice;
}

async function createToast() {
  const advice = await getAdvice();

  const toast = document.createElement("div");
  toast.className = "toast";

  const btn = document.createElement("button");
  btn.textContent = "×";

  const text = document.createElement("p");
  text.textContent = advice;

  btn.onclick = () => toast.remove();

  toast.append(btn, text);
  container.appendChild(toast);

  setTimeout(() => toast.remove(), randomBetween(3000, 7000));
}

function generateRandomToast() {
  createToast();
  setTimeout(generateRandomToast, randomBetween(2000, 5000));
}

generateRandomToast();
