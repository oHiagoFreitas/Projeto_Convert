const amount = document.getElementById("amount")
const currency = document.getElementById("currency")
const form = document.querySelector("form")
const footer = document.querySelector("main footer")
const description = document.getElementById("description")
const result = document.getElementById("result")

const EUR = 6.22
const USD = 5.28
const GBP = 7.19


// Manipulando o Input amount para receber somente números 
amount.addEventListener("input", (event) => {
    const HasCharactersReges = /\D+/g
    
    amount.value = amount.value.replace(HasCharactersReges, "")

})
//manipulando o evento de submit do formulário
form.onsubmit = (event) =>{
    event.preventDefault()
    switch(currency.value){
        case "USD":
            convertCurrency(amount.value, USD, "US$")
            break
        case "EUR":
            convertCurrency(amount.value, EUR, "€")
            break
        case "GBP":
            convertCurrency(amount.value, GBP, "£")
            break

    }
}

function convertCurrency(amount, price, symbol){
    try {

        //exibindo a cotação da moeda selecionada
        description.textContent=`${symbol} 1 = ${formatCurrencyBRL(price)}`

        //calcula o total
        let total = amount * price
        //Formatar o valor total
        total = formatCurrencyBRL(total).replace("R$", "")

        // exibir o total da conversão
        result.textContent = `${total} Reais`

        //aplica a classe para mostrar
        footer.classList.add("show-result")

    } catch (error) {
        console.log(error)
        //remove a classe para não mostrar
        footer.classList.remove("show-result")
        alert("Não foi possível converter")
    }
}
//formata a moeda em real brasileiro
function formatCurrencyBRL(value){
    // converte para numero para utilizar o tolocaletsring para formatar no padrão BRL
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
        maximumFractionDigits: 2
    })
}



