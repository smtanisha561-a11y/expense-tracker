const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const addBtn = document.getElementById("addBtn");

const balanceElement = document.getElementById("balance");
const incomeElement = document.getElementById("income");
const expenseElement = document.getElementById("expense");
const transactionList = document.getElementById("transactionList");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];


function addTransaction() {

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;

    if (description === "" || amount <= 0) {
        alert("Please enter valid details!");
        return;
    }

    const transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type
    };

    transactions.push(transaction);

    saveTransactions();

    descriptionInput.value = "";
    amountInput.value = "";

    displayTransactions();
    updateSummary();
}


function displayTransactions() {

    transactionList.innerHTML = "";

    transactions.forEach(transaction => {

        const li = document.createElement("li");

        li.classList.add("transaction");
        li.classList.add(transaction.type);

        const sign = transaction.type === "income" ? "+" : "-";

        li.innerHTML = `
            <div class="transaction-info">
                <strong>${transaction.description}</strong>

                <span class="transaction-amount">
                    ${sign} ₹${transaction.amount}
                </span>
            </div>

            <button
                class="delete-btn"
                onclick="deleteTransaction(${transaction.id})"
            >
                Delete
            </button>
        `;

        transactionList.appendChild(li);
    });
}


function deleteTransaction(id) {

    transactions = transactions.filter(transaction => {
        return transaction.id !== id;
    });

    saveTransactions();

    displayTransactions();
    updateSummary();
}


function updateSummary() {

    let income = 0;
    let expense = 0;

    transactions.forEach(transaction => {

        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }

    });

    const balance = income - expense;

    incomeElement.textContent = `₹${income}`;
    expenseElement.textContent = `₹${expense}`;
    balanceElement.textContent = `₹${balance}`;
}


function saveTransactions() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}


addBtn.addEventListener("click", addTransaction);


displayTransactions();
updateSummary();