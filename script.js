const fleet = [
  {
    name: "Swift Dzire",
    image: "./assets/vehicles/swift-dzire.webp",
    seats: 4,
    mileage: "22 km/l",
    luggage: "2 bags",
    rate: 14,
    min: "Rs. 2,200",
    extra: "Rs. 14/km",
    night: "Rs. 300",
    waiting: "Rs. 120/hr",
    rating: "4.8 / 5",
    available: true
  },
  {
    name: "Hyundai Creta",
    image: "./assets/vehicles/hyundai-creta.webp",
    seats: 5,
    mileage: "18 km/l",
    luggage: "3 bags",
    rate: 18,
    min: "Rs. 3,000",
    extra: "Rs. 18/km",
    night: "Rs. 400",
    waiting: "Rs. 150/hr",
    rating: "4.9 / 5",
    available: true
  },
  {
    name: "Mahindra Scorpio N",
    image: "./assets/vehicles/mahindra-scorpio-n.webp",
    seats: 7,
    mileage: "15 km/l",
    luggage: "4 bags",
    rate: 20,
    min: "Rs. 3,600",
    extra: "Rs. 20/km",
    night: "Rs. 500",
    waiting: "Rs. 180/hr",
    rating: "4.9 / 5",
    available: true
  },
  {
    name: "Ertiga",
    image: "./assets/vehicles/ertiga.webp",
    seats: 6,
    mileage: "19 km/l",
    luggage: "3 bags",
    rate: 17,
    min: "Rs. 2,900",
    extra: "Rs. 17/km",
    night: "Rs. 400",
    waiting: "Rs. 150/hr",
    rating: "4.7 / 5",
    available: false
  },
  {
    name: "Innova Crysta",
    image: "./assets/vehicles/innova-crysta.webp",
    seats: 7,
    mileage: "14 km/l",
    luggage: "5 bags",
    rate: 22,
    min: "Rs. 4,200",
    extra: "Rs. 22/km",
    night: "Rs. 600",
    waiting: "Rs. 220/hr",
    rating: "5.0 / 5",
    available: true
  },
  {
    name: "Audi A6",
    image: "./assets/vehicles/audi-a6.webp",
    seats: 4,
    mileage: "Premium",
    luggage: "3 bags",
    rate: 48,
    min: "Rs. 9,500",
    extra: "Rs. 48/km",
    night: "Rs. 1,200",
    waiting: "Rs. 450/hr",
    rating: "5.0 / 5",
    available: true
  },
  {
    name: "Mercedes Benz E-Class",
    image: "./assets/vehicles/mercedes-e-class.webp",
    seats: 4,
    mileage: "Premium",
    luggage: "3 bags",
    rate: 52,
    min: "Rs. 10,500",
    extra: "Rs. 52/km",
    night: "Rs. 1,200",
    waiting: "Rs. 450/hr",
    rating: "5.0 / 5",
    available: true
  },
  {
    name: "BMW 5 Series",
    image: "./assets/vehicles/bmw-5-series.webp",
    seats: 4,
    mileage: "Premium",
    luggage: "3 bags",
    rate: 54,
    min: "Rs. 11,000",
    extra: "Rs. 54/km",
    night: "Rs. 1,300",
    waiting: "Rs. 480/hr",
    rating: "5.0 / 5",
    available: true
  },
  {
    name: "Range Rover Vogue",
    image: "./assets/vehicles/range-rover-vogue.webp",
    seats: 5,
    mileage: "Luxury SUV",
    luggage: "4 bags",
    rate: 68,
    min: "Rs. 14,000",
    extra: "Rs. 68/km",
    night: "Rs. 1,600",
    waiting: "Rs. 550/hr",
    rating: "5.0 / 5",
    available: true
  },
  {
    name: "Thar",
    image: "./assets/vehicles/thar.webp",
    seats: 4,
    mileage: "Adventure",
    luggage: "2 bags",
    rate: 26,
    min: "Rs. 5,000",
    extra: "Rs. 26/km",
    night: "Rs. 700",
    waiting: "Rs. 240/hr",
    rating: "4.9 / 5",
    available: true
  },
  {
    name: "Toyota Fortuner",
    image: "./assets/vehicles/toyota-fortuner.webp",
    seats: 7,
    mileage: "12 km/l",
    luggage: "5 bags",
    rate: 34,
    min: "Rs. 6,800",
    extra: "Rs. 34/km",
    night: "Rs. 900",
    waiting: "Rs. 300/hr",
    rating: "4.9 / 5",
    available: true
  },
  {
    name: "Land Rover Defender",
    image: "./assets/vehicles/land-rover-defender.webp",
    seats: 5,
    mileage: "Luxury SUV",
    luggage: "5 bags",
    rate: 72,
    min: "Rs. 15,000",
    extra: "Rs. 72/km",
    night: "Rs. 1,700",
    waiting: "Rs. 600/hr",
    rating: "5.0 / 5",
    available: true
  },
  {
    name: "Tempo Traveller",
    image: "./assets/vehicles/tempo-traveller.webp",
    seats: 17,
    mileage: "10 km/l",
    luggage: "12 bags",
    rate: 32,
    min: "Rs. 6,500",
    extra: "Rs. 32/km",
    night: "Rs. 900",
    waiting: "Rs. 300/hr",
    rating: "4.8 / 5",
    available: true
  }
];

const packages = [
  ["pilgrimage", "Char Dham", "Rs. 68,000", "10-12 days", "Hotel optional", "Breakfast", "2,800 km", "Himalayan circuit", "Warm layers needed"],
  ["rajasthan", "Udaipur", "Rs. 13,500", "2 days", "3-star options", "Breakfast", "410 km", "Jaipur to lakes", "Clear skies"],
  ["rajasthan", "Jaisalmer", "Rs. 24,500", "4 days", "Desert camp", "Breakfast + dinner", "920 km", "Jaipur-Jodhpur-Jaisalmer", "Dry and sunny"],
  ["rajasthan", "Mount Abu", "Rs. 18,800", "3 days", "Hill hotel", "Breakfast", "520 km", "Aravalli escape", "Pleasant evenings"],
  ["rajasthan", "Jaipur", "Rs. 6,500", "1 day", "Not required", "Optional", "120 km", "City palace circuit", "Warm afternoons"],
  ["rajasthan", "Jodhpur", "Rs. 16,200", "2 days", "Heritage stay", "Breakfast", "620 km", "Blue city route", "Sunny"],
  ["pilgrimage", "Pushkar", "Rs. 7,200", "1 day", "Optional", "Optional", "280 km", "Brahma temple route", "Mild"],
  ["pilgrimage", "Ajmer", "Rs. 6,800", "1 day", "Optional", "Optional", "270 km", "Dargah route", "Mild"],
  ["rajasthan", "Ranakpur", "Rs. 15,900", "2 days", "Resort options", "Breakfast", "455 km", "Temple and forest route", "Pleasant"],
  ["rajasthan", "Kumbhalgarh", "Rs. 16,500", "2 days", "Fort resort", "Breakfast", "470 km", "Fort and wildlife", "Cool nights"],
  ["pilgrimage", "Nathdwara", "Rs. 13,900", "2 days", "Darshan hotel", "Breakfast", "420 km", "Shrinathji route", "Clear"],
  ["pilgrimage", "Salasar", "Rs. 9,800", "1 day", "Optional", "Optional", "350 km", "Balaji route", "Dry"],
  ["pilgrimage", "Khatu Shyam", "Rs. 5,800", "1 day", "Optional", "Optional", "180 km", "Temple day trip", "Warm"],
  ["pilgrimage", "Vaishno Devi", "Rs. 39,500", "5 days", "Hotel included", "Breakfast", "1,600 km", "Jammu pilgrimage route", "Variable"],
  ["custom", "Custom Tour", "On quote", "Flexible", "Your choice", "Your choice", "Dynamic", "Built around you", "Live forecast"]
].map(([type, title, price, duration, hotel, meals, distance, map, weather]) => ({ type, title, price, duration, hotel, meals, distance, map, weather }));

const services = [
  "Airport Transfer", "Wedding Cars", "Corporate Travel", "Pilgrimage Tours",
  "Holiday Packages", "Family Tours", "Luxury Tours", "Business Trips",
  "Taxi Rental", "Outstation Taxi", "Local Sightseeing", "Hotel Pickup",
  "Railway Pickup", "Group Tours", "Personal Tours", "All India Tours"
];

const gallery = [
  { title: "Amber Fort Arrival", location: "Jaipur, Rajasthan", image: "./assets/gallery/amber-fort-arrival.webp" },
  { title: "Udaipur Lake Route", location: "Udaipur, Rajasthan", image: "./assets/gallery/udaipur-lake-route.webp" },
  { title: "Temple Morning Pickup", location: "Kedarnath, Uttarakhand", image: "./assets/gallery/temple-morning-pickup.webp" },
  { title: "Wedding Convoy", location: "Jodhpur, Rajasthan", image: "./assets/gallery/wedding-convoy.webp", layout: "tall" },
  { title: "Desert Camp Transfer", location: "Jaisalmer, Rajasthan", image: "./assets/gallery/desert-camp-transfer.webp" },
  { title: "Corporate Fleet", location: "Business Travel", image: "./assets/gallery/corporate-fleet.webp" },
  { title: "Mountain Road", location: "Manali, Himachal Pradesh", image: "./assets/gallery/mountain-road.webp" },
  { title: "360 Vehicle View", location: "Premium fleet interiors", image: "./assets/gallery/vehicle-360-view.webp", layout: "wide" },
  { title: "Scenic Highway Drive", location: "Rajasthan to Himachal Route", image: "./assets/gallery/scenic-highway-drive.webp", layout: "wide" }
];

const reviews = [
  ["Sharma Family", "Jaipur to Udaipur", "Clean Innova, polite driver, transparent fare and very comfortable route planning for our parents."],
  ["Agarwal Wedding", "3-day wedding fleet", "The team handled airport pickups, guest movement and late night drops without confusion."],
  ["Mehta Group", "Khatu Shyam Darshan", "Driver was punctual at 4 AM, car had water bottles and the booking support kept us updated."],
  ["Rao Exports", "Corporate travel", "Reliable billing, professional drivers and good vehicle condition for our client visits."],
  ["Khan Family", "Jaisalmer desert tour", "The route stops, hotel suggestions and desert timing were planned with care."]
];

const blogs = [
  ["Rajasthan Road Trip Guide", "Best routes, rest stops and timing tips for Jaipur, Jodhpur, Udaipur and Jaisalmer."],
  ["Temple Travel Checklist", "Packing, darshan timing, senior citizen comfort and safe night travel guidance."],
  ["Wedding Transportation Plan", "How to plan guest airport pickup, convoy routes and vehicle allocation."],
  ["Family Travel Safety", "Driver verification, GPS sharing, child seats, hydration and emergency planning."]
];

const faqs = [
  ["Can I book a one-way outstation taxi?", "Yes. The fare calculator supports one-way and round-trip estimates. Final quotes depend on vehicle, route, tolls and date."],
  ["Are drivers verified?", "Every assigned driver is license checked, experienced on long routes and connected with the booking desk for trip support."],
  ["Do you provide wedding transportation?", "Yes. We can plan guest pickup, premium cars, SUVs, tempo travellers, route sheets and late-night drop schedules."],
  ["Can I customize a tour package?", "Yes. Share dates, passengers, hotels and must-visit places. The team will build a custom route and quote."],
  ["Which payment methods are supported?", "UPI, Google Pay, PhonePe, Paytm, cards, net banking, wallets, Razorpay and Stripe-ready checkout flows are represented."]
];

const scenes = [
  "linear-gradient(135deg, rgba(255,138,37,.45), rgba(8,17,31,.82))",
  "linear-gradient(135deg, rgba(31,92,128,.52), rgba(215,170,69,.42))",
  "linear-gradient(135deg, rgba(127,142,165,.42), rgba(8,17,31,.78))",
  "linear-gradient(135deg, rgba(244,107,53,.42), rgba(255,255,255,.08))"
];

const fleetGrid = document.querySelector("[data-fleet-grid]");
const packageGrid = document.querySelector("[data-package-grid]");
const packageTabs = document.querySelector("[data-package-tabs]");
const serviceGrid = document.querySelector("[data-service-grid]");
const galleryGrid = document.querySelector("[data-gallery-grid]");
const reviewRail = document.querySelector("[data-review-rail]");
const blogGrid = document.querySelector("[data-blog-grid]");
const faqList = document.querySelector("[data-faq-list]");

function renderFleet() {
  fleetGrid.innerHTML = fleet.map((vehicle, index) => `
    <article class="vehicle-card" data-tilt>
      <span class="live-badge">${vehicle.available ? "Live Available" : "Waitlist"}</span>
      <div class="vehicle-media">
        <img src="${vehicle.image}" alt="${vehicle.name} exterior and interior gallery" loading="lazy" width="900" height="610">
        <span>Photo Gallery</span>
      </div>
      <h3>${vehicle.name}</h3>
      <span class="vehicle-rating">Rating ${vehicle.rating}</span>
      <div class="spec-grid">
        <span>${vehicle.seats} seats</span>
        <span>${vehicle.mileage}</span>
        <span>${vehicle.luggage}</span>
        <span>AC</span>
        <span>Music</span>
        <span>Charging</span>
        <span>GPS</span>
        <span>Driver Included</span>
      </div>
      <div class="rate-table">
        <div><span>Price Per KM</span><strong>Rs. ${vehicle.rate}</strong></div>
        <div><span>Minimum Charges</span><strong>${vehicle.min}</strong></div>
        <div><span>Extra Charges</span><strong>${vehicle.extra}</strong></div>
        <div><span>Night Charges</span><strong>${vehicle.night}</strong></div>
        <div><span>Waiting Charges</span><strong>${vehicle.waiting}</strong></div>
      </div>
      <div class="availability" aria-label="Availability calendar">
        ${Array.from({ length: 14 }, (_, day) => `<span class="${(day + index) % 5 === 0 ? "busy" : ""}"></span>`).join("")}
      </div>
      <div class="card-actions">
        <button type="button" data-book-vehicle="${vehicle.name}">Book</button>
        <button type="button" data-compare="${vehicle.name}">Compare</button>
        <button type="button" aria-label="Add ${vehicle.name} to wishlist">+</button>
      </div>
    </article>
  `).join("");
}

function renderPackageTabs() {
  const tabs = [
    ["all", "All"],
    ["rajasthan", "Rajasthan"],
    ["pilgrimage", "Pilgrimage"],
    ["custom", "Custom"]
  ];
  packageTabs.innerHTML = tabs.map(([key, label]) => `<button type="button" class="${key === "all" ? "active" : ""}" data-package-filter="${key}">${label}</button>`).join("");
}

function renderPackages(filter = "all") {
  const visible = filter === "all" ? packages : packages.filter((item) => item.type === filter);
  packageGrid.innerHTML = visible.map((item, index) => `
    <article class="package-card" style="--scene:${scenes[index % scenes.length]}">
      <h3>${item.title}</h3>
      <p>${item.map}. Weather: ${item.weather}.</p>
      <div class="package-meta">
        <span>${item.price}</span>
        <span>${item.duration}</span>
        <span>${item.hotel}</span>
        <span>${item.meals}</span>
        <span>Driver</span>
        <span>${item.distance}</span>
      </div>
      <div class="package-list">
        <span>Included: vehicle, driver, route support</span>
        <span>Excluded: toll, parking, personal expenses</span>
      </div>
      <div class="card-actions">
        <button type="button">Book Now</button>
        <button type="button">View Map</button>
        <button type="button" aria-label="Save ${item.title}">+</button>
      </div>
    </article>
  `).join("");
}

function renderServices() {
  serviceGrid.innerHTML = services.map((service, index) => `
    <article class="service-card">
      <div class="service-icon">${String(index + 1).padStart(2, "0")}</div>
      <h3>${service}</h3>
      <span>24x7 desk</span>
    </article>
  `).join("");
}

function renderGallery() {
  galleryGrid.innerHTML = gallery.map((item) => `
    <div class="gallery-item ${item.layout || ""}">
      <img src="${item.image}" alt="${item.title}" loading="lazy" width="960" height="620">
      <div class="gallery-caption">
        <strong>${item.title}</strong>
        <span>${item.location}</span>
      </div>
    </div>
  `).join("");
}

function renderReviews() {
  reviewRail.innerHTML = reviews.map(([name, trip, text]) => `
    <article class="review-card">
      <div class="stars">5.0 / 5</div>
      <h3>${name}</h3>
      <p><strong>${trip}</strong></p>
      <p>${text}</p>
    </article>
  `).join("");
}

function renderBlogs() {
  blogGrid.innerHTML = blogs.map(([title, text]) => `
    <article class="blog-card">
      <h3>${title}</h3>
      <p>${text}</p>
      <a href="#contact">Plan this journey</a>
    </article>
  `).join("");
}

function renderFaqs() {
  faqList.innerHTML = faqs.map(([question, answer], index) => `
    <article class="faq-item ${index === 0 ? "open" : ""}">
      <button type="button" aria-expanded="${index === 0 ? "true" : "false"}">
        ${question}
        <span>${index === 0 ? "-" : "+"}</span>
      </button>
      <p>${answer}</p>
    </article>
  `).join("");
}

function money(value) {
  return `Rs. ${Math.round(value).toLocaleString("en-IN")}`;
}

function estimateDistance(pickup, destination, stops) {
  const text = `${pickup}${destination}`.toLowerCase();
  const base = text.includes("udaipur") ? 410 : text.includes("jaisalmer") ? 620 : text.includes("jodhpur") ? 340 : text.includes("ajmer") ? 135 : 280;
  return base + Number(stops || 0) * 28;
}

function updateFare() {
  const form = document.querySelector("[data-fare-form]");
  if (!form) return;
  const data = new FormData(form);
  const distance = estimateDistance(data.get("pickup"), data.get("destination"), data.get("stops"));
  const rate = Number(data.get("vehicle"));
  const tripFactor = Number(data.get("trip"));
  const days = Math.max(Number(data.get("days")), 1);
  const billableDistance = distance * tripFactor;
  const base = billableDistance * rate;
  const driver = days * 600;
  const toll = data.get("toll") ? 950 : 0;
  const parking = data.get("parking") ? 350 : 0;
  const night = data.get("night") ? days * 500 : 0;
  const subtotal = base + driver + toll + parking + night;
  const tax = subtotal * 0.05;
  const total = subtotal + tax;
  const hours = Math.max(2, Math.round(distance / 58));
  document.querySelector("[data-distance]").textContent = `${Math.round(billableDistance)} km`;
  document.querySelector("[data-time]").textContent = `${hours}h ${Math.round((distance % 58) * 1.02)}m`;
  document.querySelector("[data-fuel]").textContent = `${Math.round(distance / 12)} L`;
  document.querySelector("[data-driver]").textContent = money(driver);
  document.querySelector("[data-tax]").textContent = money(tax);
  animateNumber(document.querySelector("[data-total]"), total);
}

function animateNumber(element, value) {
  const previous = Number(element.dataset.value || 0);
  const duration = 420;
  const start = performance.now();
  element.dataset.value = value;
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const current = previous + (value - previous) * progress;
    element.textContent = money(current);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

let wizardStep = 0;
const BOOKINGS_STORAGE_KEY = "mahadevConfirmedBookings";

function getBookingData() {
  const form = document.querySelector("[data-booking-form]");
  return form ? new FormData(form) : new FormData();
}

function getBookingId() {
  return `MTT-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;
}

function getBookingRows() {
  const data = getBookingData();
  const pickup = data.get("bookPickup") || "Pickup";
  const destination = data.get("bookDestination") || "Destination";
  return [
    ["Customer", data.get("name") || "Guest"],
    ["Mobile", data.get("phone") || "Pending"],
    ["City / Area", data.get("city") || "Pending"],
    ["Service", data.get("serviceType") || "Select service"],
    ["Route", `${pickup} to ${destination}`],
    ["Stops", data.get("stopsDetail") || "None"],
    ["Trip Type", data.get("bookTripType") || "One Way"],
    ["Pickup", `${data.get("date") || "Select date"} ${data.get("time") || ""}`.trim()],
    ["Return", data.get("returnDate") || "Not required"],
    ["Days", data.get("bookDays") || "1"],
    ["Passengers", data.get("passengers") || "4"],
    ["Luggage", `${data.get("luggage") || "0"} bags`],
    ["Vehicle", data.get("bookVehicle") || "Innova Crysta"],
    ["Comfort", data.get("comfortNeed") || "Standard clean car"],
    ["Budget", data.get("budget") || "Best price required"],
    ["Payment", data.get("payment") || "Pay after confirmation"],
    ["Contact", data.get("contactPreference") || "WhatsApp"],
    ["Coupon", data.get("coupon") || "None"],
    ["Requests", data.get("requests") || "None"],
    ["Booking ID", document.querySelector("[data-booking-summary]")?.dataset.bookingId || getBookingId()]
  ];
}

function buildBookingMessage() {
  return [
    "New booking enquiry - Mahadev Tour & Travels",
    ...getBookingRows().map(([label, value]) => `${label}: ${value}`)
  ].join("\n");
}

function updateLeadActions() {
  const message = encodeURIComponent(buildBookingMessage());
  const primary = document.querySelector("[data-whatsapp-lead]");
  const status = document.querySelector("[data-lead-status]");
  if (primary) primary.href = `https://wa.me/919664361414?text=${message}`;
  if (status) {
    const form = document.querySelector("[data-booking-form]");
    const requiredReady = form ? [...form.querySelectorAll("[required]")].every((field) => field.type === "checkbox" ? field.checked : field.value.trim()) : false;
    status.textContent = requiredReady
      ? "Ready to send. Use WhatsApp, copy details, or print the summary."
      : "Complete the required fields to prepare a WhatsApp enquiry.";
    status.classList.toggle("ready", requiredReady);
  }
}

function updateBookingSummary() {
  const output = document.querySelector("[data-booking-summary]");
  if (!output) return;
  if (!output.dataset.bookingId) output.dataset.bookingId = getBookingId();
  const rows = getBookingRows();
  output.innerHTML = rows.map(([label, value]) => `<div class="summary-row"><span>${label}</span><strong>${value}</strong></div>`).join("");
  updateLeadActions();
}

function validateCurrentStep() {
  const current = document.querySelector(`.wizard-step[data-step="${wizardStep}"]`);
  if (!current) return true;
  const fields = [...current.querySelectorAll("input, select, textarea")];
  const invalid = fields.find((field) => !field.checkValidity());
  if (!invalid) return true;
  invalid.reportValidity();
  return false;
}

function updateWizard(direction) {
  const steps = [...document.querySelectorAll(".wizard-step")];
  const indicators = [...document.querySelectorAll(".wizard-progress span")];
  wizardStep = Math.max(0, Math.min(steps.length - 1, wizardStep + direction));
  steps.forEach((step, index) => step.classList.toggle("active", index === wizardStep));
  indicators.forEach((item, index) => {
    item.classList.toggle("active", index === wizardStep);
    item.classList.toggle("done", index < wizardStep);
  });
  const next = document.querySelector("[data-next-step]");
  const prev = document.querySelector("[data-prev-step]");
  if (prev) prev.style.visibility = wizardStep === 0 ? "hidden" : "visible";
  if (next) next.textContent = wizardStep === steps.length - 1 ? "Confirm Booking" : "Next";
  updateBookingSummary();
}

function handleNextWizard() {
  const steps = [...document.querySelectorAll(".wizard-step")];
  if (!validateCurrentStep()) return;
  if (wizardStep < steps.length - 1) {
    updateWizard(1);
    return;
  }
  const status = document.querySelector("[data-lead-status]");
  updateBookingSummary();
  saveConfirmedBooking();
  if (status) {
    status.textContent = "Booking confirmed and saved below. Send it on WhatsApp for the fastest response.";
    status.classList.add("ready");
  }
}

function getStoredBookings() {
  try {
    return JSON.parse(localStorage.getItem(BOOKINGS_STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function setStoredBookings(bookings) {
  try {
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    // Storage can be blocked in private browsing; the booking summary still remains visible.
  }
}

function saveConfirmedBooking() {
  const rows = getBookingRows();
  const bookingId = rows.find(([label]) => label === "Booking ID")?.[1] || getBookingId();
  const booking = {
    id: bookingId,
    createdAt: new Date().toISOString(),
    rows
  };
  const existing = getStoredBookings().filter((item) => item.id !== bookingId);
  setStoredBookings([booking, ...existing].slice(0, 30));
  renderConfirmedBookings();
}

function renderConfirmedBookings() {
  const list = document.querySelector("[data-confirmed-bookings]");
  const count = document.querySelector("[data-booking-count]");
  if (!list) return;
  const bookings = getStoredBookings();
  if (count) count.textContent = `${bookings.length} booking${bookings.length === 1 ? "" : "s"}`;
  if (!bookings.length) {
    list.innerHTML = `
      <article class="booking-empty">
        <h3>No confirmed bookings yet</h3>
        <p>Complete the booking form and click Confirm Booking. Saved bookings will appear here for follow-up.</p>
      </article>
    `;
    return;
  }
  list.innerHTML = bookings.map((booking) => {
    const pick = (label) => booking.rows.find(([key]) => key === label)?.[1] || "";
    const created = new Date(booking.createdAt).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short"
    });
    const message = encodeURIComponent([
      "Confirmed booking - Mahadev Tour & Travels",
      ...booking.rows.map(([label, value]) => `${label}: ${value}`)
    ].join("\n"));
    return `
      <article class="saved-booking-card">
        <div>
          <span>${booking.id}</span>
          <h3>${pick("Customer")} | ${pick("Vehicle")}</h3>
          <p>${pick("Service")} | ${pick("Route")}</p>
        </div>
        <div class="saved-booking-meta">
          <span>${created}</span>
          <span>${pick("Pickup")}</span>
          <span>${pick("Mobile")}</span>
        </div>
        <div class="saved-booking-actions">
          <a href="tel:+919664361414">Call</a>
          <a href="https://wa.me/919664361414?text=${message}" target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </article>
    `;
  }).join("");
}

function prefillBooking(service, vehicle) {
  const serviceSelect = document.querySelector("[name='serviceType']");
  const vehicleSelect = document.querySelector("[name='bookVehicle']");
  if (serviceSelect && service) {
    [...serviceSelect.options].forEach((option) => {
      option.selected = option.textContent === service;
    });
  }
  if (vehicleSelect && vehicle) {
    [...vehicleSelect.options].forEach((option) => {
      option.selected = option.textContent === vehicle;
    });
  }
  updateBookingSummary();
  document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" });
}

function initTilt() {
  document.querySelectorAll("[data-tilt]").forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

function initParticles() {
  const canvas = document.getElementById("particle-field");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const particles = Array.from({ length: 70 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 1.9 + 0.5,
    vx: (Math.random() - 0.5) * 0.0007,
    vy: (Math.random() - 0.5) * 0.0007,
    a: Math.random() * 0.6 + 0.18
  }));
  let mouseX = 0.5;
  let mouseY = 0.5;
  function resize() {
    canvas.width = window.innerWidth * window.devicePixelRatio;
    canvas.height = window.innerHeight * window.devicePixelRatio;
  }
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.x += p.vx + (mouseX - 0.5) * 0.00012;
      p.y += p.vy + (mouseY - 0.5) * 0.00012;
      if (p.x < 0) p.x = 1;
      if (p.x > 1) p.x = 0;
      if (p.y < 0) p.y = 1;
      if (p.y > 1) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x * canvas.width, p.y * canvas.height, p.r * window.devicePixelRatio, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(215,170,69,${p.a})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", (event) => {
    mouseX = event.clientX / window.innerWidth;
    mouseY = event.clientY / window.innerHeight;
  });
  resize();
  draw();
}

function initObservers() {
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.12 });
  document.querySelectorAll("[data-section]").forEach((section) => reveal.observe(section));

  const counters = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting || entry.target.dataset.done) return;
      entry.target.dataset.done = "true";
      const target = Number(entry.target.dataset.count);
      const strong = entry.target.querySelector("strong");
      if (!target || !strong) return;
      const start = performance.now();
      function run(now) {
        const progress = Math.min((now - start) / 1200, 1);
        const value = Math.floor(target * progress);
        strong.textContent = target >= 1000 ? `${value.toLocaleString("en-IN")}+` : `${value}+`;
        if (progress < 1) requestAnimationFrame(run);
      }
      requestAnimationFrame(run);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll(".metric[data-count]").forEach((metric) => counters.observe(metric));
}

function initNavigation() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-nav]");
  
  toggle?.addEventListener("click", (event) => {
    event.stopPropagation();
    const open = nav.classList.toggle("open");
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav?.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      nav.classList.remove("open");
      document.body.classList.remove("menu-open");
      toggle?.setAttribute("aria-expanded", "false");
    }
  });

  // Close navigation menu when tapping outside of it (the backdrop overlay)
  document.addEventListener("click", (event) => {
    if (nav && nav.classList.contains("open")) {
      const clickedOutsideNav = !nav.contains(event.target);
      const clickedOutsideToggle = toggle && !toggle.contains(event.target);
      if (clickedOutsideNav && clickedOutsideToggle) {
        nav.classList.remove("open");
        document.body.classList.remove("menu-open");
        toggle?.setAttribute("aria-expanded", "false");
      }
    }
  });


  const sections = [...document.querySelectorAll("main section[id]")];
  const links = [...document.querySelectorAll(".nav-links a")];
  window.addEventListener("scroll", () => {
    let current = null;
    for (let index = sections.length - 1; index >= 0; index -= 1) {
      if (sections[index].getBoundingClientRect().top < 130) {
        current = sections[index];
        break;
      }
    }
    if (!current) return;
    links.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${current.id}`));
  }, { passive: true });
}

function initThemeAndLanguage() {
  const themeToggle = document.querySelector("[data-theme-toggle]");
  themeToggle?.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
  });

  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-lang]").forEach((item) => item.classList.toggle("active", item === button));
      const lang = button.dataset.lang;
      document.documentElement.lang = lang === "hi" ? "hi" : "en";
      document.querySelectorAll("[data-copy-en]").forEach((node) => {
        node.textContent = node.dataset[`copy${lang === "hi" ? "Hi" : "En"}`];
      });
    });
  });
}

function initEvents() {
  document.querySelector("[data-fare-form]")?.addEventListener("input", updateFare);
  document.querySelector("[data-booking-form]")?.addEventListener("input", updateBookingSummary);
  document.querySelector("[data-next-step]")?.addEventListener("click", handleNextWizard);
  document.querySelector("[data-prev-step]")?.addEventListener("click", () => updateWizard(-1));
  document.querySelector("[data-copy-booking]")?.addEventListener("click", async () => {
    const status = document.querySelector("[data-lead-status]");
    const text = buildBookingMessage();
    try {
      await navigator.clipboard.writeText(text);
      if (status) {
        status.textContent = "Booking details copied. Paste them into WhatsApp or your records.";
        status.classList.add("ready");
      }
    } catch {
      if (status) status.textContent = "Copy blocked by browser. Use WhatsApp or select the summary manually.";
    }
  });
  document.querySelector("[data-print-booking]")?.addEventListener("click", () => {
    updateBookingSummary();
    window.print();
  });
  document.querySelector("[data-clear-bookings]")?.addEventListener("click", () => {
    setStoredBookings([]);
    renderConfirmedBookings();
  });
  document.querySelector("[data-sound-toggle]")?.addEventListener("click", (event) => {
    const pressed = event.currentTarget.getAttribute("aria-pressed") === "true";
    event.currentTarget.setAttribute("aria-pressed", String(!pressed));
    event.currentTarget.innerHTML = `<span></span> Ambient music ${pressed ? "off" : "on"}`;
  });
  document.querySelector("[data-track-button]")?.addEventListener("click", () => {
    const progress = document.querySelector("[data-progress-bar]");
    const eta = document.querySelector("[data-eta]");
    const remaining = document.querySelector("[data-remaining]");
    const next = 46 + Math.round(Math.random() * 42);
    if (progress) progress.style.width = `${next}%`;
    if (eta) eta.textContent = `${Math.max(8, 52 - next)} min`;
    if (remaining) remaining.textContent = `${Math.max(4, 42 - Math.round(next / 2))} km`;
  });
  packageTabs?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-package-filter]");
    if (!button) return;
    packageTabs.querySelectorAll("button").forEach((item) => item.classList.toggle("active", item === button));
    renderPackages(button.dataset.packageFilter);
  });
  faqList?.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const item = button.closest(".faq-item");
    const open = item.classList.toggle("open");
    button.setAttribute("aria-expanded", String(open));
    button.querySelector("span").textContent = open ? "-" : "+";
  });
  document.addEventListener("click", (event) => {
    const book = event.target.closest("[data-book-vehicle]");
    const service = event.target.closest("[data-book-service]");
    if (book || service) {
      prefillBooking(service?.dataset.bookService, book?.dataset.bookVehicle || service?.dataset.bookVehicle);
    }
  });
}

function setDefaultDate() {
  const dateInput = document.querySelector("[name='date']");
  if (!dateInput) return;
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  dateInput.value = tomorrow.toISOString().slice(0, 10);
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator) || location.protocol === "file:") return;
  navigator.serviceWorker.register("./service-worker.js").catch(() => {});
}

renderFleet();
renderPackageTabs();
renderPackages();
renderServices();
renderGallery();
renderReviews();
renderBlogs();
renderFaqs();
setDefaultDate();
updateFare();
updateWizard(0);
updateBookingSummary();
renderConfirmedBookings();
initTilt();
initParticles();
initObservers();
initNavigation();
initThemeAndLanguage();
initEvents();
registerServiceWorker();
