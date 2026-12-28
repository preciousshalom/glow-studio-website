/* =========================================
   GLOW STUDIO - STAFF REMINDER PAGE (DEMO)
   Bookings are stored in this browser only.
========================================= */

const STORAGE_KEY = "glowStudioDemoBookings";

const bookingForm = document.getElementById("booking-form");
const bookingMessage = document.getElementById("booking-message");
const bookingList = document.getElementById("booking-list");
const filterAll = document.getElementById("filter-all");
const filterTomorrow = document.getElementById("filter-tomorrow");
const dateInput = document.getElementById("client-date");

let currentFilter = "all";

/* 1. DATES
   Dates are kept as text like 2026-12-30. We build them from the
   local date so they never shift a day because of time zones. */

function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return year + "-" + month + "-" + day;
}

function todayKey() {
  return toDateKey(new Date());
}

function tomorrowKey() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  return toDateKey(tomorrow);
}

function formatWhen(dateKey, timeValue) {
  const dateParts = dateKey.split("-").map(Number);
  const timeParts = timeValue.split(":").map(Number);

  const when = new Date(
    dateParts[0],
    dateParts[1] - 1,
    dateParts[2],
    timeParts[0],
    timeParts[1],
  );

  const dayText = when.toLocaleDateString("en-KE", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

  const timeText = when.toLocaleTimeString("en-KE", {
    hour: "numeric",
    minute: "2-digit",
  });

  return dayText + " at " + timeText;
}

/* 2. SAVING AND LOADING
   localStorage keeps text in this browser. We wrap it in try/catch
   because browsers can block it, and the page must not crash. */

function loadBookings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const bookings = saved ? JSON.parse(saved) : [];

    return Array.isArray(bookings) ? bookings : [];
  } catch (error) {
    return [];
  }
}

function saveBookings(bookings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    return true;
  } catch (error) {
    return false;
  }
}

/* 3. PHONE NUMBERS
   Turns 0712 345 678 or +254 712 345 678 into 254712345678,
   the format WhatsApp links need. Returns null if it is not a
   valid Kenyan mobile number. */

function normalisePhone(input) {
  let digits = input.replace(/\D/g, "");

  if (digits.startsWith("0")) {
    digits = "254" + digits.slice(1);
  } else if (
    digits.length === 9 &&
    (digits.startsWith("7") || digits.startsWith("1"))
  ) {
    digits = "254" + digits;
  }

  return /^254[17]\d{8}$/.test(digits) ? digits : null;
}

/* 4. SHOWING THE LIST
   We build each row with createElement and textContent, never
   innerHTML, so a client name can never inject code into the page. */

function makeElement(tag, className, text) {
  const element = document.createElement(tag);

  element.className = className;
  element.textContent = text;

  return element;
}

function createBookingItem(booking) {
  const item = document.createElement("li");
  item.className = "staff-item";

  const main = document.createElement("div");
  main.className = "staff-item-main";

  main.appendChild(makeElement("span", "staff-item-name", booking.name));
  main.appendChild(makeElement("span", "staff-item-meta", booking.service));
  main.appendChild(
    makeElement(
      "span",
      "staff-item-meta",
      formatWhen(booking.date, booking.time),
    ),
  );
  main.appendChild(makeElement("span", "staff-item-meta", "+" + booking.phone));

  const actions = document.createElement("div");
  actions.className = "staff-item-actions";

  const removeButton = makeElement("button", "staff-small-button", "Remove");
  removeButton.type = "button";
  removeButton.setAttribute("aria-label", "Remove booking for " + booking.name);

  removeButton.addEventListener("click", function () {
    const remaining = loadBookings().filter(function (saved) {
      return saved.id !== booking.id;
    });

    saveBookings(remaining);
    renderBookings();
  });

  actions.appendChild(removeButton);
  item.appendChild(main);
  item.appendChild(actions);

  return item;
}

function renderBookings() {
  const today = todayKey();
  const tomorrow = tomorrowKey();

  const bookings = loadBookings()
    .filter(function (booking) {
      return booking.date >= today;
    })
    .filter(function (booking) {
      return currentFilter === "all" || booking.date === tomorrow;
    })
    .sort(function (a, b) {
      return (a.date + a.time).localeCompare(b.date + b.time);
    });

  bookingList.replaceChildren();

  if (bookings.length === 0) {
    const emptyText =
      currentFilter === "tomorrow"
        ? "No bookings for tomorrow."
        : "No bookings yet. Add one to begin.";

    bookingList.appendChild(makeElement("li", "staff-empty", emptyText));
    return;
  }

  bookings.forEach(function (booking) {
    bookingList.appendChild(createBookingItem(booking));
  });
}

/* 5. FILTER BUTTONS */

function setFilter(filterName) {
  currentFilter = filterName;

  filterAll.setAttribute("aria-pressed", String(filterName === "all"));
  filterTomorrow.setAttribute(
    "aria-pressed",
    String(filterName === "tomorrow"),
  );

  renderBookings();
}

/* 6. THE FORM */

function handleSubmit(event) {
  event.preventDefault();

  const data = new FormData(bookingForm);

  const name = String(data.get("name") || "").trim();
  const phone = normalisePhone(String(data.get("phone") || ""));
  const service = String(data.get("service") || "");
  const date = String(data.get("date") || "");
  const time = String(data.get("time") || "");

  if (!name) {
    bookingMessage.textContent = "Please enter the client's name.";
    return;
  }

  if (!phone) {
    bookingMessage.textContent =
      "Please enter a valid Kenyan mobile number, for example 0712 345 678.";
    return;
  }

  if (!date || date < todayKey()) {
    bookingMessage.textContent = "Please choose today or a future date.";
    return;
  }

  if (!data.get("consent")) {
    bookingMessage.textContent =
      "Please confirm the client agreed to receive reminders.";
    return;
  }

  const bookings = loadBookings();

  bookings.push({
    id: String(Date.now()),
    name: name,
    phone: phone,
    service: service,
    date: date,
    time: time,
    consent: true,
  });

  if (!saveBookings(bookings)) {
    bookingMessage.textContent =
      "This browser blocked saving. Check that it allows site data.";
    return;
  }

  bookingForm.reset();
  bookingMessage.textContent = "Booking saved for " + name + ".";
  renderBookings();
}

/* 7. START UP */

if (bookingForm && bookingList && filterAll && filterTomorrow && dateInput) {
  dateInput.min = todayKey();

  bookingForm.addEventListener("submit", handleSubmit);
  filterAll.addEventListener("click", function () {
    setFilter("all");
  });
  filterTomorrow.addEventListener("click", function () {
    setFilter("tomorrow");
  });

  setFilter("all");
}
