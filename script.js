let add = document.getElementById("add");
let total = document.getElementById("total");
let name = document.getElementById("name");
let amount = document.getElementById("amount");
let list = document.getElementById("list");

let expenses = []

document.addEventListener("DOMContentLoaded", function () {
    let savedExpenses = localStorage.getItem("expenses");
    if (savedExpenses) {
        expenses = JSON.parse(savedExpenses);
        renderExpenses();
    }
});

add.onclick = function(){

    if (!name.value || Number(amount.value) <= 0) return;


    let expname = name.value;
    let amountexp = Number(amount.value);
    let newexp ={
        name: expname,
        amount: amountexp
    };
    expenses.push(newexp);
    console.log(expenses);

    name.value = "";
    amount.value = "";
    renderExpenses()
}

function renderExpenses() {
   list.innerHTML = "";

   for (let i = 0; i < expenses.length; i++) {
        let div = document.createElement("div");
        let text = document.createElement("span");
        let amt = document.createElement("span");
        let del = document.createElement("button");

        text.textContent = `${i+1}.${expenses[i].name}`;
        amt.textContent = expenses[i].amount;
        del.textContent = "X";
        del.onclick = function(){
            expenses.splice(i,1);
            renderExpenses()
        }
        div.appendChild(text);
        div.appendChild(amt);
        div.appendChild(del);
        list.appendChild(div);

   }
   let sum = 0;
    for (let i = 0; i < expenses.length; i++) {
        sum += expenses[i].amount;
    }
    total.textContent = sum;
    localStorage.setItem("expenses", JSON.stringify(expenses));

}

