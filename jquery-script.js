$(document).ready(function () {

    $("#toggleAbout").click(function () {

        $("#moreAbout").slideToggle(300);

    });

    $("#contactForm").on("submit", function (event) {
        event.preventDefault();

        alert("Thank you for contacting us!");

        this.reset();
    });

    $(".service-btn").on("click", function () {
        const serviceName = $(this)
            .closest(".service-card")
            .find("h3")
            .text();

        alert("Thank you for your interest in " + serviceName + "!");
    });

});