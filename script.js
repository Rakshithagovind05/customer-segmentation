document.getElementById("customerForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let age = parseInt(document.getElementById("age").value);
    let income = parseInt(document.getElementById("income").value);
    let score = parseInt(document.getElementById("score").value);

    let segment = "";

    // Simple rule-based segmentation
    if (income > 70000 && score > 60) {
        segment = "Premium Customers 💎";
    } else if (income > 40000 && score > 40) {
        segment = "Mid-Tier Customers 🛍️";
    } else {
        segment = "Budget Customers 💰";
    }

    document.getElementById("result").innerHTML = `
      <b>${name}</b> belongs to <span style="color:blue">${segment}</span>
    `;
});
