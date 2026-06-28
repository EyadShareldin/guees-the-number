secret_Number=7
const btn_check=document.getElementById("btn_check")


btn_check.addEventListener("click",function()
{
    let userGuess=Number(document.getElementById("user-guess").value)

    let mesage=document.getElementById("message")
if (!userGuess) 
{
    mesage.style.color="black"
    mesage.textContent="دخل رقم الاول"

      return;
}
if (userGuess==secret_Number)
    {
    mesage.textContent="الاجابةصح برافو"
    mesage.style.color="green"
    }

else if (userGuess<secret_Number)
{
    mesage.textContent="الاجابةاكبر من كدا"
    mesage.style.color="blue"
}

else if (userGuess>secret_Number)
    {
    mesage.textContent="الاجابة اضغر من كدا"
    mesage.style.color="blue"
}


})




play-again.addEventListenera("click", function(){

msg=document.getElementById(user-guess).value=""
msg.textContent="اللعبه اتصفرت ! ابدا تاني"
msg.style.color="orange"

})

















