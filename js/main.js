// Campus Cafe: behaviour for index.html, detail.html and contact.html.
// Each page loads this file, so every feature first checks that its elements exist.
//
// AI use: I used Claude (an AI tool) to help write this file. I gave it my Lab 7-8
// code, the Week 2 to 11 course materials and the Project 2 brief. I read through
// every function so that I can explain it, and I tested the pages myself.
// (Edit this note so it describes what you really did.)

// ---------------------------------------------------------------------------
// Shared helpers
// ---------------------------------------------------------------------------

const STORAGE_KEYS = { saved: "campusCafe.saved", theme: "campusCafe.theme" };

// Read a value saved in the browser. Storage can be blocked, so fall back safely.
function readStored(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (error) {
    return fallback;
  }
}

// Save a value in the browser. If storage is blocked the page still works.
function writeStored(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // Nothing to do: saved items just will not survive a reload.
  }
}

// Format a number as a price, for example 4.5 becomes "$4.50".
function formatPrice(price) {
  return "$" + price.toFixed(2);
}

// ---------------------------------------------------------------------------
// Feature 1: dark mode toggle (all pages)
// ---------------------------------------------------------------------------

// Put the page in light or dark mode and update the button to match.
function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.setAttribute("data-bs-theme", isDark ? "dark" : "light");
  const button = document.querySelector("#themeBtn");
  if (button) {
    button.textContent = isDark ? "Light mode" : "Dark mode";
    button.setAttribute("aria-pressed", isDark);
  }
}

// Start in the last theme the visitor chose, and switch it when the button is used.
function initThemeToggle() {
  applyTheme(readStored(STORAGE_KEYS.theme, "light"));
  const button = document.querySelector("#themeBtn");
  button.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    writeStored(STORAGE_KEYS.theme, next);
  });
}

// ---------------------------------------------------------------------------
// Feature 2: saved items and the navbar counter (all pages)
// ---------------------------------------------------------------------------

// A Set holds each saved id once, so toggling twice always returns to the start.
const storedIds = readStored(STORAGE_KEYS.saved, []);
const savedIds = new Set(
  (Array.isArray(storedIds) ? storedIds : []).filter(id => items.some(item => item.id === id))
);

// Show how many items are saved in the navbar badge.
function updateSavedCount() {
  document.querySelector("#savedCount").textContent = savedIds.size;
}

// Make a Save button show the saved or unsaved state of its item.
function paintSaveButton(button) {
  const isSaved = savedIds.has(Number(button.dataset.id));
  button.classList.toggle("is-saved", isSaved);
  button.textContent = isSaved ? "Saved" : "Save";
  button.setAttribute("aria-pressed", isSaved);
}

// Add or remove an item from the saved list, remember it, and refresh the badge.
function toggleSaved(id) {
  if (savedIds.has(id)) {
    savedIds.delete(id);
  } else {
    savedIds.add(id);
  }
  writeStored(STORAGE_KEYS.saved, [...savedIds]);
  updateSavedCount();
}

// ---------------------------------------------------------------------------
// Feature 3: open now / closed status from the current time (index page)
// ---------------------------------------------------------------------------

// Opening hours by weekday number (0 is Sunday). null means closed all day.
const OPENING_HOURS = [
  null,
  { open: 8, close: 18 },
  { open: 8, close: 18 },
  { open: 8, close: 18 },
  { open: 8, close: 18 },
  { open: 8, close: 18 },
  { open: 10, close: 16 }
];
const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// Turn an hour like 18 into "6 PM".
function formatHour(hour) {
  const suffix = hour >= 12 ? "PM" : "AM";
  return `${hour % 12 === 0 ? 12 : hour % 12} ${suffix}`;
}

// Work out whether the cafe is open at a given moment, and what to tell the visitor.
function getOpenStatus(now) {
  const today = OPENING_HOURS[now.getDay()];
  if (today && now.getHours() >= today.open && now.getHours() < today.close) {
    return { isOpen: true, text: `Open now, until ${formatHour(today.close)}` };
  }
  if (today && now.getHours() < today.open) {
    return { isOpen: false, text: `Closed, opens today at ${formatHour(today.open)}` };
  }
  // Closed for the day: look ahead for the next day with opening hours.
  for (let offset = 1; offset <= 7; offset += 1) {
    const dayIndex = (now.getDay() + offset) % 7;
    const hours = OPENING_HOURS[dayIndex];
    if (hours) {
      const when = offset === 1 ? "tomorrow" : DAY_NAMES[dayIndex];
      return { isOpen: false, text: `Closed, opens ${when} at ${formatHour(hours.open)}` };
    }
  }
  return { isOpen: false, text: "Closed" };
}

// Show the status in the hero and keep it fresh while the page stays open.
function initOpenStatus() {
  const element = document.querySelector("#openStatus");
  if (!element) return;
  const refresh = () => {
    const status = getOpenStatus(new Date());
    element.textContent = status.text;
    element.classList.toggle("is-open", status.isOpen);
  };
  refresh();
  setInterval(refresh, 60000);
}

// ---------------------------------------------------------------------------
// Index page: cards from data, category filter, live search
// ---------------------------------------------------------------------------

// The two things the visitor controls. update() always reads both.
const catalogueState = { category: "All", query: "" };

// Build the HTML for one card. Only our own data goes into innerHTML.
function buildCard(item) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <article class="card menu-card h-100">
        <img class="card-img-top" src="${item.image}" alt="${item.title}" width="800" height="520" loading="lazy">
        <div class="card-body">
          <div class="card-meta">
            <span class="badge badge-subtle theme-primary">${item.category}</span>
            <span class="card-price">${formatPrice(item.price)}</span>
          </div>
          <h3 class="card-title">${item.title}</h3>
          <p>${item.description}</p>
          <div class="card-actions">
            <a class="btn-outline theme-primary" href="detail.html?id=${item.id}">Details<span class="visually-hidden"> for ${item.title}</span></a>
            <button type="button" class="btn-solid theme-primary save-btn" data-id="${item.id}" aria-pressed="false">Save</button>
          </div>
        </div>
      </article>
    </div>`;
}

// True when an item matches the chosen category and the search text.
function matchesFilters(item) {
  const inCategory = catalogueState.category === "All" || item.category === catalogueState.category;
  const searchable = `${item.title} ${item.description} ${item.category} ${item.dietary}`.toLowerCase();
  return inCategory && searchable.includes(catalogueState.query);
}

// Filter the items, draw the cards, and update the result count.
function updateCatalogue() {
  const grid = document.querySelector("#cardGrid");
  const shown = items.filter(matchesFilters);

  if (shown.length === 0) {
    // textContent, not innerHTML, because the search text was typed by the visitor.
    const message = document.createElement("p");
    message.className = "no-results";
    message.textContent = catalogueState.query
      ? `No items match "${catalogueState.query}". Try another word or choose All.`
      : "No items in this category yet.";
    grid.replaceChildren(message);
  } else {
    grid.innerHTML = shown.map(buildCard).join("");
    grid.querySelectorAll(".save-btn").forEach(paintSaveButton);
  }
  document.querySelector("#resultCount").textContent = `Showing ${shown.length} of ${items.length} items`;
}

// Make one filter button per category found in the data, plus All.
function buildFilterButtons() {
  const categories = ["All", ...new Set(items.map(item => item.category))];
  document.querySelector("#filterBar").innerHTML = categories
    .map(name => `<button type="button" class="btn-subtle theme-primary filter-btn${name === "All" ? " is-active" : ""}" data-category="${name}" aria-pressed="${name === "All"}">${name}</button>`)
    .join("");
}

// Fill in the three numbers in the "at a glance" strip.
function fillStatsStrip() {
  const prices = items.map(item => item.price);
  document.querySelector("#statItems").textContent = items.length;
  document.querySelector("#statCategories").textContent = new Set(items.map(item => item.category)).size;
  document.querySelector("#statFrom").textContent = formatPrice(Math.min(...prices));
}

// Wire up the index page: filters, search box and the Save buttons.
function initCatalogue() {
  buildFilterButtons();
  fillStatsStrip();
  updateCatalogue();
  initOpenStatus();

  const filterBar = document.querySelector("#filterBar");
  filterBar.addEventListener("click", event => {
    const button = event.target.closest(".filter-btn");
    if (!button) return;
    catalogueState.category = button.dataset.category;
    filterBar.querySelectorAll(".filter-btn").forEach(other => {
      const isActive = other === button;
      other.classList.toggle("is-active", isActive);
      other.setAttribute("aria-pressed", isActive);
    });
    updateCatalogue();
  });

  document.querySelector("#searchBox").addEventListener("input", event => {
    catalogueState.query = event.target.value.trim().toLowerCase();
    updateCatalogue();
  });

  // One listener on the grid handles every Save button, even after a redraw.
  document.querySelector("#cardGrid").addEventListener("click", event => {
    const button = event.target.closest(".save-btn");
    if (!button) return;
    toggleSaved(Number(button.dataset.id));
    paintSaveButton(button);
  });
}

// ---------------------------------------------------------------------------
// Detail page: one item chosen by ?id= in the address, plus Read more toggle
// ---------------------------------------------------------------------------

// Find the item named in the address. With no id at all, show the first item.
function findRequestedItem() {
  const idText = new URLSearchParams(window.location.search).get("id");
  if (idText === null) return items[0];
  return items.find(item => item.id === Number(idText));
}

// Fill the detail page with one item's data (all text goes in with textContent).
function showItem(item) {
  document.title = `${item.title} | Campus Cafe`;
  document.querySelector("#itemCategory").textContent = item.category;
  document.querySelector("#itemTitle").textContent = item.title;
  document.querySelector("#itemLead").textContent = item.description;
  document.querySelector("#itemDetails").textContent = item.details;

  const image = document.querySelector("#itemImage");
  image.src = item.image;
  image.alt = `Illustration of ${item.title}`;

  const list = document.querySelector("#itemHighlights");
  list.replaceChildren(...item.highlights.map(text => {
    const entry = document.createElement("li");
    entry.textContent = text;
    return entry;
  }));

  document.querySelector("#specCategory").textContent = item.category;
  document.querySelector("#specPrice").textContent = formatPrice(item.price);
  document.querySelector("#specCalories").textContent = `${item.calories} kcal`;
  document.querySelector("#specPrep").textContent = `${item.prepMinutes} min`;
  document.querySelector("#specDietary").textContent = item.dietary;

  const saveButton = document.querySelector("#detailSaveBtn");
  saveButton.dataset.id = item.id;
  paintSaveButton(saveButton);
}

// Show a friendly message when the address names an item that does not exist.
function showMissingItem() {
  document.title = "Item not found | Campus Cafe";
  document.querySelector("#itemTitle").textContent = "We could not find that item";
  document.querySelector("#itemLead").textContent = "Go back to the menu and choose an item from the list.";
  document.querySelector("#itemCategory").textContent = "Not found";
  document.querySelector("#itemDetails").parentElement.hidden = true;
  document.querySelector("aside").hidden = true;
}

// Feature 4: Read more / Show less on the overview text.
function initReadMore() {
  const text = document.querySelector("#itemDetails");
  const button = document.querySelector("#readMoreBtn");
  button.addEventListener("click", () => {
    const isExpanded = text.classList.toggle("is-clamped") === false;
    button.textContent = isExpanded ? "Show less" : "Read more";
    button.setAttribute("aria-expanded", isExpanded);
  });
}

// Wire up the detail page.
function initDetail() {
  const item = findRequestedItem();
  if (item) {
    showItem(item);
    initReadMore();
    document.querySelector("#detailSaveBtn").addEventListener("click", event => {
      toggleSaved(Number(event.currentTarget.dataset.id));
      paintSaveButton(event.currentTarget);
    });
  } else {
    showMissingItem();
  }
}

// ---------------------------------------------------------------------------
// Contact page: validation, live character counter, confirmation
// ---------------------------------------------------------------------------

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MESSAGE_LIMITS = { min: 10, max: 500 };

// One rule per field. Each returns an error message, or "" when the field is fine.
const fieldRules = {
  firstName: field => (field.value.trim() ? "" : "Please enter your first name."),
  lastName: field => (field.value.trim() ? "" : "Please enter your last name."),
  email: field => {
    const value = field.value.trim();
    if (!value) return "Please enter your email address.";
    return EMAIL_PATTERN.test(value) ? "" : "Enter an email address like name@example.com.";
  },
  topic: field => (field.value ? "" : "Please choose a topic so we can send your message to the right person."),
  message: field => {
    const length = field.value.trim().length;
    if (length === 0) return "Please write a message.";
    if (length < MESSAGE_LIMITS.min) return `Please write at least ${MESSAGE_LIMITS.min} characters. You have written ${length}.`;
    return length > MESSAGE_LIMITS.max ? `Please keep your message under ${MESSAGE_LIMITS.max} characters.` : "";
  },
  consent: field => (field.checked ? "" : "Please tick the box so we know we may contact you.")
};

// Show an error under a field and mark it invalid for screen readers too.
function showFieldError(field, message) {
  field.classList.add("is-invalid");
  field.setAttribute("aria-invalid", "true");
  document.querySelector(`#${field.id}Feedback`).textContent = message;
}

// Remove the error from a field.
function clearFieldError(field) {
  field.classList.remove("is-invalid");
  field.removeAttribute("aria-invalid");
  document.querySelector(`#${field.id}Feedback`).textContent = "";
}

// Check one field with its rule. Returns true when the field passes.
function validateField(field) {
  const message = fieldRules[field.id](field);
  if (message) {
    showFieldError(field, message);
    return false;
  }
  clearFieldError(field);
  return true;
}

// Feature 5: live character counter under the message box.
function updateCharCounter() {
  const message = document.querySelector("#message");
  const counter = document.querySelector("#messageCount");
  const length = message.value.length;
  counter.textContent = `${length} / ${MESSAGE_LIMITS.max} characters`;
  counter.classList.toggle("is-near-limit", length >= MESSAGE_LIMITS.max * 0.9);
}

// Wire up the contact form.
function initContactForm() {
  const form = document.querySelector("#contactForm");
  const confirmBox = document.querySelector("#confirmBox");

  form.addEventListener("submit", event => {
    event.preventDefault();
    const fields = [...form.querySelectorAll("[required]")];
    // Check every field (no early exit) so all the problems show at once.
    const results = fields.map(validateField);
    const firstBad = fields[results.indexOf(false)];
    if (firstBad) {
      firstBad.focus();
      return;
    }

    // Success: textContent keeps anything the visitor typed from running as code.
    const first = form.querySelector("#firstName").value.trim();
    const topic = form.querySelector("#topic").value;
    const email = form.querySelector("#email").value.trim();
    confirmBox.textContent = `Thanks, ${first}! We received your message about ${topic} and will reply to ${email} soon.`;
    confirmBox.classList.remove("d-none");
    form.reset();
    updateCharCounter();
    confirmBox.focus();
  });

  // Clear an error as soon as the visitor fixes the field.
  form.addEventListener("input", event => {
    if (event.target.id === "message") updateCharCounter();
    if (event.target.classList.contains("is-invalid")) validateField(event.target);
  });
  // Selects and checkboxes report changes with "change" in some browsers.
  form.addEventListener("change", event => {
    if (event.target.classList.contains("is-invalid")) validateField(event.target);
  });
}

// ---------------------------------------------------------------------------
// Start: run only the features that belong to the current page
// ---------------------------------------------------------------------------

initThemeToggle();
updateSavedCount();

if (document.querySelector("#cardGrid")) initCatalogue();
if (document.querySelector("#itemTitle")) initDetail();
if (document.querySelector("#contactForm")) initContactForm();
