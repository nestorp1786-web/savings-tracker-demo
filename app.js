const GOAL = 900;
const STORAGE_KEY = "loq_savings_entries";

const form = document.getElementById("entry-form");
const descInput = document.getElementById("desc");
const amountInput = document.getElementById("amount");
const historyList = document.getElementById("history-list");
const totalSavedEl = document.getElementById("total-saved");
const remainingEl = document.getElementById("remaining");
const progressTextEl = document.getElementById("progress-text");
const progressFillEl = document.getElementById("progress-fill");
const clearBtn = document.getElementById("clear-btn");

let entries = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

function saveAndRender() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  render();
}

function render() {
  const total = entries.reduce((sum, e) => sum + e.amount, 0);
  const remaining = Math.max(0, GOAL - total);
  const percent = Math.min(100, (total / GOAL) * 100);

  totalSavedEl.textContent = `$${total.toFixed(2)}`;
  remainingEl.textContent = `$${remaining.toFixed(2)}`;
  progressTextEl.textContent = `${percent.toFixed(1)}%`;
  progressFillEl.style.width = `${percent}%`;

  if (entries.length === 0) {
    historyList.innerHTML = `<li style="color:#a7b0c0;">No entries yet. Add your first saving above.</li>`;
    return;
  }

  historyList.innerHTML = entries
    .map(
      (e, index) => `
      <li>
        <div>
          <strong>${e.desc}</strong>
          <div style="font-size:0.8rem;color:#a7b0c0;">${e.date}</div>
        </div>
        <div style="display:flex;align-items:center;gap:0.75rem;">
          <span>+$${e.amount.toFixed(2)}</span>
          <button type="button" class="danger" onclick="deleteEntry(${index})">×</button>
        </div>
      </li>`
    )
    .join("");
}

window.deleteEntry = function (index) {
  entries.splice(index, 1);
  saveAndRender();
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const desc = descInput.value.trim();
  const amount = parseFloat(amountInput.value);
  if (!desc || isNaN(amount) || amount <= 0) return;

  entries.unshift({
    desc,
    amount,
    date: new Date().toLocaleDateString()
  });

  form.reset();
  saveAndRender();
});

clearBtn.addEventListener("click", () => {
  if (entries.length === 0) return;
  entries = [];
  saveAndRender();
});

render();