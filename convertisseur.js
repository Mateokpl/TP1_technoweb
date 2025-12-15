const tauxUS = 1.08;
const tauxAU = 1.65;

function convertir() {
  let euros = document.getElementById("euros").value;
  document.getElementById("us").value = (euros * tauxUS).toFixed(2);
  document.getElementById("au").value = (euros * tauxAU).toFixed(2);
}

document.getElementById("euros").addEventListener("input", () => {
  convertir();
});

document.getElementById("us").addEventListener("input", () => {
  let us = document.getElementById("us").value;
  document.getElementById("euros").value = (us / tauxUS).toFixed(2);
  document.getElementById("au").value = (us / tauxUS * tauxAU).toFixed(2);
});

document.getElementById("au").addEventListener("input", () => {
  let au = document.getElementById("au").value;
  document.getElementById("euros").value = (au / tauxAU).toFixed(2);
  document.getElementById("us").value = (au / tauxAU * tauxUS).toFixed(2);
});
