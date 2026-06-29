let getMoney = ()=>
{
    try{
        let textbox = document.getElementById("usdAmount");
        let s1 = textbox.value;
        if(s1 === "")
        {
                throw new Error("Amount cannot be empty");
            }
        let n1 = Number(s1);
        if(!Number.isInteger(n1))
        {
            throw new Error("Amount must be an integer");
        }
        if(n1 <= 0)
        {
            throw new Error("Invalid number");
        }
        fetchMoney(n1);
    }
    catch(err)    {
        alert(err);
    }
    
}
let fetchMoney =  (n1)=>
{
    fetch("https://api.exchangerate-api.com/v4/latest/USD")
    .then((response)=>response.json())
    .then((data)=>showMoney(data,n1))
    .catch((err)=>console.log(err))
}
let showMoney = (data,n1)=>
{
    let amount = data.rates.INR * n1;
    amount = amount.toFixed(2);
    let amountbox = document.getElementById("result");
    amountbox.innerText="Total amount is Rs "+amount;
}