// UTM Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.

// make the page remember Saving things in the browser (localStorage), so Dark mode and Saved survive a refresh //
function loadValue(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (error) {
    return fallback;
  }
}

function saveValue(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // nothing to do: the page just will not remember it
  }
}

// PART B: DARK MODE (all pages)
// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";
  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", goDark);
});

// PART C: CARDS FROM THE ARRAY
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
const savedIds = [];
const savedCount = document.querySelector("#savedCount");
const tourList = document.querySelector("#tourList");

function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  }
  return "$" + price;
}
// - cardHTML(item): returns the HTML for one card
// Build the HTML for one card.
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
function cardHTML(item) {
  const isSaved = savedIds.includes(item.id);
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card menu-card h-100">
        <img class="card-img-top" src="${item.image}" alt="${item.title}" width="800" height="520">
        <div class="card-body d-flex flex-column">
          <h3 class="card-title">${item.title}</h3>
          <p>${item.category} · ${priceLabel(item.price)}</p>
          <p>${item.description}</p>
          <div class="card-actions">
            <a class="btn-outline theme-primary" href="detail.html?id=${item.id}">Details<span class="visually-hidden"> for ${item.title}</span></a>
            <button type="button" class="btn-solid theme-primary save-btn${isSaved ? " is-saved" : ""}"
              data-id="${item.id}" aria-pressed="${isSaved}">${isSaved ? "Saved" : "Save"}</button>
          </div>
        </div>
      </div>
    </div>`;
}

// - Draw the cards into #tourList with map and join.
tourList.innerHTML = items.map(cardHTML).join("");
// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.
tourList.addEventListener("click", event => {
  const btn = event.target.closest(".save-btn");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const isSaved = btn.classList.toggle("is-saved");
  btn.textContent = isSaved ? "Saved" : "Save";
  btn.setAttribute("aria-pressed", isSaved);
  if (isSaved) {
    savedIds.push(id);
  } else {
    savedIds.splice(savedIds.indexOf(id), 1);
  }
  savedCount.textContent = savedIds.length;
});

// Only the index page has #tourList, so everything that uses it goes inside this if.
if (tourList) {
  // - Draw the cards into #tourList with map and join.
  tourList.innerHTML = items.map(cardHTML).join("");
  // - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
  //   #savedCount always shows how many items are saved.
  tourList.addEventListener("click", event => {
    const btn = event.target.closest(".save-btn");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const isSaved = btn.classList.toggle("is-saved");
    btn.textContent = isSaved ? "Saved" : "Save";
    btn.setAttribute("aria-pressed", isSaved);
    if (isSaved) {
      savedIds.push(id);
    } else {
      savedIds.splice(savedIds.indexOf(id), 1);
    }
    savedCount.textContent = savedIds.length;
  });

  // - Draw the cards into #tourList with map and join.
  tourList.innerHTML = items.map(cardHTML).join("");
  // - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
  //   #savedCount always shows how many items are saved.
  tourList.addEventListener("click", event => {
    const btn = event.target.closest(".save-btn");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const isSaved = btn.classList.toggle("is-saved");
    btn.textContent = isSaved ? "Saved" : "Save";
    btn.setAttribute("aria-pressed", isSaved);
    if (isSaved) {
      savedIds.push(id);
    } else {
      savedIds.splice(savedIds.indexOf(id), 1);
    }
    savedCount.textContent = savedIds.length;
  });

// PART D: FILTER AND SEARCH
// - Two state variables: activeCategory and query.
let activeCategory = "All";
let query = "";
const count = document.querySelector("#count");

// - One update() function: filter the items, draw them, update #count.
function renderItems(list) {
    if (list.length === 0) {
      tourList.innerHTML = "<p class=\"no-results\">No items match your search. Try another word or choose All.</p>";
    } else {
      tourList.innerHTML = list.map(cardHTML).join("");
    }
    count.textContent = `Showing ${list.length} of ${items.length} items`;
  }

function update() {
    const shown = items.filter(item =>
      (activeCategory === "All" || item.category === activeCategory) &&
      `${item.title} ${item.category} ${item.description}`.toLowerCase().includes(query)
    );
    renderItems(shown);
  }

// - Category buttons (.filter-btn) set activeCategory, move is-active and aria-pressed.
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

  // - #searchBox (input event) sets query. Ignore capital letters.
  const searchBox = document.querySelector("#searchBox");
  searchBox.addEventListener("input", event => {
    query = event.target.value.trim().toLowerCase();
    update();
  });

  // - #count shows "Showing 3 of 8 items". If nothing matches, show a message.
  update();
}

// DETAIL PAGE (detail.html): one item chosen by ?id= in the address
const itemTitle = document.querySelector("#itemTitle");

if (itemTitle) {
  // detail.html?id=3 -> "3". With no id in the address, show the first item.
  const idText = new URLSearchParams(window.location.search).get("id");
  const item = idText === null ? items[0] : items.find(entry => entry.id === Number(idText));

  if (item) {
    document.title = `${item.title} | UTM Cafe`;
    document.querySelector("#itemCategory").textContent = item.category;
    itemTitle.textContent = item.title;
    document.querySelector("#itemLead").textContent = item.description;
    document.querySelector("#itemDetails").textContent = item.details;

    const image = document.querySelector("#itemImage");
    image.src = item.image;
    image.alt = `Illustration of ${item.title}`;

    document.querySelector("#itemHighlights").innerHTML =
      item.highlights.map(text => `<li>${text}</li>`).join("");

    document.querySelector("#specCategory").textContent = item.category;
    document.querySelector("#specPrice").textContent = "$" + item.price.toFixed(2);
    document.querySelector("#specCalories").textContent = `${item.calories} kcal`;
    document.querySelector("#specPrep").textContent = `${item.prepMinutes} min`;
    document.querySelector("#specDietary").textContent = item.dietary;

    // Save button on the detail page: same idea as the Save buttons on the cards.
    const detailSaveBtn = document.querySelector("#detailSaveBtn");
    detailSaveBtn.addEventListener("click", () => {
      const isSaved = detailSaveBtn.classList.toggle("is-saved");
      detailSaveBtn.textContent = isSaved ? "Saved" : "Save";
      detailSaveBtn.setAttribute("aria-pressed", isSaved);
      if (isSaved) {
        savedIds.push(item.id);
      } else {
        savedIds.splice(savedIds.indexOf(item.id), 1);
      }
      savedCount.textContent = savedIds.length;
    });

    // Read more / Show less: same idea as the Hide note button in the lab.
    const itemDetails = document.querySelector("#itemDetails");
    const readMoreBtn = document.querySelector("#readMoreBtn");
    readMoreBtn.addEventListener("click", () => {
      const isClamped = itemDetails.classList.toggle("is-clamped");
      readMoreBtn.textContent = isClamped ? "Read more" : "Show less";
      readMoreBtn.setAttribute("aria-expanded", !isClamped);
    });
  } else {
    // The address names an item that does not exist.
    document.title = "Item not found | UTM Cafe";
    document.querySelector("#itemCategory").textContent = "Not found";
    itemTitle.textContent = "We could not find that item";
    document.querySelector("#itemLead").textContent = "Go back to the menu and choose an item from the list.";
    document.querySelector(".detail-main .row").classList.add("d-none");
  }
}
