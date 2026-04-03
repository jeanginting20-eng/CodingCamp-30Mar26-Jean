const form = document.getElementById("form");
const list = document.getElementById("list");
const balance = document.getElementById("balance");

let transactions = JSON.parse(localStorage.getItem("data")) || [];
let chart;

// FORMAT
function formatCurrency(amount) {
  return "Rp " + amount.toLocaleString("id-ID");
}

// SAVE
function save() {
  localStorage.setItem("data", JSON.stringify(transactions));
}

// UPDATE BALANCE
function updateBalance() {
  let total = 0;
  transactions.forEach(t => total += t.amount);
  balance.innerText = formatCurrency(total);
}

// DELETE
function deleteItem(i) {
  transactions.splice(i, 1);
  render();
}

// RENDER LIST
function render() {
  list.innerHTML = "";

  if (transactions.length === 0) {
    list.innerHTML = "<li>Belum ada data</li>";
  }

  transactions.forEach((t, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${t.name} - ${formatCurrency(t.amount)} (${t.category})
      <button onclick="deleteItem(${index})">X</button>
    `;

    list.appendChild(li);
  });

  updateBalance();
  updateChart();
  save();
}

// SUBMIT FORM
form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const amount = parseFloat(document.getElementById("amount").value);
  const category = document.getElementById("category").value;
  const type = document.getElementById("type").value;

  if (!name || !amount || !category || !type) {
    alert("Isi semua!");
    return;
  }

  const finalAmount = type === "expense"
    ? -amount
    : amount;

  transactions.push({
    name,
    amount: finalAmount,
    category
  });

  form.reset();
  render();
});

// CHART
function updateChart() {
  const ctx = document.getElementById("chart");

  if (!ctx) return;

  const totals = {};

  transactions.forEach(t => {
    if (t.amount < 0) {
      totals[t.category] = (totals[t.category] || 0) + Math.abs(t.amount);
    }
  });

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: Object.keys(totals),
      datasets: [{
        data: Object.values(totals),
        backgroundColor: ["#f39c12", "#3498db", "#2ecc71"]
      }]
    }
  });
}

// INIT
render();