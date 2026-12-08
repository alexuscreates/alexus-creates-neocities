// script.js — alexus creates

// copy buttons: <button data-copy="id-of-the-code-element">
document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const code = document.getElementById(button.dataset.copy);
    const status = button
      .closest(".window-element")
      .querySelector(".snippets__status");

    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = "copied!";
      status.textContent = "Copied to clipboard.";
    } catch {
      status.textContent = "Couldn't copy. Select the code and press Cmd+C.";
    }

    setTimeout(() => {
      button.textContent = "copy";
      status.textContent = "";
    }, 2000);
  });
});
