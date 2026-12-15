const STORAGE_KEY = "skillswap_state_v2";
const STARTING_CREDITS = 10;
const MAX_ACTIVE_BOOKINGS = 3;
const TWO_HOURS_MS = 2 * 60 * 60 * 1000;
const ALL_CATEGORIES = ["Programming", "Design", "Music", "Languages", "Academics"];

const hrsFromNow = (h) => new Date(Date.now() + h * 3600000).toISOString();

function createInitialState() {
  const members = [
    { id: "m1", name: "Aarav Sharma", learningGoals: ["Music", "Languages"] },
    { id: "m2", name: "Priya Nair", learningGoals: ["Design", "Programming"] },
    { id: "m3", name: "Rohan Verma", learningGoals: ["Programming", "Academics"] },
    { id: "m4", name: "Sneha Kulkarni", learningGoals: ["Programming", "Design"] },
  ];

  const offers = [
    {
      id: "o1",
      mentorId: "m2",
      title: "Python & Problem Solving",
      category: "Programming",
      level: "Beginner",
      duration: 60,
      creditCost: 3,
      ratings: [5, 4],
      slots: [
        { id: "s1", startTime: hrsFromNow(1), isBooked: false },
        { id: "s2", startTime: hrsFromNow(5), isBooked: false },
        { id: "s3", startTime: hrsFromNow(26), isBooked: false },
      ],
    },
    {
      id: "o2",
      mentorId: "m3",
      title: "Figma UI Prototyping",
      category: "Design",
      level: "Intermediate",
      duration: 60,
      creditCost: 4,
      ratings: [5],
      slots: [
        { id: "s4", startTime: hrsFromNow(5), isBooked: false },
        { id: "s5", startTime: hrsFromNow(30), isBooked: false },
      ],
    },
    {
      id: "o3",
      mentorId: "m4",
      title: "Acoustic Guitar Chords",
      category: "Music",
      level: "Beginner",
      duration: 30,
      creditCost: 2,
      ratings: [4, 5, 5],
      slots: [
        { id: "s6", startTime: hrsFromNow(10), isBooked: false },
        { id: "s7", startTime: hrsFromNow(48), isBooked: false },
      ],
    },
    {
      id: "o4",
      mentorId: "m1",
      title: "React State & Hooks",
      category: "Programming",
      level: "Intermediate",
      duration: 60,
      creditCost: 5,
      ratings: [5, 5],
      slots: [
        { id: "s8", startTime: hrsFromNow(14), isBooked: false },
        { id: "s9", startTime: hrsFromNow(50), isBooked: false },
      ],
    },
    {
      id: "o5",
      mentorId: "m2",
      title: "Conversational Spanish",
      category: "Languages",
      level: "Beginner",
      duration: 30,
      creditCost: 1,
      ratings: [4],
      slots: [
        { id: "s10", startTime: hrsFromNow(20), isBooked: false },
        { id: "s11", startTime: hrsFromNow(60), isBooked: false },
      ],
    },
    {
      id: "o6",
      mentorId: "m3",
      title: "SQL Joins & Indexing",
      category: "Programming",
      level: "Advanced",
      duration: 60,
      creditCost: 4,
      ratings: [4, 4],
      slots: [
        { id: "s12", startTime: hrsFromNow(28), isBooked: false },
        { id: "s13", startTime: hrsFromNow(72), isBooked: false },
      ],
    },
    {
      id: "o7",
      mentorId: "m4",
      title: "Calculus Exam Prep",
      category: "Academics",
      level: "Intermediate",
      duration: 60,
      creditCost: 3,
      ratings: [5],
      slots: [
        { id: "s14", startTime: hrsFromNow(36), isBooked: false },
        { id: "s15", startTime: hrsFromNow(80), isBooked: false },
      ],
    },
    {
      id: "o8",
      mentorId: "m1",
      title: "CSS Grid & Flexbox",
      category: "Design",
      level: "Beginner",
      duration: 30,
      creditCost: 2,
      ratings: [4, 5],
      slots: [
        { id: "s16", startTime: hrsFromNow(40), isBooked: false },
      ],
    },
    {
      id: "o9",
      mentorId: "m2",
      title: "Linear Algebra Basics",
      category: "Academics",
      level: "Beginner",
      duration: 60,
      creditCost: 3,
      ratings: [],
      slots: [
        { id: "s17", startTime: hrsFromNow(44), isBooked: false },
        { id: "s18", startTime: hrsFromNow(90), isBooked: false },
      ],
    },
    {
      id: "o10",
      mentorId: "m3",
      title: "Piano Scales & Rhythm",
      category: "Music",
      level: "Intermediate",
      duration: 30,
      creditCost: 2,
      ratings: [3, 4],
      slots: [
        { id: "s19", startTime: hrsFromNow(52), isBooked: false },
      ],
    },
    {
      id: "o11",
      mentorId: "m4",
      title: "French Pronunciation",
      category: "Languages",
      level: "Beginner",
      duration: 30,
      creditCost: 2,
      ratings: [5],
      slots: [
        { id: "s20", startTime: hrsFromNow(65), isBooked: false },
      ],
    },
    {
      id: "o12",
      mentorId: "m2",
      title: "System Design Intro",
      category: "Programming",
      level: "Advanced",
      duration: 60,
      creditCost: 5,
      ratings: [5, 4, 5],
      slots: [
        { id: "s21", startTime: hrsFromNow(-1), isBooked: true },
      ],
    },
  ];

  const bookings = [
    {
      id: "BK-1000",
      offerId: "o12",
      slotId: "s21",
      skillTitle: "System Design Intro",
      mentorId: "m2",
      learnerId: "m3",
      startTime: offers[11].slots[0].startTime,
      duration: 60,
      credits: 5,
      status: "Booked",
      rating: null,
      focusNote: "Caching vs load balancing trade-offs",
      mentorTakeaway: "",
      refundedCredits: null,
      createdAt: hrsFromNow(-4),
    },
  ];

  const ledger = [
    {
      id: "TX-1000",
      memberId: "m3",
      type: "booking",
      amount: -5,
      bookingId: "BK-1000",
      description: "Booked: System Design Intro",
      date: hrsFromNow(-4),
    },
  ];

  return {
    members,
    offers,
    bookings,
    ledger,
    currentMemberId: "m1",
    nextBookingSeq: 1001,
    nextOfferSeq: 13,
    nextSlotSeq: 22,
  };
}

let state = loadState();
let draftSlots = [];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn("Failed to parse saved state, resetting.", e);
  }
  const fresh = createInitialState();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  return fresh;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// === CORE BUSINESS RULES ===

function getMember(memberId) {
  return state.members.find((m) => m.id === memberId);
}

function getMemberBalance(memberId) {
  const sum = state.ledger
    .filter((entry) => entry.memberId === memberId)
    .reduce((acc, entry) => acc + entry.amount, 0);
  return STARTING_CREDITS + sum;
}

function getOfferAvgRating(offer) {
  if (!offer.ratings || offer.ratings.length === 0) return 0;
  const total = offer.ratings.reduce((a, b) => a + b, 0);
  return Number((total / offer.ratings.length).toFixed(1));
}

function isSlotOpen(slot) {
  return !slot.isBooked && new Date(slot.startTime).getTime() > Date.now();
}

function getOpenSlotsCount(offer) {
  return offer.slots.filter(isSlotOpen).length;
}

// 2-Way Mutual Match Calculator
function getMutualSwapInfo(offer) {
  const current = getMember(state.currentMemberId);
  const mentor = getMember(offer.mentorId);
  if (!current || !mentor || mentor.id === current.id) return null;

  const currentWantsOfferCategory = (current.learningGoals || []).includes(offer.category);
  if (!currentWantsOfferCategory) return null;

  const myTeachingCategories = [
    ...new Set(state.offers.filter((o) => o.mentorId === current.id).map((o) => o.category)),
  ];
  const overlappingNeed = myTeachingCategories.find((cat) =>
    (mentor.learningGoals || []).includes(cat)
  );
  if (!overlappingNeed) return null;

  return {
    youWant: offer.category,
    mentorWants: overlappingNeed,
    mentorName: mentor.name,
  };
}

function bookSession(offerId, slotId, focusNote = "") {
  const learnerId = state.currentMemberId;
  const offer = state.offers.find((o) => o.id === offerId);
  if (!offer) return { ok: false, error: "Offer not found." };

  const slot = offer.slots.find((s) => s.id === slotId);
  if (!slot) return { ok: false, error: "Time slot not found." };

  if (offer.mentorId === learnerId) {
    return { ok: false, error: "Blocked: You cannot book your own offer." };
  }

  if (slot.isBooked || new Date(slot.startTime).getTime() <= Date.now()) {
    return { ok: false, error: "Blocked: This slot is unavailable or in the past." };
  }

  const balance = getMemberBalance(learnerId);
  if (balance < offer.creditCost) {
    return {
      ok: false,
      error: `Blocked: Not enough credits (need ${offer.creditCost}, have ${balance}).`,
    };
  }

  const activeBookings = state.bookings.filter(
    (b) => b.learnerId === learnerId && b.status === "Booked"
  );
  if (activeBookings.length >= MAX_ACTIVE_BOOKINGS) {
    return { ok: false, error: "Blocked: Booking limit reached (max 3 active bookings)." };
  }

  const newStart = new Date(slot.startTime).getTime();
  const newEnd = newStart + offer.duration * 60000;
  const overlaps = activeBookings.some((b) => {
    const bStart = new Date(b.startTime).getTime();
    const bEnd = bStart + b.duration * 60000;
    return newStart < bEnd && bStart < newEnd;
  });
  if (overlaps) {
    return {
      ok: false,
      error: "Blocked: You already have another active session overlapping this time.",
    };
  }

  slot.isBooked = true;
  const bookingId = `BK-${state.nextBookingSeq++}`;
  const nowIso = new Date().toISOString();

  state.bookings.push({
    id: bookingId,
    offerId: offer.id,
    slotId: slot.id,
    skillTitle: offer.title,
    mentorId: offer.mentorId,
    learnerId,
    startTime: slot.startTime,
    duration: offer.duration,
    credits: offer.creditCost,
    status: "Booked",
    rating: null,
    focusNote: focusNote.trim(),
    mentorTakeaway: "",
    refundedCredits: null,
    createdAt: nowIso,
  });

  state.ledger.push({
    id: `TX-${Date.now()}`,
    memberId: learnerId,
    type: "booking",
    amount: -offer.creditCost,
    bookingId,
    description: `Booked: ${offer.title}`,
    date: nowIso,
  });

  saveState();
  return { ok: true, bookingId };
}

function cancelSession(bookingId) {
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!booking) return { ok: false, error: "Booking not found." };
  if (booking.learnerId !== state.currentMemberId) {
    return { ok: false, error: "Only the learner can cancel this booking." };
  }
  if (booking.status !== "Booked") {
    return { ok: false, error: `Cannot cancel a ${booking.status} session.` };
  }

  const msUntilStart = new Date(booking.startTime).getTime() - Date.now();
  const refund =
    msUntilStart >= TWO_HOURS_MS
      ? booking.credits
      : Math.floor(booking.credits * 0.5);

  booking.status = "Cancelled";
  booking.refundedCredits = refund;

  const offer = state.offers.find((o) => o.id === booking.offerId);
  if (offer) {
    const slot = offer.slots.find((s) => s.id === booking.slotId);
    if (slot) slot.isBooked = false;
  }

  state.ledger.push({
    id: `TX-${Date.now()}`,
    memberId: booking.learnerId,
    type: "refund",
    amount: refund,
    bookingId: booking.id,
    description: `Refund (${msUntilStart >= TWO_HOURS_MS ? "100%" : "50%"}): ${booking.skillTitle}`,
    date: new Date().toISOString(),
  });

  saveState();
  return { ok: true, refund };
}

function completeSession(bookingId, takeaway = "") {
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!booking) return { ok: false, error: "Booking not found." };
  if (booking.mentorId !== state.currentMemberId) {
    return { ok: false, error: "Only the mentor can complete this session." };
  }
  if (booking.status !== "Booked") {
    return { ok: false, error: `Cannot complete a ${booking.status} session.` };
  }
  if (Date.now() < new Date(booking.startTime).getTime()) {
    return {
      ok: false,
      error: "Blocked: You can mark a session Completed only after its start time.",
    };
  }

  booking.status = "Completed";
  booking.mentorTakeaway = takeaway.trim();

  state.ledger.push({
    id: `TX-${Date.now()}`,
    memberId: booking.mentorId,
    type: "earning",
    amount: booking.credits,
    bookingId: booking.id,
    description: `Earned: ${booking.skillTitle}`,
    date: new Date().toISOString(),
  });

  saveState();
  return { ok: true, earned: booking.credits };
}

function rateSession(bookingId, ratingVal) {
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!booking) return { ok: false, error: "Booking not found." };
  if (booking.status !== "Completed") {
    return { ok: false, error: "You can only rate Completed sessions." };
  }
  if (booking.rating !== null) {
    return { ok: false, error: "Blocked: You have already rated this session." };
  }

  const num = Number(ratingVal);
  if (!Number.isInteger(num) || num < 1 || num > 5) {
    return { ok: false, error: "Rating must be an integer between 1 and 5." };
  }

  booking.rating = num;
  const offer = state.offers.find((o) => o.id === booking.offerId);
  if (offer) offer.ratings.push(num);

  saveState();
  return { ok: true };
}

// === UI RENDERING & HELPERS ===

function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => el.remove(), 4000);
}

function formatDateTime(iso) {
  return new Date(iso).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getCountdownInfo(startTimeIso, credits) {
  const diffMs = new Date(startTimeIso).getTime() - Date.now();
  if (diffMs <= 0) {
    const lateRefund = Math.floor(credits * 0.5);
    return {
      isSafe: false,
      text: `Started (${Math.abs(Math.round(diffMs / 60000))}m ago) • Late cancel: ${lateRefund}/${credits} cr`,
    };
  }
  const totalMins = Math.floor(diffMs / 60000);
  const hrs = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  const timeLabel = hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;

  if (diffMs >= TWO_HOURS_MS) {
    return {
      isSafe: true,
      text: `Starts in ${timeLabel} • Safe zone: 100% refund (${credits}/${credits} cr)`,
    };
  }
  const lateRefund = Math.floor(credits * 0.5);
  return {
    isSafe: false,
    text: `Starts in ${timeLabel} • <2h rule: 50% refund (${lateRefund}/${credits} cr)`,
  };
}

function renderHeader() {
  const select = document.getElementById("memberSelect");
  select.innerHTML = state.members
    .map(
      (m) =>
        `<option value="${m.id}" ${m.id === state.currentMemberId ? "selected" : ""}>${m.name}</option>`
    )
    .join("");

  const balance = getMemberBalance(state.currentMemberId);
  document.getElementById("headerBalance").textContent = `${balance} Credits`;
}

function renderLearningGoals() {
  const member = getMember(state.currentMemberId);
  const goals = member.learningGoals || [];
  const container = document.getElementById("learningGoalsChips");

  container.innerHTML = ALL_CATEGORIES.map((cat) => {
    const active = goals.includes(cat);
    return `<button type="button" class="chip-btn ${active ? "active" : ""}" onclick="toggleLearningGoal('${cat}')">
      ${active ? "✓ " : "+ "}${cat}
    </button>`;
  }).join("");
}

window.toggleLearningGoal = function (cat) {
  const member = getMember(state.currentMemberId);
  if (!member.learningGoals) member.learningGoals = [];
  const idx = member.learningGoals.indexOf(cat);
  if (idx >= 0) member.learningGoals.splice(idx, 1);
  else member.learningGoals.push(cat);
  saveState();
  renderLearningGoals();
  renderMarketplace();
};

function renderCategoryFilter() {
  const catSelect = document.getElementById("categoryFilter");
  const current = catSelect.value;
  const categories = [...new Set(state.offers.map((o) => o.category))].sort();
  catSelect.innerHTML =
    `<option value="ALL">All Categories</option>` +
    categories.map((c) => `<option value="${c}">${c}</option>`).join("");
  if (categories.includes(current)) catSelect.value = current;
}

function renderMarketplace() {
  renderLearningGoals();
  renderCategoryFilter();

  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const category = document.getElementById("categoryFilter").value;
  const level = document.getElementById("levelFilter").value;
  const sortBy = document.getElementById("sortSelect").value;
  const mutualOnly = document.getElementById("mutualOnlyToggle").checked;

  let list = state.offers.filter((o) => {
    const mentorName = getMember(o.mentorId)?.name.toLowerCase() || "";
    const matchesSearch =
      o.title.toLowerCase().includes(query) || mentorName.includes(query);
    const matchesCat = category === "ALL" || o.category === category;
    const matchesLevel = level === "ALL" || o.level === level;
    const matchesMutual = !mutualOnly || getMutualSwapInfo(o) !== null;
    return matchesSearch && matchesCat && matchesLevel && matchesMutual;
  });

  list.sort((a, b) => {
    if (sortBy === "cost-asc") return a.creditCost - b.creditCost;
    if (sortBy === "cost-desc") return b.creditCost - a.creditCost;
    return getOfferAvgRating(b) - getOfferAvgRating(a);
  });

  document.getElementById("offerCountBadge").textContent = `${list.length} offers`;

  const grid = document.getElementById("marketplaceGrid");
  if (list.length === 0) {
    grid.innerHTML = `<div class="empty-state">No skill offers match your current filters.</div>`;
    return;
  }

  grid.innerHTML = list
    .map((o) => {
      const mentor = getMember(o.mentorId);
      const openSlots = getOpenSlotsCount(o);
      const avg = getOfferAvgRating(o);
      const ratingText = avg > 0 ? `★ ${avg} (${o.ratings.length})` : "New";
      const isOwn = o.mentorId === state.currentMemberId;
      const isFull = openSlots === 0;
      const swap = getMutualSwapInfo(o);

      return `
        <article class="card ${swap ? "mutual-card" : ""}">
          <div class="card-top">
            <h3 class="card-title">${o.title}</h3>
            <span class="badge badge-primary">${o.creditCost} Credits</span>
          </div>
          ${
            swap
              ? `<div class="swap-hint">🤝 2-Way Match: You want ${swap.youWant} ↔ ${swap.mentorName} wants ${swap.mentorWants}</div>`
              : ""
          }
          <div class="meta-row">
            <span>Mentor: <strong>${mentor?.name || "Unknown"}</strong></span>
          </div>
          <div class="meta-row">
            <span class="badge">${o.category}</span>
            <span class="badge">${o.level}</span>
            <span class="badge">${o.duration} min</span>
          </div>
          <div class="meta-row">
            <span>${ratingText}</span>
            <span>•</span>
            <span>${isFull ? '<strong style="color:var(--danger)">Fully Booked</strong>' : `${openSlots} open slot(s)`}</span>
          </div>
          <div class="card-footer">
            ${
              isOwn
                ? `<span class="badge badge-warning">Your Offer</span>`
                : isFull
                ? `<button class="btn btn-secondary" disabled>Fully Booked</button>`
                : `<button class="btn btn-primary" onclick="openBookingModal('${o.id}')">View &amp; Book</button>`
            }
          </div>
        </article>
      `;
    })
    .join("");
}

function renderWallet() {
  const entries = state.ledger
    .filter((e) => e.memberId === state.currentMemberId)
    .slice()
    .reverse();

  const net = entries.reduce((acc, e) => acc + e.amount, 0);
  const balance = STARTING_CREDITS + net;
  const pendingEscrow = state.bookings
    .filter((b) => b.mentorId === state.currentMemberId && b.status === "Booked")
    .reduce((acc, b) => acc + b.credits, 0);

  document.getElementById("walletNetChange").textContent = net >= 0 ? `+${net}` : `${net}`;
  document.getElementById("walletBalance").textContent = balance;
  document.getElementById("walletEscrow").textContent = pendingEscrow;

  // System-wide credit conservation audit
  const totalStarting = state.members.length * STARTING_CREDITS;
  const totalWallets = state.members.reduce((sum, m) => sum + getMemberBalance(m.id), 0);
  const totalEscrow = state.bookings
    .filter((b) => b.status === "Booked")
    .reduce((sum, b) => sum + b.credits, 0);
  const totalLateFees = state.bookings
    .filter((b) => b.status === "Cancelled" && b.refundedCredits !== null)
    .reduce((sum, b) => sum + (b.credits - b.refundedCredits), 0);

  document.getElementById("systemAuditBanner").textContent =
    `✓ System Credit Audit: ${totalWallets} (Member Wallets) + ${totalEscrow} (Active Escrow) + ${totalLateFees} (Late-Cancel Fees) = ${totalWallets + totalEscrow + totalLateFees} / ${totalStarting} Credits Accounted For`;

  const container = document.getElementById("ledgerContainer");
  if (entries.length === 0) {
    container.innerHTML = `<div class="empty-state">No transactions yet. Your starting balance is 10 credits.</div>`;
    return;
  }

  container.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Type</th>
          <th>Session / Booking</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody>
        ${entries
          .map(
            (e) => `
          <tr>
            <td>${formatDateTime(e.date)}</td>
            <td><span class="badge">${e.type}</span></td>
            <td>${e.description} <small class="muted">(${e.bookingId})</small></td>
            <td style="font-weight:700; color:${e.amount >= 0 ? "var(--success)" : "var(--danger)"}">
              ${e.amount >= 0 ? `+${e.amount}` : e.amount}
            </td>
          </tr>
        `
          )
          .join("")}
      </tbody>
    </table>
  `;
}

function renderMySessions() {
  const sessions = state.bookings
    .filter((b) => b.learnerId === state.currentMemberId)
    .slice()
    .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));

  const activeCount = sessions.filter((s) => s.status === "Booked").length;
  document.getElementById("activeBookingCountBadge").textContent = `${activeCount} / ${MAX_ACTIVE_BOOKINGS} active`;

  const list = document.getElementById("mySessionsList");
  if (sessions.length === 0) {
    list.innerHTML = `<div class="empty-state">You have no sessions yet. Book one from the Marketplace!</div>`;
    return;
  }

  list.innerHTML = sessions
    .map((b) => {
      const mentor = getMember(b.mentorId);
      const statusBadge =
        b.status === "Booked"
          ? "badge-primary"
          : b.status === "Completed"
          ? "badge-success"
          : "badge-danger";

      let countdownHtml = "";
      if (b.status === "Booked") {
        const info = getCountdownInfo(b.startTime, b.credits);
        countdownHtml = `
          <div class="countdown-pill ${info.isSafe ? "countdown-safe" : "countdown-late"}"
               data-countdown-start="${b.startTime}" data-countdown-credits="${b.credits}">
            ⏱️ ${info.text}
          </div>`;
      }

      let actionHtml = "";
      if (b.status === "Booked") {
        actionHtml = `<button class="btn btn-danger" onclick="handleCancel('${b.id}')">Cancel Session</button>`;
      } else if (b.status === "Completed" && b.rating === null) {
        actionHtml = `
          <div style="display:flex; gap:6px; align-items:center;">
            <select id="rate-${b.id}">
              <option value="5">5 ★</option>
              <option value="4">4 ★</option>
              <option value="3">3 ★</option>
              <option value="2">2 ★</option>
              <option value="1">1 ★</option>
            </select>
            <button class="btn btn-primary" onclick="handleRate('${b.id}')">Submit Rating</button>
          </div>`;
      } else if (b.status === "Completed" && b.rating !== null) {
        actionHtml = `<span class="badge badge-success">Rated: ${b.rating} ★</span>`;
      }

      return `
        <div class="session-row">
          <div>
            <strong>${b.skillTitle}</strong> <small class="muted">(${b.id})</small>
            <div class="meta-row">
              <span>Mentor: ${mentor?.name}</span>
              <span>•</span>
              <span>${formatDateTime(b.startTime)} (${b.duration} min)</span>
              <span>•</span>
              <span>${b.credits} Credits</span>
            </div>
            ${countdownHtml}
            ${b.focusNote ? `<div class="note-box">Your goal: ${b.focusNote}</div>` : ""}
            ${b.mentorTakeaway ? `<div class="note-box takeaway">Mentor takeaway: ${b.mentorTakeaway}</div>` : ""}
          </div>
          <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
            <span class="badge ${statusBadge}">${b.status}</span>
            ${actionHtml}
          </div>
        </div>
      `;
    })
    .join("");
}

function renderMentorDesk() {
  const mentorBookings = state.bookings
    .filter((b) => b.mentorId === state.currentMemberId)
    .slice()
    .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));

  const container = document.getElementById("mentorBookingsList");
  if (mentorBookings.length === 0) {
    container.innerHTML = `<div class="empty-state">No learners have booked your offers yet.</div>`;
    return;
  }

  container.innerHTML = mentorBookings
    .map((b) => {
      const learner = getMember(b.learnerId);
      const statusBadge =
        b.status === "Booked"
          ? "badge-primary"
          : b.status === "Completed"
          ? "badge-success"
          : "badge-danger";

      return `
        <div class="session-row">
          <div style="flex:1; min-width:220px;">
            <strong>${b.skillTitle}</strong> <small class="muted">(${b.id})</small>
            <div class="meta-row">
              <span>Learner: ${learner?.name}</span>
              <span>•</span>
              <span>${formatDateTime(b.startTime)}</span>
              <span>•</span>
              <span>${b.credits} Credits</span>
            </div>
            ${b.focusNote ? `<div class="note-box">Learner goal: ${b.focusNote}</div>` : ""}
            ${b.mentorTakeaway ? `<div class="note-box takeaway">Takeaway saved: ${b.mentorTakeaway}</div>` : ""}
          </div>
          <div style="display:flex; flex-direction:column; gap:6px; align-items:flex-end;">
            <span class="badge ${statusBadge}">${b.status}</span>
            ${
              b.status === "Booked"
                ? `<input type="text" id="takeaway-${b.id}" placeholder="Optional takeaway / resource link" style="max-width:230px; font-size:0.8rem;" />
                   <button class="btn btn-success" onclick="handleComplete('${b.id}')">Mark Completed</button>`
                : ""
            }
          </div>
        </div>
      `;
    })
    .join("");
}

function renderDraftSlots() {
  const ul = document.getElementById("draftSlotsList");
  ul.innerHTML = draftSlots
    .map(
      (iso, idx) => `
      <li>
        <span>${formatDateTime(iso)}</span>
        <button type="button" class="btn btn-ghost" onclick="removeDraftSlot(${idx})">Remove</button>
      </li>
    `
    )
    .join("");
}

function renderAll() {
  renderHeader();
  renderMarketplace();
  renderWallet();
  renderMySessions();
  renderMentorDesk();
}

// === MODAL & EVENT HANDLERS ===

window.openBookingModal = function (offerId) {
  const offer = state.offers.find((o) => o.id === offerId);
  if (!offer) return;
  const mentor = getMember(offer.mentorId);

  document.getElementById("modalOfferTitle").textContent = offer.title;
  document.getElementById("modalOfferMeta").textContent =
    `Mentor: ${mentor?.name} • ${offer.duration} min • ${offer.creditCost} Credits`;
  document.getElementById("bookingFocusNote").value = "";

  const slotsEl = document.getElementById("modalSlotsList");
  slotsEl.innerHTML = offer.slots
    .map((slot) => {
      const isPast = new Date(slot.startTime).getTime() <= Date.now();
      const unavailable = slot.isBooked || isPast;
      return `
        <div class="slot-item">
          <div>
            <strong>${formatDateTime(slot.startTime)}</strong>
            <div class="muted">${slot.isBooked ? "Already taken" : isPast ? "In the past" : "Available"}</div>
          </div>
          <button class="btn btn-primary" ${unavailable ? "disabled" : ""} onclick="handleBook('${offer.id}', '${slot.id}')">
            ${unavailable ? "Unavailable" : "Book Slot"}
          </button>
        </div>
      `;
    })
    .join("");

  document.getElementById("bookingModal").classList.remove("hidden");
};

window.handleBook = function (offerId, slotId) {
  const focusNote = document.getElementById("bookingFocusNote").value;
  const res = bookSession(offerId, slotId, focusNote);
  if (!res.ok) {
    showToast(res.error, "error");
    return;
  }
  document.getElementById("bookingModal").classList.add("hidden");
  showToast(`Booked! Confirmation ID: ${res.bookingId}`, "success");
  renderAll();
};

window.handleCancel = function (bookingId) {
  const res = cancelSession(bookingId);
  if (!res.ok) {
    showToast(res.error, "error");
    return;
  }
  showToast(`Session cancelled. Refunded ${res.refund} credit(s).`, "success");
  renderAll();
};

window.handleComplete = function (bookingId) {
  const takeawayInput = document.getElementById(`takeaway-${bookingId}`);
  const takeaway = takeawayInput ? takeawayInput.value : "";
  const res = completeSession(bookingId, takeaway);
  if (!res.ok) {
    showToast(res.error, "error");
    return;
  }
  showToast(`Session completed! You earned ${res.earned} credit(s).`, "success");
  renderAll();
};

window.handleRate = function (bookingId) {
  const val = document.getElementById(`rate-${bookingId}`).value;
  const res = rateSession(bookingId, val);
  if (!res.ok) {
    showToast(res.error, "error");
    return;
  }
  showToast(`Thanks! Rating (${val}★) saved.`, "success");
  renderAll();
};

window.removeDraftSlot = function (idx) {
  draftSlots.splice(idx, 1);
  renderDraftSlots();
};

// Navigation Tabs
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

// Member Switcher
document.getElementById("memberSelect").addEventListener("change", (e) => {
  state.currentMemberId = e.target.value;
  saveState();
  renderAll();
  showToast(`Switched to ${getMember(state.currentMemberId).name}`, "success");
});

// Reset Demo
document.getElementById("resetDemoBtn").addEventListener("click", () => {
  state = createInitialState();
  saveState();
  renderAll();
  showToast("Demo data restored to initial state.", "success");
});

// Filters
["searchInput", "categoryFilter", "levelFilter", "sortSelect", "mutualOnlyToggle"].forEach((id) => {
  document.getElementById(id).addEventListener("input", renderMarketplace);
  document.getElementById(id).addEventListener("change", renderMarketplace);
});

// Close Modal
document.getElementById("closeModalBtn").addEventListener("click", () => {
  document.getElementById("bookingModal").classList.add("hidden");
});

// Mentor Desk: Add Slot
document.getElementById("addSlotBtn").addEventListener("click", () => {
  const input = document.getElementById("slotDateTimeInput");
  if (!input.value) {
    showToast("Please pick a date and time for the slot.", "error");
    return;
  }
  const ts = new Date(input.value).getTime();
  const max7Days = Date.now() + 7 * 24 * 3600000;
  if (ts <= Date.now() || ts > max7Days) {
    showToast("Slot must be in the future and within the next 7 days.", "error");
    return;
  }
  draftSlots.push(new Date(input.value).toISOString());
  input.value = "";
  renderDraftSlots();
});

// Mentor Desk: Create Offer
document.getElementById("createOfferForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("offerTitle").value.trim();
  const category = document.getElementById("offerCategory").value;
  const level = document.getElementById("offerLevel").value;
  const duration = Number(document.getElementById("offerDuration").value);
  const creditCost = Number(document.getElementById("offerCost").value);

  if (!title) {
    showToast("Offer title cannot be empty.", "error");
    return;
  }
  if (!Number.isInteger(creditCost) || creditCost < 1 || creditCost > 5) {
    showToast("Credit cost must be between 1 and 5.", "error");
    return;
  }
  if (draftSlots.length === 0) {
    showToast("Please add at least one time slot.", "error");
    return;
  }

  const newOffer = {
    id: `o${state.nextOfferSeq++}`,
    mentorId: state.currentMemberId,
    title,
    category,
    level,
    duration,
    creditCost,
    ratings: [],
    slots: draftSlots.map((iso) => ({
      id: `s${state.nextSlotSeq++}`,
      startTime: iso,
      isBooked: false,
    })),
  };

  state.offers.unshift(newOffer);
  saveState();
  draftSlots = [];
  e.target.reset();
  renderDraftSlots();
  renderAll();
  showToast(`Offer "${title}" published!`, "success");
});

// Keep live countdown pills updated every 30s without touching form inputs
setInterval(() => {
  document.querySelectorAll("[data-countdown-start]").forEach((el) => {
    const start = el.getAttribute("data-countdown-start");
    const credits = Number(el.getAttribute("data-countdown-credits"));
    const info = getCountdownInfo(start, credits);
    el.className = `countdown-pill ${info.isSafe ? "countdown-safe" : "countdown-late"}`;
    el.textContent = `⏱️ ${info.text}`;
  });
}, 30000);

renderAll();