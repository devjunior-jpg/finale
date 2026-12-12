const bouton = document.querySelector("#accueilBtn");
const message = document.querySelector("#message");
bouton.addEventListener("click", function () {
 message.textContent =
 "Bravo ! Tu viens de créer ta première interaction JavaScript.";
});