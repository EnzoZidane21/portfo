// EMAIL JS

emailjs.init("eM0ONHbGFfNMc3a5O");

// ENVOI FORMULAIRE

const form = document.getElementById("contact-form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    emailjs.sendForm(
        "service_5u6uto7",
        "template_azwn9pp",
        this
    )

    .then(() => {

        alert("Message envoyé avec succès !");

        form.reset();

    })

    .catch((error) => {

        alert("Erreur lors de l'envoi.");

        console.log(error);

    });

});