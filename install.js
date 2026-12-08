const button = document.getElementById("install-app");
const instructions = document.getElementById("install-instructions");
const standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
let installPrompt;

if (!standalone) {
  button.hidden = false;
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    installPrompt = event;
  });

  button.addEventListener("click", async () => {
    if (!installPrompt) {
      instructions.hidden = !instructions.hidden;
      button.setAttribute("aria-expanded", String(!instructions.hidden));
      return;
    }
    const prompt = installPrompt;
    installPrompt = undefined;
    await prompt.prompt();
    const choice = await prompt.userChoice;
    if (choice.outcome === "accepted") button.hidden = true;
  });

  window.addEventListener("appinstalled", () => {
    button.hidden = true;
    instructions.hidden = true;
  });
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {
    // Browser installation can still be available without offline caching.
  });
}
