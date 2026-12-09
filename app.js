const getStartedBtn = document.getElementById("getStarted");

document.getElementById("getStarted").onclick = function () {
    document.getElementById("services").scrollIntoView({
        behavior: "smooth"
    });
};

document.getElementById("year").textContent =
    new Date().getFullYear();