const $ = (selector) => document.querySelector(selector);
const icon = (id) => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const external = (url, label) =>
  `<a class="btn" target="_blank" rel="noopener" href="${url}">${label} ${icon("up")}</a>`;
const live = (p) => external(p.url, "Live website");
const rows = (obj) =>
  Object.entries(obj)
    .map(([name, value]) => `<div><dt>${name}</dt><dd>${value}</dd></div>`)
    .join("");
const preview = (
  p,
  detail = false,
) => `<img alt="${p.name} ${p.category.toLowerCase()} desktop preview"
 src="assets/projects/${p.id}-1440.webp" srcset="assets/projects/${p.id}-720.webp 720w, assets/projects/${p.id}-1440.webp 1440w"
 sizes="${detail ? "850px" : "(max-width: 739px) 95vw, (max-width: 1200px) 48vw, 570px"}"
 width="1440" height="${p.stack ? (p.id === "select" ? 860 : 900) : p.id === "zipsters" ? 846 : 818}" decoding="async" loading="${detail || p.stack ? "eager" : "lazy"}">`;
$("#skills dl").innerHTML = rows(skills);
$("#projects").innerHTML = projects
  .map(
    (p, i) => `<article>
 <button class="preview" aria-label="View ${p.name} details" data-index="${i}">${preview(p)}</button>
 <div class="meta">${p.stack ? "Full-stack" : "Frontend"} <span>/</span> ${p.category}</div>
 <h3>${p.name}</h3><p>${p.description}</p>
 <ul class="tags">${p.tags.map((t) => `<li>${t}</li>`).join("")}</ul>
 <div class="actions">${live(p)}<button class="btn" data-index="${i}" aria-label="Project details for ${p.name}">Project details ${icon("next")}</button></div>
</article>`,
  )
  .join("");
const dialog = $("dialog");
$("#projects").onclick = (e) => {
  const trigger = e.target.closest("[data-index]");
  if (!trigger) return;
  const p = projects[trigger.dataset.index];
  $("#title").textContent = p.name;
  $("#detail").innerHTML = `<p>${p.overview || p.description}</p>
 <div class="actions">${live(p)}${p.repo ? external("https://github.com/PobGare/" + p.repo, "GitHub") : "<span>Private repository</span>"}</div>
 ${preview(p, true)}
 <dl>${rows(p.stack || { Frontend: p.tags.join(", ") })}</dl>
 <h3>Features</h3><ul>${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
 ${p.board ? `<h3>Task board</h3><img width="1560" height="930" loading="lazy" src="assets/projects/ledgerdesk-tasks.webp" alt="Five stages of work with task priorities, due dates and assignees">` : ""}
 ${p.mobile ? `<h3>Mobile preview</h3><img class="mobile" width="${p.id === "ledgerdesk" ? 390 : p.id === "select" ? 780 : 715}" height="${p.id === "ledgerdesk" ? 880 : p.id === "select" ? 1688 : 1354}" loading="lazy" src="assets/projects/${p.mobile}" alt="${p.name} mobile layout">` : ""}`;
  dialog.showModal();
  dialog.scrollTop = 0;
};
dialog.onclick = (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dialog.close();
  }
};
const menu = $("#menu");
function toggle(open) {
  menu.setAttribute("aria-expanded", open);
  $("#nav").classList.toggle("open", open);
}
menu.onclick = () => toggle(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("#nav").classList.contains("open")) {
    toggle(false);
    menu.focus();
  }
});
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggle(false);
});
document.addEventListener("focusin", (e) => {
  if (!e.target.closest("header")) toggle(false);
});
