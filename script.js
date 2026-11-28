(() => {
  "use strict";

  const { projects, personal, socials, testimonials = [] } = window.PORTFOLIO_DATA;
  const gallery = document.querySelector("#projects");
  const dialog = document.querySelector("#details");
  const detailBody = document.querySelector("#detail-body");
  const closeButton = dialog.querySelector(".close");
  let opener;

  function element(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content) node.textContent = content;
    return node;
  }

  function arrow(control, glyph) {
    const icon = element("span", "", glyph);
    icon.setAttribute("aria-hidden", "true");
    control.append(" ", icon);
    return control;
  }

  function externalLink(label, url, className, context) {
    const link = element("a", className, label);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    if (context) link.setAttribute("aria-label", label + " — " + context);
    return arrow(link, "↗");
  }

  function screenshot(image, sizes, priority = false) {
    const img = element("img");
    img.alt = image.alt || "";
    if (image.width && image.height) {
      img.width = image.width;
      img.height = image.height;
    }
    img.loading = priority ? "eager" : "lazy";
    if (priority) img.fetchPriority = "high";
    img.decoding = "async";
    if (image.srcset) {
      img.sizes = sizes;
      img.srcset = image.srcset;
    }
    img.src = image.src;
    return img;
  }

  function projectActions(project, inDialog = false) {
    const actions = element("div", "actions project-actions");
    if (project.liveUrl) {
      actions.append(externalLink("Live website", project.liveUrl, "live-link", project.name));
    }
    if (!inDialog) {
      const button = arrow(element("button", "details-link", "Project details"), "→");
      button.type = "button";
      button.setAttribute("aria-label", "Project details — " + project.name);
      button.setAttribute("aria-haspopup", "dialog");
      button.addEventListener("click", () => openProject(project, button));
      actions.append(button);
    } else if (project.githubUrl) {
      actions.append(externalLink("Source code", project.githubUrl, "details-link", project.name));
    }
    return actions;
  }

  function projectCard(project, index) {
    const card = element("article", project.featured ? "project featured" : "project");
    card.dataset.tone = project.tone || "sand";
    const layout = element("div", "project-layout");
    const images = project.screenshots || {};
    const cover = images.desktop?.[0] || images.mobile?.[0] || images.dashboard?.[0];
    if (cover) {
      const media = element("div", "project-media");
      const frame = element("div", "composition");
      const sizes = "(max-width: 700px) 92vw, (max-width: 1400px) 52vw, 840px";
      frame.append(screenshot(cover, sizes, index === 0));
      if (project.featured && images.desktop?.length && images.mobile?.length) {
        frame.classList.add("paired");
        const mobile = screenshot(images.mobile[0], "180px", index === 0);
        mobile.className = "mobile-preview";
        frame.append(mobile);
      }
      media.append(frame);
      layout.append(media);
    }
    const caption = element("div", "caption");
    if (project.featured) caption.append(element("p", "label feature-label", "Featured project"));
    const body = element("div", "caption-body");
    const context = [project.category, project.type].filter(Boolean).join(" · ");
    if (context) body.append(element("p", "label category", context));
    body.append(element("h3", "", project.name));
    if (project.description) body.append(element("p", "description", project.description));
    caption.append(body, projectActions(project));
    layout.append(caption);
    card.append(layout);
    return card;
  }

  function detailSection(title, content) {
    const section = element("section", "detail-section");
    section.append(element("h3", "", title), content);
    return section;
  }

  function openProject(project, trigger) {
    opener = trigger;
    const title = element("h2", "", project.name);
    title.id = "detail-title";
    const meta = [project.category, project.type, project.year].filter(Boolean);
    detailBody.replaceChildren(element("p", "label", meta.join(" · ")), title);
    if (project.summary || project.description) {
      detailBody.append(element("p", "detail-summary", project.summary || project.description));
    }
    detailBody.append(projectActions(project, true));
    for (const [kind, images] of Object.entries(project.screenshots || {})) {
      if (!images?.length) continue;
      const group = element("div", "detail-gallery");
      group.dataset.kind = kind;
      for (const image of images) group.append(screenshot(image, "(max-width: 900px) 90vw, 860px"));
      detailBody.append(group);
    }
    if (project.highlights?.length) {
      const list = element("ul");
      project.highlights.forEach(item => list.append(element("li", "", item)));
      detailBody.append(detailSection("Highlights", list));
    }
    const labels = { frontend: "Frontend", backend: "Backend", database: "Database", authentication: "Authentication", api: "API functionality", admin: "Admin functionality" };
    const specs = element("dl", "specs");
    for (const [key, label] of Object.entries(labels)) {
      const value = project.technologies?.[key] ?? project[key];
      const description = Array.isArray(value) ? value.join(", ") : value;
      if (description) specs.append(element("dt", "", label), element("dd", "", description));
    }
    if (specs.childElementCount) detailBody.append(detailSection("Built with", specs));
    document.documentElement.classList.add("modal-open");
    dialog.showModal();
    dialog.scrollTop = 0;
    closeButton.focus({ preventScroll: true });
  }

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    document.documentElement.classList.remove("modal-open");
    opener?.focus({ preventScroll: true });
  });
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });

  projects.forEach((project, index) => gallery.append(projectCard(project, index)));
  function renderFeedback() {
    const localPreview = location.protocol === "file:" ||
      ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
    const reviews = testimonials.filter(review => review.quote?.trim() && review.name?.trim() &&
      ((review.sample === false && review.verified === true) || (localPreview && review.sample === true)));
    if (!reviews.length) return;

    const feedback = document.querySelector("#feedback");
    const track = document.querySelector("#feedback-track");
    for (const { quote, sample, name, business } of reviews) {
      const card = element("figure");
      const mark = element("span", "quote-mark", "“");
      mark.setAttribute("aria-hidden", "true");
      const heading = element("div", "quote-heading");
      heading.append(mark);
      if (sample) heading.append(element("small", "", "Fictional preview"));
      const body = element("blockquote", "", quote);
      body.dir = "auto";
      card.append(heading, body);
      const credit = element("figcaption");
      const reviewer = element("strong", "", name);
      reviewer.dir = "auto";
      credit.append(reviewer);
      if (business?.trim()) {
        const company = element("span", "", business);
        company.dir = "auto";
        credit.append(company);
      }
      card.append(credit);
      track.append(card);
    }

    feedback.hidden = false;
    const controls = feedback.querySelector(".feedback-controls");
    const [previous, next] = controls.querySelectorAll("button");
    function syncControls() {
      const limit = track.scrollWidth - track.clientWidth;
      controls.hidden = limit <= 1;
      previous.disabled = track.scrollLeft <= 1;
      next.disabled = track.scrollLeft >= limit - 1;
    }
    function move(direction) {
      const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
      track.scrollTo({ left: (Math.round(track.scrollLeft / step) + direction) * step });
    }
    previous.addEventListener("click", () => move(-1));
    next.addEventListener("click", () => move(1));
    track.addEventListener("scroll", syncControls, { passive: true });
    new ResizeObserver(syncControls).observe(track);
    syncControls();
  }
  if (window.PORTFOLIO_DATA.showClientFeedback) renderFeedback();

  const years = [...new Set(projects.map(project => project.year).filter(Boolean))].sort();
  document.querySelector("#work-years").textContent = years.length > 1 ? years[0] + " — " + years.at(-1) : years[0] || "";

  const message = "Hi " + (personal.name || "Muhammad") + ",\n\nI saw your portfolio and would like to discuss a project.";
  const gmail = new URL("https://mail.google.com/mail/");
  gmail.search = new URLSearchParams({ view: "cm", fs: "1", to: personal.email, su: "Project inquiry", body: message });
  document.querySelector("#gmail").href = gmail.href;
  document.querySelector("#whatsapp").href = "https://wa.me/" + personal.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(message);
  socials.forEach(social => document.querySelector("#socials").append(externalLink(social.label, social.url, "text-link")));
  document.querySelector("#year").textContent = new Date().getFullYear();

  const nav = [...document.querySelectorAll("header nav a")];
  const sections = nav.map(link => document.querySelector(link.hash));
  let scheduled = false;
  function updateNavigation() {
    scheduled = false;
    const line = window.innerHeight * 0.35;
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    let active = atEnd ? sections.at(-1) : sections[0];
    if (!atEnd) sections.forEach(section => {
      if (section.getBoundingClientRect().top <= line) active = section;
    });
    if (atEnd) {
      const target = sections.find(section => "#" + section.id === location.hash);
      if (target && target.getBoundingClientRect().top >= 0 && target.getBoundingClientRect().top < window.innerHeight) active = target;
    }
    nav.forEach(link => {
      if (link.hash === "#" + active.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  function scheduleNavigation() {
    if (!scheduled) requestAnimationFrame(updateNavigation);
    scheduled = true;
  }
  window.addEventListener("scroll", scheduleNavigation, { passive: true });
  window.addEventListener("resize", scheduleNavigation);
  window.addEventListener("hashchange", scheduleNavigation);
  updateNavigation();
})();
