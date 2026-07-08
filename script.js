document.addEventListener("DOMContentLoaded", ()=>{

console.log("Bienvenue sur QuinteX 🚀");

});

function commanderVIP() {

    let abonnement = document.getElementById("abonnement").value;

    let paiement = document.getElementById("paiement").value;

    let numero = "22665671037"; // Remplace par ton numéro WhatsApp

    let message =
    "Bonjour QuinteX,%0A%0A" +
    "Je souhaite souscrire à : " + abonnement +
    "%0A%0A" +
    "Moyen de paiement choisi : " + paiement +
    "%0A%0A" +
    "Merci de m'envoyer les instructions de paiement.";

    window.open(
        "https://wa.me/" + numero + "?text=" + message,
        "_blank"
    );
}
function envoyerContact(event){

event.preventDefault();

let nom = document.getElementById("nom").value;
let pays = document.getElementById("pays").value;
let numero = document.getElementById("numero").value;
let message = document.getElementById("message").value;

// Remplace ce numéro par TON numéro WhatsApp
let monNumero = "22665671037";

let texte =
"Bonjour QuinteX,%0A%0A"+
"Nom : "+nom+"%0A"+
"Pays : "+pays+"%0A"+
"WhatsApp : "+numero+"%0A"+
"Message : "+message;

window.open("https://wa.me/"+monNumero+"?text="+texte,"_blank");

}

const conditions = document.getElementById("conditions");
const bouton = document.getElementById("btnCommander");

if (conditions && bouton) {

conditions.addEventListener("change", function(){

bouton.disabled = !this.checked;

});

}
