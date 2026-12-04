const themeBtn = document.querySelector("#themeBtn");
const savedCount = document.querySelector("#savedCount");

// index.html only
const tourList = document.querySelector("#tourList");
const count = document.querySelector("#count");
const searchBox = document.querySelector("#searchBox");
const openStatus = document.querySelector("#openStatus");

// detail.html only
const itemTitle = document.querySelector("#itemTitle");
const itemDetails = document.querySelector("#itemDetails");
const readMoreBtn = document.querySelector("#readMoreBtn");
const detailSaveBtn = document.querySelector("#detailSaveBtn");

// State
const savedIds = [];
let activeCategory = "All";
let query = "";

// Turn a price into a short label for the cards.
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  }
  return "$" + price;
}

// Save or unsave one item: update the button, savedIds and the navbar count.
function toggleSaved(btn, id) {
  const isSaved = btn.classList.toggle("is-saved");
  btn.textContent = isSaved ? "Saved" : "Save";
  btn.setAttribute("aria-pressed", isSaved);
  if (isSaved) {
    savedIds.push(id);
  } else {
    savedIds.splice(savedIds.indexOf(id), 1);
  }
  savedCount.textContent = savedIds.length;
}

// Show "Open now" or "Closed now" in the hero, worked out from the current time.
// Hours: Monday to Friday 8 AM to 6 PM, Saturday 10 AM to 4 PM, Sunday closed.
function showOpenStatus() {
  const now = new Date();
  const day = now.getDay();     // 0 is Sunday, 1 is Monday ... 6 is Saturday
  const hour = now.getHours();  // 0 to 23, so 2 PM is 14

  let isOpen = false;
  if (day >= 1 && day <= 5 && hour >= 8 && hour < 18) {
    isOpen = true;
  } else if (day === 6 && hour >= 10 && hour < 16) {
    isOpen = true;
  }

  openStatus.textContent = isOpen ? "Open now" : "Closed now";
  openStatus.classList.toggle("is-open", isOpen);
}

// Fill the stats strip: number of items, number of categories, lowest price.
function showStats() {
  const categories = [];
  let lowest = items[0].price;
  for (const item of items) {
    if (!categories.includes(item.category)) {
      categories.push(item.category);
    }
    if (item.price < lowest) {
      lowest = item.price;
    }
  }
  document.querySelector("#statItems").textContent = items.length;
  document.querySelector("#statCategories").textContent = categories.length;
  document.querySelector("#statFrom").textContent = "$" + lowest;
}

// Build the HTML for one card (only our own data goes into innerHTML).
function cardHTML(item) {
  const isSaved = savedIds.includes(item.id);
  return `
    <div class="col-12 md:col-6 lg:col-4">
        <div class="card menu-card h-100">
          <img class="card-img-top ratio-4x3 object-fit-cover" src="${item.image}" alt="${item.title}">
          <div class="card-body d-flex flex-column">
          <div class="card-meta">
            <span class="badge badge-subtle theme-primary">${item.category}</span>
            <span class="card-price">${priceLabel(item.price)}</span>
          </div>
          <h3 class="card-title">${item.title}</h3>
          <p>${item.description}</p>
          <div class="card-actions">
            <button type="button" class="btn-outline theme-primary details-btn" data-id="${item.id}"
              data-bs-toggle="dialog" data-bs-target="#exampleDialog">Details<span class="visually-hidden"> for ${item.title}</span></button>
            <button type="button" class="btn-solid theme-primary save-btn${isSaved ? " is-saved" : ""}" 
              data-id="${item.id}" aria-pressed="${isSaved}">${isSaved ? "Saved" : "Save"}</button>
            </div>
        </div>
      </div>
    </div>`;
}

// - One update() function: filter the items, draw them, update #count.
function renderItems(list) {
    if (list.length === 0) {
      tourList.innerHTML = "<p class=\"no-results\">No items match your search. Try another word or choose All.</p>";
    } else {
      tourList.innerHTML = list.map(cardHTML).join("");
    }
    count.textContent = `Showing ${list.length} of ${items.length} items`;
  }

// Keep the items that match the category and the search text, then draw them.
function update() {
    const shown = items.filter(item =>
      (activeCategory === "All" || item.category === activeCategory) &&
      `${item.title} ${item.category} ${item.description}`.toLowerCase().includes(query)
    );
    renderItems(shown);
  }

// Fill detail.html with the featured item (the first item in data.js).
function showFeatured() {
  const item = items[0];
  itemTitle.textContent = item.title;
  document.querySelector("#itemCategory").textContent = `Featured · ${item.category}`;
  document.querySelector("#itemLead").textContent = item.description;
  itemDetails.textContent = item.details;

  const itemImage = document.querySelector("#itemImage");
  itemImage.setAttribute("src", item.image);
  itemImage.setAttribute("alt", item.title);

  document.querySelector("#itemHighlights").innerHTML =
    item.highlights.map(text => `<li>${text}</li>`).join("");

  document.querySelector("#specCategory").textContent = item.category;
  document.querySelector("#specPrice").textContent = "$" + item.price;
  document.querySelector("#specCalories").textContent = `${item.calories} kcal`;
  document.querySelector("#specPrep").textContent = `${item.prepMinutes} min`;
  document.querySelector("#specDietary").textContent = item.dietary;
}


// FEATURE 1: DARK MODE (all pages). Switch data-bs-theme on <html>.
themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";
  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", goDark);
});

// INDEX PAGE
if (tourList) {
  // FEATURE 3: open / closed status
  showOpenStatus();
  showStats();

  // FEATURE 2: SAVED COUNTER. One listener on the container handles every
  // Save and Details button, even after the filter draws the cards again.
  tourList.addEventListener("click", event => {
    const saveBtn = event.target.closest(".save-btn");
    if (saveBtn) {
      toggleSaved(saveBtn, Number(saveBtn.dataset.id));
    }
  });

  // Category buttons: set activeCategory, move is-active and aria-pressed.
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.category;
      document.querySelectorAll(".filter-btn").forEach(b => {
        const isActive = b === btn;
        b.classList.toggle("is-active", isActive);
        b.setAttribute("aria-pressed", isActive);
      });
      update();
    });
  });

  // Search box: the input event fires on every key, so results update live.
  searchBox.addEventListener("input", event => {
    query = event.target.value.toLowerCase();
    update();
  });

  update();
}

// DETAIL PAGE
if (itemTitle) {
  showFeatured();

  // Save button in the sidebar: same idea as the Save buttons on the cards.
  detailSaveBtn.addEventListener("click", () => {
    toggleSaved(detailSaveBtn, items[0].id);
  });

  // Removing is-clamped shows the full text; adding it back cuts it to 2 lines.
  // Bootstrap's d-none class hides the extra paragraph until the button is clicked.
  readMoreBtn.addEventListener("click", () => {
    const isClamped = itemDetails.classList.toggle("is-clamped");
    readMoreBtn.textContent = isClamped ? "Read more" : "Show less";
    readMoreBtn.setAttribute("aria-expanded", !isClamped);
  });
}

