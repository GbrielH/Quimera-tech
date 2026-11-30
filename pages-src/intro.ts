// Abertura com o emblema da Quimera: roda uma vez por sessão (ver o script no
// <head> de index.html). Clique, Esc ou Enter pulam a animação.
export function setupIntro() {
  const root = document.documentElement;
  const intro = document.getElementById("intro");
  if (!intro) return;

  if (!root.classList.contains("intro-on")) {
    intro.remove();
    return;
  }

  const finish = () => {
    if (root.classList.contains("intro-done")) return;
    root.classList.add("intro-done");
    intro.remove();
    window.removeEventListener("keydown", onKey);
  };

  const skip = () => {
    root.classList.add("intro-skip");
    intro.classList.add("skip");
  };

  const onKey = (event: KeyboardEvent) => {
    if (["Escape", "Enter", " "].includes(event.key)) skip();
  };

  intro
    .querySelector(".intro-panel-bottom")
    ?.addEventListener("animationend", (event) => {
      if (event.target === event.currentTarget) finish();
    });
  intro.addEventListener("click", skip);
  window.addEventListener("keydown", onKey);
  window.setTimeout(finish, 5000);
}
