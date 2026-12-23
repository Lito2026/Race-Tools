"use strict";
const langKey = "race-tools-language";
let lang = "es";
try { if (localStorage.getItem(langKey) === "en") lang = "en"; } catch {}
function setLanguage(value) {
  lang = value;
  document.documentElement.lang = lang;
  document.title = lang === "en" ? "Race Management Tools" : "Herramientas para regatas";
  for (const l of ["es", "en"]) document.getElementById(l).setAttribute("aria-pressed", String(l === lang));
  try { localStorage.setItem(langKey, lang); } catch {}
}
for (const l of ["es", "en"]) document.getElementById(l).addEventListener("click", () => setLanguage(l));
document.querySelectorAll(".role-card").forEach(card => {
  card.addEventListener("click", () => {
    try { localStorage.setItem(card.dataset.key, lang); } catch {}
  });
});
setLanguage(lang);
