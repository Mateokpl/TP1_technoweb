// Changer le lien Wikipédia
document.querySelector("#wiki").href = "https://fr.wikipedia.org";

// Vérification Oui / Non
document.getElementById("verif").addEventListener("click", () => {
  let input = document.getElementById("ouinon");
  if (input.value !== "Oui" && input.value !== "Non") {
    input.value = "Il faut mettre Oui ou Non";
  }
});

// Modifier les choix avec nextSibling
let radios = document.getElementsByName("choix");
radios[0].nextSibling.textContent = " HP";
radios[1].nextSibling.textContent = " Casque";
radios[2].nextSibling.textContent = " Bluetooth";

// Modifier volume selon choix
radios.forEach(r => {
  r.addEventListener("change", function() {
    let label = document.getElementById("labelVolume");
    if (this.value == "1") label.textContent = "Volume HP";
    if (this.value == "2") label.textContent = "Volume Casque";
    if (this.value == "3") label.textContent = "Volume Bluetooth";
  });
});

// Max volume = 100
let vol = document.getElementById("volume");
vol.max = 100;
console.log("Valeur max =", vol.max);

// Afficher valeur volume
vol.addEventListener("input", function() {
  document.getElementById("valVolume").textContent = this.value;
});

// Modifier "Une case à cocher" en "Mute"
document.querySelector("label[for='mute']").textContent = "Mute";

// Désactiver le volume si mute
document.getElementById("mute").addEventListener("change", function() {
  vol.disabled = this.checked;
});

// Ajouter une image dans section Lien
let img = document.createElement("img");
img.src = "https://upload.wikimedia.org/wikipedia/commons/b/bd/UPHF_logo.svg";
img.width = 200;
document.getElementById("lien").appendChild(img);

// Masquer tout sauf menu au démarrage
window.onload = () => {
  document.querySelectorAll("section").forEach(sec => {
    if (sec.id !== "menu" && sec.id !== "progression") {
      sec.style.display = "none";
    }
  });
  progression();
  document.querySelectorAll(".toggle").forEach(chk => chk.checked = false);
// Afficher les sections via menu
document.querySelectorAll(".toggle").forEach(chk => {
  chk.addEventListener("change", function() {
    document.getElementById(this.value).style.display = this.checked ? "block" : "none";
  });
});

// Afficher année choisie
document.getElementById("dateChoisie").addEventListener("change", function() {
  console.log("Année choisie :", new Date(this.value).getFullYear());
});

// Progression auto
function progression() {
  let bar1 = document.getElementById("bar1");
  let bar2 = document.getElementById("bar2");
  let val1 = 0, val2 = 0;

  setInterval(() => {
    if (val1 < 100) bar1.value = (val1 += 5);
    if (val2 < 100) bar2.value = (val2 += 5);
  }, 1000);
}
}
