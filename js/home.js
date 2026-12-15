(() => {
  "use strict";
  const menu = document.getElementById("menu-btn");
  const nav = document.getElementById("nav");
  const search = document.getElementById("search-btn");
  const panel = document.getElementById("searchpanel");

  function showMenu(open) {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  function closeSearch() {
    panel.hidden = true;
    search.setAttribute("aria-expanded", "false");
  }

  menu.addEventListener("click", () => {
    closeSearch();
    const open = !nav.classList.contains("open");
    showMenu(open);
    if (open) nav.querySelector("a").focus({preventScroll:true});
  });
  const header = document.querySelector("header");
  document.addEventListener("click", event => {
    if (!header.contains(event.target)) {
      showMenu(false);
      closeSearch();
    }
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      showMenu(false);
      menu.focus();
    }
  });
  header.addEventListener("focusin", event => {
    if (event.target === search || panel.contains(event.target)) showMenu(false);
  });
  search.addEventListener("click", () => showMenu(false));
  window.matchMedia("(max-width:820px)").addEventListener("change", () => showMenu(false));

  // Anonymous, abbreviated example from round six. No course progress is read or recorded.
  const feedback = {
    criticize: "Maria stops typing. A public correction can silence the group. Try inviting her to rethink the question.",
    invite: "Maria replies, “Fair, they’d probably get defensive.” Priya suggests asking how the child feels."
  };
  const answers = document.querySelector(".answers");
  const reaction = document.getElementById("reaction");
  answers.hidden = false;
  reaction.hidden = false;
  answers.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    const choice = button.dataset.choice;
    answers.querySelectorAll("button").forEach(option => {
      option.setAttribute("aria-pressed", String(option === button));
    });
    reaction.dataset.result = choice;
    reaction.textContent = feedback[choice];
  });
})();
