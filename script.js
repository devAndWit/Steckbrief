const pdfPfad = "./PDF/";

locations.sort((a, b) =>
  a.text.localeCompare(b.text, "de", {
    sensitivity: "base",
  }),
);

const menuToggle = document.getElementById("menuToggle");
const sideMenu = document.getElementById("sideMenu");
const menuBackdrop = document.getElementById("menuBackdrop");
const locationList = document.getElementById("locationList");
const iframeElement = document.getElementById("pdfViewer");
const selectedLocation = document.getElementById("selectedLocation");

function openMenu() {
  document.body.classList.add("menu-open");
  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Standortmenü schließen");
  sideMenu.setAttribute("aria-hidden", "false");
  menuBackdrop.setAttribute("aria-hidden", "false");
}

function closeMenu() {
  document.body.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Standortmenü öffnen");
  sideMenu.setAttribute("aria-hidden", "true");
  menuBackdrop.setAttribute("aria-hidden", "true");
}

function toggleMenu() {
  if (document.body.classList.contains("menu-open")) {
    closeMenu();
  } else {
    openMenu();
  }
}

menuToggle.addEventListener("click", toggleMenu);
menuBackdrop.addEventListener("click", closeMenu);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && document.body.classList.contains("menu-open")) {
    closeMenu();
  }
});

locations.forEach((dokument) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "location-item";
  button.textContent = dokument.text;
  button.dataset.pdf = pdfPfad + dokument.dateiname;

  button.addEventListener("click", () => {
    locationList
      .querySelectorAll(".location-item.is-active")
      .forEach((item) => item.classList.remove("is-active"));

    button.classList.add("is-active");
    selectedLocation.textContent = dokument.text;

    iframeElement.src = button.dataset.pdf;
    iframeElement.style.display = "block";

    closeMenu();
  });

  locationList.appendChild(button);
});
