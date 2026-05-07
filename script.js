let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function renderExpenses() {
    const expenseList = document.getElementById("expenseList");
    const total = document.getElementById("total");

    expenseList.innerHTML = "";

    let totalAmount = 0;

    expenses.forEach((expense, index) => {
        totalAmount += expense.amount;

        const li = document.createElement("li");

        li.innerHTML = `
            ${expense.name} - ₹${expense.amount}
            <button class="delete-btn" onclick="deleteExpense(${index})">
                X
            </button>
        `;

        expenseList.appendChild(li);
    });

    total.innerText = totalAmount;

    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function addExpense() {
    const name = document.getElementById("expenseName").value;
    const amount = Number(document.getElementById("expenseAmount").value);

    if (name === "" || amount === 0) {
        alert("Please enter valid data");
        return;
    }

    expenses.push({
        name,
        amount
    });

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";

    renderExpenses();
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    renderExpenses();
}

renderExpenses();