const phaseCards = document.querySelectorAll(".phase-card");
const allBoxes = document.querySelectorAll(".phase-body input[type='checkbox']");
const progressNumber = document.getElementById("progress-number");
const progressFill = document.getElementById("progress-fill");

function updateProgress() {
  let completed = 0;
  allBoxes.forEach((box) => {
    if (box.checked) completed++;
  });

  const total = allBoxes.length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  progressNumber.textContent = percentage + "%";
  progressFill.style.width = percentage + "%";

  phaseCards.forEach((card) => {
    const boxes = card.querySelectorAll("input[type='checkbox']");
    const done = Array.from(boxes).filter((box) => box.checked).length;
    const count = card.querySelector(".phase-count");
    count.textContent = done + "/" + boxes.length;

    if (done === boxes.length) {
      card.querySelector(".phase-number").style.background = "#e8f6ed";
      card.querySelector(".phase-number").style.color = "#218d64";
    } else {
      card.querySelector(".phase-number").style.background = "";
      card.querySelector(".phase-number").style.color = "";
    }
  });
}

phaseCards.forEach((card) => {
  const heading = card.querySelector(".phase-head");
  heading.addEventListener("click", () => {
    card.classList.toggle("open");
  });
});

allBoxes.forEach((box) => {
  box.addEventListener("change", updateProgress);
});

document.getElementById("reset-progress").addEventListener("click", () => {
  allBoxes.forEach((box) => {
    box.checked = false;
  });
  updateProgress();
});

updateProgress();
