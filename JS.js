let addbtn = document.querySelector("#add-btn")
let amount = document.querySelector("#amount")
let category = document.querySelector("#category")
let date = document.querySelector("#date")
let note = document.querySelector("#note")
let expenselist = document.querySelector(".expense-list ul");
let totalex = document.querySelector("#total")
let expense = JSON.parse(localStorage.getItem('expenses')) || [];

let form = document.querySelector("form")

        form.hidden = true;
addbtn.addEventListener("click",()=>{
        form.hidden = !form.hidden;
        if (!form.hidden) {
        amount.focus(); 
    }
})
//----------------------------submit part-------------------------------
form.addEventListener("submit",(evt)=>{
    evt.preventDefault()
    let amountval = parseFloat(amount.value)
    let categoryval = category.value;
    let dateval = date.value;
    let noteval = note.value;

    if( amountval<0 ||!amountval ){alert("Please enter a valid amount"); return;}
    if(!dateval){
        alert("Please Enter a date ")
        return;
    }


    let newexpense ={
        id : Date.now(),
        amount : amountval,
        category:categoryval,
        date :dateval,
        note : noteval,

    };
    expense.push(newexpense)
    form.reset();

    saveAndRender()
});

//------------------message part -------------------------------------
function renderlist(list = expense){
    expenselist.innerHTML = ""
    if(list.length===0)
    {
        expenselist.innerHTML = `<li class = "empty"> No expense yet </li>`;
        return;
    }

    
    list.forEach((expense) =>{
        const li = document.createElement("li");
        li.dataset.id = expense.id
        li.innerHTML = `
        <span>&#8377;${expense.amount} - ${expense.category}</span>
        <span>${expense.date}</span>
        <span>${expense.note}</span>
        <button class="delete-btn" type="button">✕</button>
        `
        expenselist.appendChild(li)
    })


}


expenselist.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn')) {
        const li = e.target.closest('li');
        const idToRemove = Number(li.dataset.id);

       expense = expense.filter((item) => item.id !== idToRemove);

       saveAndRender();
    }
});

//----------------------total part ----------------------------------------
function updatetotal(list = expense) {
    const total = list.reduce((sum,expense)=> sum + expense.amount,0 );
    totalex.textContent = `${total}`; 
}


function saveExpenses() {
    localStorage.setItem('expenses', JSON.stringify(expense));
}


function saveAndRender() {
    saveExpenses();
    renderlist();
    updatetotal();
}

saveAndRender();