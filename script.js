function compareRides() {
  const pickup = document.getElementById("pickup").value;
  const drop = document.getElementById("drop").value;
  const vehicle = document.getElementById("vehicle").value;

  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "";

  if (!pickup || !drop || !vehicle) {
    alert("Please fill all fields.");
    return;
  }

  const mockData = {
    "Bike": [
      { provider: "Uber", price: "₹50" },
      { provider: "Ola", price: "₹55" },
      { provider: "Rapido", price: "₹45" }
    ],
    "Auto": [
      { provider: "Uber", price: "₹80" },
      { provider: "Ola", price: "₹75" },
      { provider: "Rapido", price: "₹70" }
    ],
    "Cab": [
      { provider: "Uber", price: "₹150" },
      { provider: "Ola", price: "₹140" },
      { provider: "Rapido", price: "₹130" }
    ]
  };

  const results = mockData[vehicle] || [];

  results.forEach(result => {
    const card = document.createElement("div");
    card.className = "result-card";
    card.innerHTML = `<h3>${result.provider}</h3><div class="price">${result.price}</div>`;
    resultsDiv.appendChild(card);
  });
}
