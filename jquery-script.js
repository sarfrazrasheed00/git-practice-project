$(document).ready(function () {

    $("#toggleAbout").click(function () {

        $("#moreAbout").slideToggle(300);

    });

    $("#contactForm").on("submit", function (event) {
        event.preventDefault();

        alert("Thank you for contacting us!");

        this.reset();
    });

});