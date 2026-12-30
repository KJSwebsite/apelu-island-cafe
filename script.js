/* ==========================================================
   APELU ISLAND CAFE - SCRIPT

   SETTINGS YOU CAN CHANGE
   ========================================================== */

// Shows the "preview" strip at the top of every page.
// Change true to false when the real menu, hours and photos are in.
const SHOW_PREVIEW_NOTICE = true;

// Where the contact form sends messages.
const CAFE_EMAIL = "apeluisland@gmail.com";

// Leave this empty ("") and the form opens the visitor's email app.
// To receive messages directly from the page instead, paste a form
// service address between the quotes. README.md explains how.
const FORM_ENDPOINT = "";

/* ==========================================================
   You should not need to edit anything below this line.
   ========================================================== */

/* Preview strip */
if (SHOW_PREVIEW_NOTICE) {
  const notice = document.createElement("p");
  notice.className = "preview-notice";
  notice.textContent = "Preview: the photos, menu items and hours on this site are samples.";
  document.querySelector(".skip-link").after(notice);
}

/* Mobile menu */
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".site-header")) setMenu(false);
});

/* If a photo cannot load, show the leaf placeholder instead of a broken icon */
function usePlaceholder(img) {
  if (img.dataset.failed) return;
  img.dataset.failed = "true";
  img.src = "assets/images/photo-placeholder.svg";
}
document.querySelectorAll("img").forEach((img) => {
  if (img.complete && img.naturalWidth === 0) usePlaceholder(img);
  img.addEventListener("error", () => usePlaceholder(img));
});

/* Menu page: highlight the category being read */
const categoryNav = document.querySelector(".category-nav");
if (categoryNav) {
  const list = categoryNav.querySelector("ul");
  const links = [...categoryNav.querySelectorAll("a")];
  const sections = links.map((link) => document.querySelector(link.getAttribute("href")));
  let current = null;

  const update = () => {
    const line = categoryNav.getBoundingClientRect().bottom + 40;
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    let index = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= line) index = i;
    });
    if (atEnd) index = sections.length - 1;
    if (links[index] === current) return;
    if (current) current.removeAttribute("aria-current");
    current = links[index];
    current.setAttribute("aria-current", "true");
    // Keep the highlighted button visible on narrow screens
    list.scrollLeft = current.offsetLeft - list.offsetLeft - (list.clientWidth - current.offsetWidth) / 2;
  };
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}

/* Gallery page: filters and full-size viewer */
const galleryGrid = document.querySelector(".gallery-grid");
if (galleryGrid) {
  const figures = [...galleryGrid.querySelectorAll("figure")];
  const filterButtons = [...document.querySelectorAll(".filters button")];
  const count = document.querySelector("#gallery-count");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const chosen = button.dataset.filter;
      filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      figures.forEach((f) => { f.hidden = chosen !== "all" && f.dataset.category !== chosen; });
      count.textContent = figures.filter((f) => !f.hidden).length + " photos shown";
    });
  });

  const box = document.querySelector(".lightbox");
  const boxImage = box.querySelector("img");
  const boxCaption = box.querySelector("p");
  let position = 0;
  const visible = () => figures.filter((f) => !f.hidden);

  const show = (i) => {
    const shown = visible();
    position = (i + shown.length) % shown.length;
    const img = shown[position].querySelector("img");
    boxImage.src = img.src;
    boxImage.alt = img.alt;
    boxCaption.textContent = img.alt;
  };

  figures.forEach((figure) => {
    figure.querySelector("button").addEventListener("click", () => {
      show(visible().indexOf(figure));
      box.showModal();
    });
  });
  box.querySelector("[data-previous]").addEventListener("click", () => show(position - 1));
  box.querySelector("[data-next]").addEventListener("click", () => show(position + 1));
  box.querySelector("[data-close]").addEventListener("click", () => box.close());
  box.addEventListener("click", (event) => { if (event.target === box) box.close(); });
  box.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(position - 1);
    if (event.key === "ArrowRight") show(position + 1);
  });
}

/* Contact form */
const form = document.querySelector("#contact-form");
if (form) {
  const status = document.querySelector("#form-status");
  const help = document.querySelector("#form-help");
  const button = form.querySelector("button");
  const problems = {
    name: "Enter your name.",
    email: "Enter an email address like name@example.com.",
    message: "Write a message.",
  };

  form.noValidate = true;
  if (FORM_ENDPOINT) {
    help.textContent = "Your message goes straight to the cafe's inbox.";
    button.textContent = "Send message";
  }

  const say = (text) => { status.hidden = false; status.textContent = text; };

  // Shows or clears the message under one field. Returns true if the field is fine.
  const check = (field) => {
    const ok = field.checkValidity() && field.value.trim() !== "";
    const error = document.querySelector("#" + field.id + "-error");
    error.textContent = ok ? "" : problems[field.name];
    error.hidden = ok;
    field.setAttribute("aria-invalid", String(!ok));
    return ok;
  };
  const fields = Object.keys(problems).map((name) => form.elements[name]);
  fields.forEach((field) => field.addEventListener("input", () => {
    if (field.getAttribute("aria-invalid") === "true") check(field);
  }));

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const bad = fields.filter((field) => !check(field));
    if (bad.length) { bad[0].focus(); return; }
    if (form.elements.website.value) return; // filled in by spam robots only

    const [name, email, message] = fields.map((field) => field.value.trim());

    if (!FORM_ENDPOINT) {
      const subject = encodeURIComponent("Website message from " + name);
      const body = encodeURIComponent(message.replace(/\r?\n/g, "\r\n") + "\r\n\r\nFrom: " + name + "\r\nReply to: " + email);
      window.location.href = "mailto:" + CAFE_EMAIL + "?subject=" + subject + "&body=" + body;
      say("Your email app should now be open with your message in it. Press send there to finish. If nothing opened, write to " + CAFE_EMAIL + ".");
      return;
    }

    button.disabled = true;
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!response.ok) throw new Error("Form service answered " + response.status);
      form.reset();
      say("Message sent. The cafe will reply to " + email + ".");
    } catch (error) {
      say("The message did not go through. Email " + CAFE_EMAIL + " or call (757) 338-6125 instead.");
    }
    button.disabled = false;
  });
}

/* Current year in the footer */
document.querySelector("#year").textContent = new Date().getFullYear();
