const principal = document.getElementById("principal");
const rate = document.getElementById("rate");
const timeInYears = document.getElementById("time-in-years");
const button = document.querySelector("button");
const answer = document.querySelector(".answer");

button.addEventListener("click",  calculate = () => {

    simpleInterest = principal.value*rate.value*timeInYears.value;
    rate.value
    // console.log(simpleInterest);
    answer.innerHTML = simpleInterest;
    answer.style.opacity = 1;

});
