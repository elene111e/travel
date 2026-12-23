const FALLBACK_IMAGE =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <rect width="800" height="500" fill="#ede6da"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
        font-family="Georgia, serif" font-size="28" fill="#5c5852">Wanderlust Route</text>
    </svg>`
  );

const destinations = [
  {
    id: 1,
    country: "Georgia",
    city: "Svaneti",
    continent: "Europe",
    days: 4,
    price: 620,
    discount: 15,
    rating: 4.9,
    category: "Mountain",
    image: "https://images.unsplash.com/photo-1565008576549-57569a49371d?auto=format&fit=crop&w=800&q=80",
    summary: "Stone towers, high passes, and autumn pastures above Mestia."
  },
  {
    id: 2,
    country: "Japan",
    city: "Kyoto",
    continent: "Asia",
    days: 6,
    price: 1850,
    discount: 0,
    rating: 4.9,
    category: "Culture",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
    summary: "Cedar alleys, morning tea rooms, and quiet temple courtyards."
  },
  {
    id: 3,
    country: "Portugal",
    city: "Porto",
    continent: "Europe",
    days: 4,
    price: 740,
    discount: 20,
    rating: 4.7,
    category: "City",
    image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=800&q=80",
    summary: "Granite facades, river ferries, and Atlantic seafood counters."
  },
  {
    id: 4,
    country: "Morocco",
    city: "Chefchaouen",
    continent: "Africa",
    days: 3,
    price: 510,
    discount: 10,
    rating: 4.6,
    category: "Culture",
    image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=800&q=80",
    summary: "Rif foothills, stepped lanes, and cool evening courtyards."
  },
  {
    id: 5,
    country: "Chile",
    city: "Valparaiso",
    continent: "South America",
    days: 5,
    price: 1290,
    discount: 0,
    rating: 4.8,
    category: "Coast",
    image: "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?auto=format&fit=crop&w=800&q=80",
    summary: "Funicular hills, harbor fog, and Pacific cliffside trails."
  },
  {
    id: 6,
    country: "Italy",
    city: "Trieste",
    continent: "Europe",
    days: 3,
    price: 680,
    discount: 15,
    rating: 4.8,
    category: "Coast",
    image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=800&q=80",
    summary: "Habsburg piers, espresso houses, and limestone karst paths."
  },
  {
    id: 7,
    country: "Mexico",
    city: "Oaxaca",
    continent: "North America",
    days: 6,
    price: 1120,
    discount: 0,
    rating: 4.9,
    category: "Culinary",
    image: "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80",
    summary: "Market moles, mezcal palenques, and highland weaving towns."
  },
  {
    id: 8,
    country: "Oman",
    city: "Nizwa",
    continent: "Asia",
    days: 4,
    price: 1410,
    discount: 12,
    rating: 4.7,
    category: "Desert",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    summary: "Date groves, mudbrick forts, and canyon rim drives."
  },
  {
    id: 9,
    country: "New Zealand",
    city: "Nelson",
    continent: "Oceania",
    days: 7,
    price: 2140,
    discount: 0,
    rating: 4.8,
    category: "Coast",
    image: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=800&q=80",
    summary: "Tasman bays, beech forests, and kayak coves."
  },
  {
    id: 10,
    country: "Greece",
    city: "Pelion",
    continent: "Europe",
    days: 5,
    price: 890,
    discount: 18,
    rating: 4.6,
    category: "Mountain",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
    summary: "Chestnut villages overlooking the Pagasetic Gulf."
  },
  {
    id: 11,
    country: "Peru",
    city: "Arequipa",
    continent: "South America",
    days: 5,
    price: 1190,
    discount: 0,
    rating: 4.7,
    category: "Mountain",
    image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80",
    summary: "White sillar stone cloisters beneath El Misti."
  },
  {
    id: 12,
    country: "South Africa",
    city: "Paternoster",
    continent: "Africa",
    days: 4,
    price: 960,
    discount: 10,
    rating: 4.5,
    category: "Coast",
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=800&q=80",
    summary: "Whitewashed fishing cottages and windswept dunes."
  }
];

let wishlistIds = [];
let bookings = [];

function getFinalPrice(item) {
  if (item.discount > 0) {
    return Math.round(item.price * (1 - item.discount / 100));
  } else {
    return item.price;
  }
}

function getTopRated(list) {
  const copy = [];
  for (let i = 0; i < list.length; i++) {
    copy.push(list[i]);
  }
  copy.sort(function (a, b) {
    return b.rating - a.rating;
  });
  return copy.slice(0, 3);
}

function getTotalValue(list) {
  return list.reduce(function (sum, item) {
    return sum + getFinalPrice(item);
  }, 0);
}

function getShortTours(list) {
  return list.filter(function (item) {
    return item.days < 5;
  });
}

function countByContinent(list) {
  const counts = {};
  list.forEach(function (item) {
    counts[item.continent] = (counts[item.continent] || 0) + 1;
  });
  return counts;
}

function getBookingsTotal(list) {
  return list.reduce(function (sum, b) {
    return sum + b.totalPrice;
  }, 0);
}

function createCardHTML(item) {
  const isSaved = wishlistIds.includes(item.id);
  const priceNow = getFinalPrice(item);
  const priceText = item.discount > 0
    ? `<s>$${item.price}</s>$${priceNow}`
    : `$${priceNow}`;
  const badge = item.discount > 0
    ? `<span class="discount-badge">-${item.discount}%</span>`
    : "";

  return `
    <article class="card">
      <div class="card-media">
        ${badge}
        <img src="${item.image}" alt="${item.city}, ${item.country}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
      </div>
      <div class="card-body">
        <div class="card-top">
          <h3 class="card-title">${item.city}, ${item.country}</h3>
          <span class="card-price">${priceText}</span>
        </div>
        <div class="card-meta">
          <span>${item.days} days</span>
          <span>★ ${item.rating}</span>
          <span>${item.category}</span>
          <span>${item.continent}</span>
        </div>
        <div class="card-actions">
          <button type="button" class="btn btn-ghost" data-action="details" data-id="${item.id}">View Details</button>
          <button type="button" class="btn btn-ghost ${isSaved ? "saved" : ""}" data-action="wishlist" data-id="${item.id}">
            ${isSaved ? "Saved" : "Add to Wishlist"}
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderAll() {
  const query = document.querySelector("#searchInput").value.trim().toLowerCase();
  const filtered = destinations.filter(function (d) {
    return d.city.toLowerCase().includes(query) ||
           d.country.toLowerCase().includes(query) ||
           d.category.toLowerCase().includes(query);
  });

  document.querySelector("#destinationsGrid").innerHTML = filtered.map(createCardHTML).join("");
  document.querySelector("#destinationsCount").textContent = filtered.length + " of " + destinations.length + " routes";

  const offers = destinations.filter(function (d) {
    return d.discount > 0;
  });
  document.querySelector("#offersGrid").innerHTML = offers.map(createCardHTML).join("");

  const savedList = destinations.filter(function (d) {
    return wishlistIds.includes(d.id);
  });
  document.querySelector("#favoritesGrid").innerHTML =
    savedList.length > 0
      ? savedList.map(createCardHTML).join("")
      : "<p class='meta-note'>No favorites yet.</p>";

  document.querySelector("#favoritesCount").textContent = savedList.length + " saved";
  document.querySelector("#navFavorites").textContent = "Favorites (" + savedList.length + ")";

  const top3 = getTopRated(destinations);
  const totalVal = getTotalValue(destinations);
  const shortTours = getShortTours(destinations);
  const byContinent = countByContinent(destinations);

  document.querySelector("#metricsGrid").innerHTML = `
    <div class="metric-box">
      <div class="metric-label">Top 3 Rated</div>
      <div class="metric-value">${top3.map(d => d.city).join(", ")}</div>
      <div class="meta-note">${top3.map(d => d.rating).join(" / ")}</div>
    </div>
    <div class="metric-box">
      <div class="metric-label">Total Catalog Value</div>
      <div class="metric-value">$${totalVal}</div>
      <div class="meta-note">All 12 destinations</div>
    </div>
    <div class="metric-box">
      <div class="metric-label">Under 5 Days</div>
      <div class="metric-value">${shortTours.length} tours</div>
      <div class="meta-note">${shortTours.map(d => d.city).join(", ")}</div>
    </div>
    <div class="metric-box">
      <div class="metric-label">Continents</div>
      <div class="metric-value">${Object.keys(byContinent).length} regions</div>
      <div class="meta-note">${Object.entries(byContinent).map(([k, v]) => k + ": " + v).join(" · ")}</div>
    </div>
  `;

  renderBookings();
}

function renderBookings() {
  const listEl = document.querySelector("#bookingsList");
  if (bookings.length === 0) {
    listEl.innerHTML = "<p class='meta-note'>No bookings yet.</p>";
  } else {
    listEl.innerHTML = bookings.map(function (b, idx) {
      return `
        <div class="booking-item">
          <div>
            <strong>${b.destination}</strong>
            <div class="meta-note">${b.name} (${b.email}) · ${b.guests} guests · ${b.days} days</div>
          </div>
          <div>
            <strong>$${b.totalPrice}</strong>
            <button type="button" class="btn btn-ghost" data-delete-index="${idx}">Delete Booking</button>
          </div>
        </div>
      `;
    }).join("");
  }
  document.querySelector("#bookingsTotal").textContent = "$" + getBookingsTotal(bookings);
}

function fillDestinationSelect() {
  const select = document.querySelector("#bookingDestination");
  select.innerHTML = destinations.map(function (d) {
    return `<option value="${d.id}">${d.city}, ${d.country} ($${getFinalPrice(d)})</option>`;
  }).join("");
}

document.querySelector("#searchInput").addEventListener("input", renderAll);

document.addEventListener("click", function (e) {
  const btn = e.target.closest("button");
  if (!btn) return;

  if (btn.dataset.action === "wishlist") {
    const id = Number(btn.dataset.id);
    const index = wishlistIds.indexOf(id);
    if (index > -1) {
      wishlistIds.splice(index, 1);
    } else {
      wishlistIds.push(id);
    }
    btn.classList.toggle("saved");
    renderAll();
  }

  if (btn.dataset.action === "details") {
    const id = Number(btn.dataset.id);
    const item = destinations.find(function (d) {
      return d.id === id;
    });
    if (!item) return;
    document.querySelector("#modalContent").innerHTML = `
      <img class="modal-img" src="${item.image}" alt="${item.city}, ${item.country}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
      <h3>${item.city}, ${item.country}</h3>
      <p class="meta-note">${item.continent} · ${item.category} · ${item.days} days · ★ ${item.rating}</p>
      <p style="margin-top:8px;">${item.summary}</p>
      <p style="margin-top:8px;"><strong>Price: $${getFinalPrice(item)}</strong></p>
    `;
    document.querySelector("#detailsModal").showModal();
  }

  if (btn.dataset.deleteIndex !== undefined) {
    bookings.splice(Number(btn.dataset.deleteIndex), 1);
    renderBookings();
  }
});

document.querySelector("#closeModalBtn").addEventListener("click", function () {
  document.querySelector("#detailsModal").close();
});

document.querySelector("#bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.querySelector("#customerName").value.trim();
  const email = document.querySelector("#customerEmail").value.trim();
  const destId = Number(document.querySelector("#bookingDestination").value);
  const guests = Number(document.querySelector("#guestCount").value);
  const days = Number(document.querySelector("#dayCount").value);
  const dest = destinations.find(function (d) {
    return d.id === destId;
  });
  if (!dest) return;

  const totalPrice = Math.round(getFinalPrice(dest) * guests * (days / dest.days));
  bookings.push({
    name: name,
    email: email,
    destination: dest.city + ", " + dest.country,
    guests: guests,
    days: days,
    totalPrice: totalPrice
  });
  renderBookings();
  e.target.reset();
});

const toTopBtn = document.querySelector("#toTopBtn");
window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    toTopBtn.classList.add("visible");
  } else {
    toTopBtn.classList.remove("visible");
  }
});

toTopBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const navLinks = document.querySelectorAll("nav a");
for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    navLinks.forEach(function (link) {
      link.classList.remove("active");
    });
    this.classList.add("active");
  });
}

fillDestinationSelect();
renderAll();