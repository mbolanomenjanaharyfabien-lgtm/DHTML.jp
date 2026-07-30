
function resizeImage() {

    let largeur = document.getElementById("largeur").value;
    let hauteur = document.getElementById("hauteur").value;

    let photo = document.getElementById("photo");

    photo.style.width = largeur + "px";
    photo.style.height = hauteur + "px";

    document.getElementById("valLargeur").innerHTML = largeur + " px";
    document.getElementById("valHauteur").innerHTML = hauteur + " px";

}