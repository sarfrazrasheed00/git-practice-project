const getStartedBtn = document.getElementById("getStarted");

getStartedBtn.addEventListener("click", function () {
    alert("Welcome to TechNova!");
});

document.getElementById("year").textContent =
    new Date().getFullYear();