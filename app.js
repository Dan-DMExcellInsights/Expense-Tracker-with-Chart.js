// Holds categories
const cat = [];

// Variables
const categoryInput = document.getElementById("category");
const AmountInput = document.getElementById("amount");
const btn = document.getElementById("addBtn");

const chart = document.getElementById("myChart");

btn.addEventListener("click", (e) => {
    e.preventDefault();
    const catValue = categoryInput.value;
    const amountValue = parseFloat(AmountInput.value);

    if (catValue === "" || isNaN(amountValue) || amountValue <= 0) {
        const errorMessage = document.querySelector(".error-message");
        errorMessage.style.display = "block";

        setTimeout(() => {
            errorMessage.style.display = "none";
        }, 3000);
        return;

    }


    console.log(catValue);
    console.log(amountValue);
})