function logout() {
  alert("Déconnexion réussie.");
  window.location.href = "login.html";
}
function staker() {
  const amount = document.getElementById("amount").value;
  const duration = document.getElementById("duration").value;
  const message = `✅ Vous avez staké ${amount} MO pour ${duration} jours.`;
  document.getElementById("resultMessage").innerText = message;
}