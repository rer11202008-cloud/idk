let totalAmount = document.getElementById("total-amount");
let userAmount = document.getElementById("user-amount");
const checkAmountButton = document.getElementById("check-amount");
const totalAmountButton = document.getElementById("total-amount-button");
const productTitle = document.getElementById("product-title");
const errorMessage = document.getElementById("budget-error");
const productTitleError = document.getElementById("product-title-error");
const amount = document.getElementById("amount");
const expenditureValue = document.getElementById("expenditure-value");
const balanceValue = document.getElementById("balance-amount");
const list = document.getElementById("list");
// History elements
const historyWidget = document.getElementById("history-widget");
const historyList = document.getElementById("history");
const historyToggleBtn = document.getElementById("history-toggle-btn");
const clearHistoryBtn = document.getElementById("clear-history-btn");
let tempAmount = 0;

//Set Budget Part
totalAmountButton.addEventListener("click", () => {
  tempAmount = totalAmount.value;
  //empty or negative input
  if (tempAmount === "" || tempAmount < 0) {
    errorMessage.classList.remove("hide");
  } else {
    errorMessage.classList.add("hide");
    //Set Budget
    amount.innerHTML = tempAmount;
    //Set Balance
    balanceValue.innerText = tempAmount - expenditureValue.innerText;
    //Clear Input Box
    totalAmount.value = "";
    addHistory("Budget set", tempAmount);
  }
});

//Function To Disable Edit and Delete Button
const disableButtons = (bool) => {
  let editButtons = document.getElementsByClassName("edit");
  Array.from(editButtons).forEach((element) => {
    element.disabled = bool;
  });
};

//Function To Modify List Elements
const modifyElement = (element, edit = false) => {
  let parentDiv = element.parentElement;
  let currentBalance = balanceValue.innerText;
  let currentExpense = expenditureValue.innerText;
  let parentAmount = parentDiv.querySelector(".amount").innerText;
  let parentText = parentDiv.querySelector(".product").innerText;
  if (edit) {
    productTitle.value = parentText;
    userAmount.value = parentAmount;
    disableButtons(true);
    addHistory("Expense edit started", `${parentText} - ${parentAmount}`);
  } else {
    addHistory("Expense removed", `${parentText} - ${parentAmount}`);
  }
  balanceValue.innerText = parseInt(currentBalance) + parseInt(parentAmount);
  expenditureValue.innerText =
    parseInt(currentExpense) - parseInt(parentAmount);
  parentDiv.remove();
};

//Function To Create List
const listCreator = (expenseName, expenseValue) => {
  let sublistContent = document.createElement("div");
  sublistContent.classList.add("sublist-content", "flex-space");
  list.appendChild(sublistContent);
  sublistContent.innerHTML = `<p class="product">${expenseName}</p><p class="amount">${expenseValue}</p>`;
  let editButton = document.createElement("button");
  editButton.classList.add("fa-solid", "fa-pen-to-square", "edit");
  editButton.style.fontSize = "1.2em";
  editButton.addEventListener("click", () => {
    modifyElement(editButton, true);
  });
  let deleteButton = document.createElement("button");
  deleteButton.classList.add("fa-solid", "fa-trash-can", "delete");
  deleteButton.style.fontSize = "1.2em";
  deleteButton.addEventListener("click", () => {
    modifyElement(deleteButton);
  });
  sublistContent.appendChild(editButton);
  sublistContent.appendChild(deleteButton);
  document.getElementById("list").appendChild(sublistContent);
};

//Function To Add Expenses
checkAmountButton.addEventListener("click", () => {
  //empty checks
  if (!userAmount.value || !productTitle.value) {
    productTitleError.classList.remove("hide");
    return false;
  }
  //Enable buttons
  disableButtons(false);
  //Expense
  let expenditure = parseInt(userAmount.value);
  //Total expense (existing + new)
  let sum = parseInt(expenditureValue.innerText) + expenditure;
  expenditureValue.innerText = sum;
  //Total balance(budget - total expense)
  const totalBalance = tempAmount - sum;
  balanceValue.innerText = totalBalance;
  //Create list
  const itemName = productTitle.value;
  const itemCost = userAmount.value;
  listCreator(productTitle.value, userAmount.value);
  addHistory("Expense added", `${itemName} - ${itemCost}`);
  //Empty inputs
  productTitle.value = "";
  userAmount.value = "";
});

// History helpers
function addHistory(action, details) {
  if (!historyList) return;
  const li = document.createElement("li");
  li.className = "history-item";
  const time = new Date().toLocaleString();
  li.innerHTML = `<span class="detail"><strong>${action}:</strong> ${details}</span><span class="time">${time}</span>`;
  historyList.insertBefore(li, historyList.firstChild);
}

// Toggle history panel
if (historyToggleBtn) {
  historyToggleBtn.addEventListener("click", () => {
    historyWidget.classList.toggle("hide");
  });
}

// Clear history
if (clearHistoryBtn) {
  clearHistoryBtn.addEventListener("click", () => {
    if (historyList) historyList.innerHTML = "";
  });
}