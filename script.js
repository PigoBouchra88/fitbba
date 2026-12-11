// Afficher ou cacher le bienfait du sport
function ouvrirBienfait(id) {
    var boite = document.getElementById(id);
    
    if (boite.style.display === "block") {
        boite.style.display = "none";
    } else {
        boite.style.display = "block";
    }
}

// Notation par étoiles pour donner son avis
function noterSite(note) {
    var etoiles = document.getElementsByClassName("etoile");
    var texteNote = document.getElementById("resultatEtoiles");

    for (var i = 0; i < etoiles.length; i++) {
        if (i < note) {
            etoiles[i].classList.add("active");
        } else {
            etoiles[i].classList.remove("active");
        }
    }

    texteNote.innerHTML = "Merci pour votre avis : " + note + " / 5 étoiles !";
}