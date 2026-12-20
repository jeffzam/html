const get = id => document.getElementById(id);
const query = get("query");
const menu = get("menu");
const nav = get("nav");
const viewer = get("viewer");
let filter = "all";

function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
  if (open) nav.querySelector("a").focus();
}

menu.onclick = () => toggleMenu(!nav.classList.contains("open"));
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});

get("about").onclick = () => {
  if (nav.classList.contains("open")) menu.focus();
  get("info").showModal();
};
get("info").querySelector("a").onclick = () => get("info").close();
get("find").onclick = () => {
  get("collection").scrollIntoView();
  query.focus({ preventScroll: true });
};

function openPage(link) {
  const frame = document.createElement("iframe");
  frame.setAttribute("sandbox", "allow-scripts");
  frame.title = link.title;
  if (link.page) frame.src = link.page;
  else frame.srcdoc = link.html;
  get("page-title").textContent = link.title;
  get("content").replaceChildren(frame);
  viewer.showModal();
}

viewer.addEventListener("close", () => get("content").replaceChildren());
window.addEventListener("message", event => {
  const frame = viewer.querySelector("iframe");
  if (frame && event.source === frame.contentWindow && event.data === "close-page") viewer.close();
});
for (const dialog of document.querySelectorAll("dialog")) {
  dialog.addEventListener("click", event => {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}

function cardFor(link) {
  const card = document.createElement(link.url ? "a" : "button");
  card.className = "card";
  if (link.url) {
    card.href = link.url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";
  } else {
    card.setAttribute("aria-haspopup", "dialog");
    card.onclick = () => openPage(link);
  }
  card.innerHTML = `
    <span class="picture"><img alt="" loading="lazy" width="900" height="600"></span>
    <span class="caption">
      <span class="type"></span>
      <span class="name"></span>
      <span class="summary"></span>
      <span class="go"><svg aria-hidden="true"><use href="#external"/></svg></span>
    </span>`;
  card.querySelector("img").src = link.image;
  card.querySelector(".type").textContent = link.url ? "Website" : "HTML page";
  card.querySelector(".name").textContent = link.title;
  card.querySelector(".summary").textContent = link.description || "";
  if (link.url) {
    const hint = document.createElement("span");
    hint.className = "sr-only";
    hint.textContent = "Opens in a new tab";
    card.append(hint);
  }
  return card;
}

const entries = links.map(link => ({
  type: link.url ? "web" : "html",
  text: [link.title, link.description, link.url].join(" ").toLowerCase(),
  card: cardFor(link)
}));
get("grid").append(...entries.map(entry => entry.card));

function update() {
  const term = query.value.trim().toLowerCase();
  let count = 0;
  for (const entry of entries) {
    entry.card.hidden = (filter !== "all" && entry.type !== filter) || !entry.text.includes(term);
    if (!entry.card.hidden) count++;
  }
  get("empty").hidden = count > 0;
  get("count").textContent = count + (count === 1 ? " link" : " links");
  for (const button of document.querySelectorAll("[data-filter]")) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
  }
}
for (const button of document.querySelectorAll("[data-filter]")) {
  button.onclick = () => {
    filter = button.dataset.filter;
    update();
  };
}
query.oninput = update;
get("empty").querySelector("button").onclick = () => {
  query.value = "";
  filter = "all";
  update();
  query.focus();
};
update();
