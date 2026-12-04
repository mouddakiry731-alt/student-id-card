// 1) Sélection des éléments HTML avec getElementById()
const pageTitle = document.getElementById("pageTitle");
const studentCard = document.getElementById("studentCard");
const studentForm = document.getElementById("studentForm");
const formMessage = document.getElementById("formMessage");

// 2) Validation et mise à jour de la carte : événement submit
studentForm.addEventListener("submit", function (event) {
  event.preventDefault(); // Empêche le rechargement de la page

  const name = document.getElementById("fullName").value.trim();
  const id = document.getElementById("studentId").value.trim();
  const program = document.getElementById("program").value.trim();
  const level = document.getElementById("level").value;

  if (name.length < 3 || id === "" || program === "") {
    formMessage.textContent = "Veuillez remplir correctement tous les champs.";
    formMessage.style.color = "#c0392b";
    return;
  }

  // 3) Manipulation du contenu avec textContent
  document.getElementById("displayName").textContent = name;
  document.getElementById("displayId").textContent = id;
  document.getElementById("displayProgram").textContent = program;
  document.getElementById("displayLevel").textContent = level;
  formMessage.textContent = "Carte mise à jour avec succès !";
  formMessage.style.color = "#16845b";
});

// 4) Changer le contenu du titre : événement click
document.getElementById("titleButton").addEventListener("click", function () {
  pageTitle.textContent = pageTitle.textContent === "Carte d'étudiant numérique"
    ? "Bienvenue sur ma carte étudiant !" : "Carte d'étudiant numérique";
});

// 5) Modifier le style avec classList.toggle()
document.getElementById("styleButton").addEventListener("click", function () {
  studentCard.classList.toggle("alternate");
});

// 6) Affichage dynamique avec l'événement input
document.getElementById("liveText").addEventListener("input", function (event) {
  const output = document.getElementById("liveOutput");
  output.textContent = event.target.value || "Votre texte apparaîtra ici.";
});

// 7) Compteur qui s'incrémente à chaque clic
let clickCount = 0;
document.getElementById("countButton").addEventListener("click", function () {
  clickCount++;
  document.getElementById("count").textContent = clickCount;
});


// 8) Importer une photo et afficher un aperçu sur la carte
const photoUpload = document.getElementById("photoUpload");
const studentPhoto = document.getElementById("studentPhoto");

photoUpload.addEventListener("change", function (event) {
  const file = event.target.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    formMessage.textContent = "Veuillez sélectionner un fichier image.";
    formMessage.style.color = "#c0392b";
    photoUpload.value = "";
    return;
  }

  const reader = new FileReader();
  reader.addEventListener("load", function () {
    studentPhoto.src = reader.result;
    formMessage.textContent = "Photo importée avec succès !";
    formMessage.style.color = "#16845b";
  });
  reader.readAsDataURL(file);
});
