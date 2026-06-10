//This keeps copyright year up to date dynamically
const year = new Date().getFullYear();
const copyrightMessage = `© ${year} Levi Eck`;
document.getElementById("footer-copyright").textContent = copyrightMessage;