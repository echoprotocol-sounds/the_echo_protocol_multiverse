const toggle = document.getElementById("toc-toggle");
const toc = document.querySelector(".toc");
if (toggle && toc) {
  toggle.addEventListener("click", () => {
    const collapsed = toc.classList.toggle("collapsed");
    toggle.textContent = collapsed ? "[show]" : "[hide]";
    toggle.setAttribute("aria-expanded", String(!collapsed));
  });
}
