function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  if (user === "admin" && pass === "admin") {
    window.location.href = "accueil.html";
  } else {
    alert("Identifiants incorrects.");
  }
}