const STORAGE_KEY = "skillswap_state_v2";
const STARTING_CREDITS = 10;
const MAX_ACTIVE_BOOKINGS = 3;
const TWO_HOURS_MS = 2 * 60 * 60 * 1000;
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
const ALL_CATEGORIES = ["Programming", "Design", "Music", "Languages", "Academics"];
const VALID_LEVELS = ["Beginner", "Intermediate", "Advanced"];
const VALID_DURATIONS = [30, 60];

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function createInitialState(nowMs = Date.now()) {
  const hrsFromNow = (h) => new Date(nowMs + h * 3600000).toISOString();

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
        { id: "s1", startTime: hrsFromNow(1.5), isBooked: false },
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
    {
      id: "o13",
      mentorId: "m4",
      title: "Full-Stack Node APIs",
      category: "Programming",
      level: "Advanced",
      duration: 60,
      creditCost: 5,
      ratings: [5, 4],
      slots: [
        { id: "s22", startTime: hrsFromNow(42), isBooked: false },
        { id: "s23", startTime: hrsFromNow(96), isBooked: false },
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
    nextOfferSeq: 14,
    nextSlotSeq: 24,
    nextTxSeq: 1001,
  };
}

class SkillSwapEngine {
  constructor(storage, nowFn = () => Date.now()) {
    this.storage = storage;
    this.nowFn = nowFn;
    this.state = this._loadOrInit();
  }

  _isValidStateShape(obj) {
    return (
      obj &&
      typeof obj === "object" &&
      Array.isArray(obj.members) &&
      obj.members.length > 0 &&
      Array.isArray(obj.offers) &&
      Array.isArray(obj.bookings) &&
      Array.isArray(obj.ledger)
    );
  }

  _loadOrInit() {
    try {
      const raw = this.storage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (this._isValidStateShape(parsed)) {
          if (!parsed.members.some((m) => m.id === parsed.currentMemberId)) {
            parsed.currentMemberId = parsed.members[0].id;
          }
          parsed.nextBookingSeq = parsed.nextBookingSeq || 1001 + parsed.bookings.length;
          parsed.nextOfferSeq = parsed.nextOfferSeq || 100 + parsed.offers.length;
          parsed.nextSlotSeq = parsed.nextSlotSeq || 1000;
          parsed.nextTxSeq = parsed.nextTxSeq || 1001 + parsed.ledger.length;
          return parsed;
        }
      }
    } catch (err) {
      console.warn("Corrupted storage detected, resetting to initial demo state.", err);
    }
    const fresh = createInitialState(this.nowFn());
    this.storage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    return fresh;
  }

  syncFromStorage() {
    this.state = this._loadOrInit();
  }

  _save() {
    this.storage.setItem(STORAGE_KEY, JSON.stringify(this.state));
  }

  resetDemo() {
    this.state = createInitialState(this.nowFn());
    this._save();
    return { ok: true };
  }

  switchMember(memberId) {
    this.syncFromStorage();
    const target = this.getMember(memberId);
    if (!target) return { ok: false, error: "Member not found." };
    this.state.currentMemberId = memberId;
    this._save();
    return { ok: true, member: target };
  }

  toggleLearningGoal(category) {
    this.syncFromStorage();
    if (!ALL_CATEGORIES.includes(category)) {
      return { ok: false, error: "Invalid category." };
    }
    const member = this.getMember(this.state.currentMemberId);
    if (!member) return { ok: false, error: "Active member not found." };
    if (!Array.isArray(member.learningGoals)) member.learningGoals = [];

    const idx = member.learningGoals.indexOf(category);
    if (idx >= 0) member.learningGoals.splice(idx, 1);
    else member.learningGoals.push(category);

    this._save();
    return { ok: true, learningGoals: member.learningGoals };
  }

  getMember(memberId) {
    return this.state.members.find((m) => m.id === memberId) || null;
  }

  getMemberBalance(memberId) {
    const sum = this.state.ledger
      .filter((entry) => entry.memberId === memberId)
      .reduce((acc, entry) => acc + Number(entry.amount || 0), 0);
    return STARTING_CREDITS + sum;
  }

  getOfferAvgRating(offer) {
    if (!offer.ratings || offer.ratings.length === 0) return 0;
    const total = offer.ratings.reduce((a, b) => a + b, 0);
    return Number((total / offer.ratings.length).toFixed(1));
  }

  isSlotOpen(slot) {
    const ts = new Date(slot.startTime).getTime();
    return !slot.isBooked && Number.isFinite(ts) && ts > this.nowFn();
  }

  getOpenSlotsCount(offer) {
    return offer.slots.filter((s) => this.isSlotOpen(s)).length;
  }

  getMutualSwapInfo(offer) {
    const current = this.getMember(this.state.currentMemberId);
    const mentor = this.getMember(offer.mentorId);
    if (!current || !mentor || mentor.id === current.id) return null;

    if (!(current.learningGoals || []).includes(offer.category)) return null;

    const myTeachingCategories = [
      ...new Set(this.state.offers.filter((o) => o.mentorId === current.id).map((o) => o.category)),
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

  getMarketplaceOffers({ query = "", category = "ALL", level = "ALL", sortBy = "rating-desc", mutualOnly = false } = {}) {
    const q = String(query).trim().toLowerCase();
    const list = this.state.offers.filter((o) => {
      const mentorName = (this.getMember(o.mentorId)?.name || "").toLowerCase();
      const matchesSearch = !q || o.title.toLowerCase().includes(q) || mentorName.includes(q);
      const matchesCat = category === "ALL" || o.category === category;
      const matchesLevel = level === "ALL" || o.level === level;
      const matchesMutual = !mutualOnly || this.getMutualSwapInfo(o) !== null;
      return matchesSearch && matchesCat && matchesLevel && matchesMutual;
    });

    return list.slice().sort((a, b) => {
      if (sortBy === "cost-asc") {
        return a.creditCost - b.creditCost || this.getOfferAvgRating(b) - this.getOfferAvgRating(a);
      }
      if (sortBy === "cost-desc") {
        return b.creditCost - a.creditCost || this.getOfferAvgRating(b) - this.getOfferAvgRating(a);
      }
      return this.getOfferAvgRating(b) - this.getOfferAvgRating(a) || a.creditCost - b.creditCost;
    });
  }

  getCreditAuditSummary() {
    const totalStarting = this.state.members.length * STARTING_CREDITS;
    const totalWallets = this.state.members.reduce((sum, m) => sum + this.getMemberBalance(m.id), 0);
    const totalEscrow = this.state.bookings
      .filter((b) => b.status === "Booked")
      .reduce((sum, b) => sum + b.credits, 0);
    const totalLateFees = this.state.bookings
      .filter((b) => b.status === "Cancelled" && b.refundedCredits !== null)
      .reduce((sum, b) => sum + (b.credits - b.refundedCredits), 0);
    const accounted = totalWallets + totalEscrow + totalLateFees;

    return {
      totalStarting,
      totalWallets,
      totalEscrow,
      totalLateFees,
      accounted,
      isBalanced: accounted === totalStarting,
    };
  }

  bookSession(offerId, slotId, focusNote = "") {
    this.syncFromStorage();
    const now = this.nowFn();
    const learnerId = this.state.currentMemberId;
    const offer = this.state.offers.find((o) => o.id === offerId);
    if (!offer) return { ok: false, error: "Offer not found." };

    const slot = offer.slots.find((s) => s.id === slotId);
    if (!slot) return { ok: false, error: "Time slot not found." };

    // Block 5: Own offer
    if (offer.mentorId === learnerId) {
      return { ok: false, error: "Blocked: You cannot book your own offer." };
    }

    // Block 2: Slot taken or in the past
    const slotStartMs = new Date(slot.startTime).getTime();
    if (slot.isBooked) {
      return { ok: false, error: "Blocked: Slot unavailable (already taken by another member)." };
    }
    if (!Number.isFinite(slotStartMs) || slotStartMs <= now) {
      return { ok: false, error: "Blocked: Slot unavailable (time slot is in the past)." };
    }

    // Block 1: Insufficient credits
    const balance = this.getMemberBalance(learnerId);
    if (balance < offer.creditCost) {
      return {
        ok: false,
        error: `Blocked: Not enough credits (need ${offer.creditCost}, have ${balance}).`,
      };
    }

    // Block 3: Max 3 active bookings
    const activeBookings = this.state.bookings.filter(
      (b) => b.learnerId === learnerId && b.status === "Booked"
    );
    if (activeBookings.length >= MAX_ACTIVE_BOOKINGS) {
      return { ok: false, error: "Blocked: Booking limit reached (max 3 active bookings)." };
    }

    // Block 4: Overlapping session time
    const newStart = slotStartMs;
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

    // Commit atomically
    slot.isBooked = true;
    const bookingId = `BK-${this.state.nextBookingSeq++}`;
    const txId = `TX-${this.state.nextTxSeq++}`;
    const nowIso = new Date(now).toISOString();

    this.state.bookings.push({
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
      focusNote: String(focusNote || "").trim().slice(0, 120),
      mentorTakeaway: "",
      refundedCredits: null,
      createdAt: nowIso,
    });

    this.state.ledger.push({
      id: txId,
      memberId: learnerId,
      type: "booking",
      amount: -offer.creditCost,
      bookingId,
      description: `Booked: ${offer.title}`,
      date: nowIso,
    });

    this._save();
    return { ok: true, bookingId, newBalance: this.getMemberBalance(learnerId) };
  }

  cancelSession(bookingId) {
    this.syncFromStorage();
    const now = this.nowFn();
    const booking = this.state.bookings.find((b) => b.id === bookingId);
    if (!booking) return { ok: false, error: "Booking not found." };

    if (booking.learnerId !== this.state.currentMemberId) {
      return { ok: false, error: "Blocked: Only the learner can cancel this booking." };
    }
    if (booking.status !== "Booked") {
      return { ok: false, error: `Blocked: Cannot cancel a ${booking.status} session.` };
    }

    const msUntilStart = new Date(booking.startTime).getTime() - now;
    const isFullRefund = msUntilStart >= TWO_HOURS_MS;
    const refund = isFullRefund ? booking.credits : Math.floor(booking.credits * 0.5);

    booking.status = "Cancelled";
    booking.refundedCredits = refund;

    const offer = this.state.offers.find((o) => o.id === booking.offerId);
    if (offer) {
      const slot = offer.slots.find((s) => s.id === booking.slotId);
      if (slot) slot.isBooked = false;
    }

    this.state.ledger.push({
      id: `TX-${this.state.nextTxSeq++}`,
      memberId: booking.learnerId,
      type: "refund",
      amount: refund,
      bookingId: booking.id,
      description: `Refund (${isFullRefund ? "100%" : "50%"}): ${booking.skillTitle}`,
      date: new Date(now).toISOString(),
    });

    this._save();
    return { ok: true, refund, isFullRefund, newBalance: this.getMemberBalance(booking.learnerId) };
  }

  completeSession(bookingId, takeaway = "") {
    this.syncFromStorage();
    const now = this.nowFn();
    const booking = this.state.bookings.find((b) => b.id === bookingId);
    if (!booking) return { ok: false, error: "Booking not found." };

    if (booking.mentorId !== this.state.currentMemberId) {
      return { ok: false, error: "Blocked: Only the mentor of this offer can mark it Completed." };
    }
    if (booking.status !== "Booked") {
      return { ok: false, error: `Blocked: Cannot complete a ${booking.status} session.` };
    }

    const startMs = new Date(booking.startTime).getTime();
    if (now < startMs) {
      return {
        ok: false,
        error: "Blocked: You can mark a session Completed only after its start time.",
      };
    }

    booking.status = "Completed";
    booking.mentorTakeaway = String(takeaway || "").trim().slice(0, 160);

    this.state.ledger.push({
      id: `TX-${this.state.nextTxSeq++}`,
      memberId: booking.mentorId,
      type: "earning",
      amount: booking.credits,
      bookingId: booking.id,
      description: `Earned: ${booking.skillTitle}`,
      date: new Date(now).toISOString(),
    });

    this._save();
    return { ok: true, earned: booking.credits, newBalance: this.getMemberBalance(booking.mentorId) };
  }

  rateSession(bookingId, ratingVal) {
    this.syncFromStorage();
    const booking = this.state.bookings.find((b) => b.id === bookingId);
    if (!booking) return { ok: false, error: "Booking not found." };

    if (booking.learnerId !== this.state.currentMemberId) {
      return { ok: false, error: "Blocked: Only the learner can rate this session." };
    }
    if (booking.status !== "Completed") {
      return { ok: false, error: "Blocked: You can only rate Completed sessions." };
    }
    if (booking.rating !== null) {
      return { ok: false, error: "Blocked: You have already rated this session." };
    }

    const num = Number(ratingVal);
    if (!Number.isInteger(num) || num < 1 || num > 5) {
      return { ok: false, error: "Invalid rating: Must be a whole number from 1 to 5." };
    }

    booking.rating = num;
    const offer = this.state.offers.find((o) => o.id === booking.offerId);
    if (offer) {
      offer.ratings.push(num);
    }

    this._save();
    return { ok: true, newAverage: offer ? this.getOfferAvgRating(offer) : num };
  }

  validateDraftSlot(isoOrLocal, durationMinutes, existingDraftIsos = []) {
    const now = this.nowFn();
    const ts = new Date(isoOrLocal).getTime();
    if (!isoOrLocal || !Number.isFinite(ts)) {
      return { ok: false, error: "Please select a valid date and time." };
    }
    if (ts <= now) {
      return { ok: false, error: "Slot must be strictly in the future." };
    }
    if (ts > now + SEVEN_DAYS_MS) {
      return { ok: false, error: "Slot must be within the next 7 days." };
    }
    const durMs = Number(durationMinutes) * 60000;
    const newEnd = ts + durMs;
    const overlapsDraft = existingDraftIsos.some((existingIso) => {
      const eStart = new Date(existingIso).getTime();
      const eEnd = eStart + durMs;
      return ts < eEnd && eStart < newEnd;
    });
    if (overlapsDraft) {
      return { ok: false, error: "This slot overlaps with another slot already added to this offer." };
    }
    return { ok: true, iso: new Date(ts).toISOString() };
  }

  createOffer({ title, category, level, duration, creditCost, slotIsos }) {
    this.syncFromStorage();
    const now = this.nowFn();
    const cleanTitle = String(title || "").trim();
    if (cleanTitle.length < 2 || cleanTitle.length > 80) {
      return { ok: false, error: "Offer title must be between 2 and 80 characters." };
    }
    if (!ALL_CATEGORIES.includes(category)) {
      return { ok: false, error: "Invalid skill category." };
    }
    if (!VALID_LEVELS.includes(level)) {
      return { ok: false, error: "Level must be Beginner, Intermediate, or Advanced." };
    }
    const durNum = Number(duration);
    if (!VALID_DURATIONS.includes(durNum)) {
      return { ok: false, error: "Duration must be 30 or 60 minutes." };
    }
    const costNum = Number(creditCost);
    if (!Number.isInteger(costNum) || costNum < 1 || costNum > 5) {
      return { ok: false, error: "Credit cost must be a whole number between 1 and 5." };
    }
    if (!Array.isArray(slotIsos) || slotIsos.length === 0) {
      return { ok: false, error: "Rejected: Add at least one valid future time slot." };
    }

    const validatedSlots = [];
    for (const rawIso of slotIsos) {
      const ts = new Date(rawIso).getTime();
      if (!Number.isFinite(ts) || ts <= now || ts > now + SEVEN_DAYS_MS) {
        return { ok: false, error: "Rejected: All slots must be in the future within the next 7 days." };
      }
      const overlap = validatedSlots.some((s) => {
        const sStart = new Date(s).getTime();
        return ts < sStart + durNum * 60000 && sStart < ts + durNum * 60000;
      });
      if (overlap) {
        return { ok: false, error: "Rejected: Offer contains overlapping time slots." };
      }
      validatedSlots.push(new Date(ts).toISOString());
    }

    const newOffer = {
      id: `o${this.state.nextOfferSeq++}`,
      mentorId: this.state.currentMemberId,
      title: cleanTitle,
      category,
      level,
      duration: durNum,
      creditCost: costNum,
      ratings: [],
      slots: validatedSlots
        .sort((a, b) => new Date(a) - new Date(b))
        .map((iso) => ({
          id: `s${this.state.nextSlotSeq++}`,
          startTime: iso,
          isBooked: false,
        })),
    };

    this.state.offers.unshift(newOffer);
    this._save();
    return { ok: true, offer: newOffer };
  }
}

// === BROWSER UI LAYER ===

function initUI() {
  const engine = new SkillSwapEngine(window.localStorage);
  let draftSlots = [];

  function showToast(message, type = "success") {
    const container = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => el.remove(), 4500);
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
    select.innerHTML = engine.state.members
      .map(
        (m) =>
          `<option value="${escapeHtml(m.id)}" ${m.id === engine.state.currentMemberId ? "selected" : ""}>${escapeHtml(m.name)}</option>`
      )
      .join("");

    const balance = engine.getMemberBalance(engine.state.currentMemberId);
    document.getElementById("headerBalance").textContent = `${balance} Credits`;
  }

  function renderLearningGoals() {
    const member = engine.getMember(engine.state.currentMemberId);
    const goals = member?.learningGoals || [];
    const container = document.getElementById("learningGoalsChips");

    container.innerHTML = ALL_CATEGORIES.map((cat) => {
      const active = goals.includes(cat);
      return `<button type="button" class="chip-btn ${active ? "active" : ""}" data-goal-cat="${escapeHtml(cat)}">
        ${active ? "✓ " : "+ "}${escapeHtml(cat)}
      </button>`;
    }).join("");
  }

  function renderCategoryFilter() {
    const catSelect = document.getElementById("categoryFilter");
    const current = catSelect.value;
    const categories = [...new Set(engine.state.offers.map((o) => o.category))].sort();
    catSelect.innerHTML =
      `<option value="ALL">All Categories</option>` +
      categories.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
    if (categories.includes(current)) catSelect.value = current;
  }

  function renderMarketplace() {
    renderLearningGoals();
    renderCategoryFilter();

    const list = engine.getMarketplaceOffers({
      query: document.getElementById("searchInput").value,
      category: document.getElementById("categoryFilter").value,
      level: document.getElementById("levelFilter").value,
      sortBy: document.getElementById("sortSelect").value,
      mutualOnly: document.getElementById("mutualOnlyToggle").checked,
    });

    document.getElementById("offerCountBadge").textContent = `${list.length} offers`;

    const grid = document.getElementById("marketplaceGrid");
    if (list.length === 0) {
      grid.innerHTML = `<div class="empty-state">No skill offers match your current filters.</div>`;
      return;
    }

    grid.innerHTML = list
      .map((o) => {
        const mentor = engine.getMember(o.mentorId);
        const openSlots = engine.getOpenSlotsCount(o);
        const avg = engine.getOfferAvgRating(o);
        const ratingText = avg > 0 ? `★ ${avg} (${o.ratings.length})` : "New";
        const isOwn = o.mentorId === engine.state.currentMemberId;
        const isFull = openSlots === 0;
        const swap = engine.getMutualSwapInfo(o);

        return `
          <article class="card ${swap ? "mutual-card" : ""}">
            <div class="card-top">
              <h3 class="card-title">${escapeHtml(o.title)}</h3>
              <span class="badge badge-primary">${o.creditCost} Credits</span>
            </div>
            ${
              swap
                ? `<div class="swap-hint">🤝 2-Way Match: You want ${escapeHtml(swap.youWant)} ↔ ${escapeHtml(swap.mentorName)} wants ${escapeHtml(swap.mentorWants)}</div>`
                : ""
            }
            <div class="meta-row">
              <span>Mentor: <strong>${escapeHtml(mentor?.name || "Unknown")}</strong></span>
            </div>
            <div class="meta-row">
              <span class="badge">${escapeHtml(o.category)}</span>
              <span class="badge">${escapeHtml(o.level)}</span>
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
                  ? `<span class="badge badge-warning">Your Offer</span>
                     <button class="btn btn-secondary" data-open-offer="${escapeHtml(o.id)}">View Slots</button>`
                  : isFull
                  ? `<button class="btn btn-secondary" disabled>Fully Booked</button>`
                  : `<button class="btn btn-primary" data-open-offer="${escapeHtml(o.id)}">View &amp; Book</button>`
              }
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderWallet() {
    const entries = engine.state.ledger
      .filter((e) => e.memberId === engine.state.currentMemberId)
      .slice()
      .reverse();

    const net = entries.reduce((acc, e) => acc + e.amount, 0);
    const balance = STARTING_CREDITS + net;
    const pendingEscrow = engine.state.bookings
      .filter((b) => b.mentorId === engine.state.currentMemberId && b.status === "Booked")
      .reduce((acc, b) => acc + b.credits, 0);

    document.getElementById("walletNetChange").textContent = net >= 0 ? `+${net}` : `${net}`;
    document.getElementById("walletBalance").textContent = balance;
    document.getElementById("walletEscrow").textContent = pendingEscrow;

    const audit = engine.getCreditAuditSummary();
    document.getElementById("systemAuditBanner").textContent =
      `✓ System Credit Audit: ${audit.totalWallets} (Member Wallets) + ${audit.totalEscrow} (Active Escrow) + ${audit.totalLateFees} (Late-Cancel Fees) = ${audit.accounted} / ${audit.totalStarting} Credits Accounted For`;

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
              <td><span class="badge">${escapeHtml(e.type)}</span></td>
              <td>${escapeHtml(e.description)} <small class="muted">(${escapeHtml(e.bookingId)})</small></td>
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
    const sessions = engine.state.bookings
      .filter((b) => b.learnerId === engine.state.currentMemberId)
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
        const mentor = engine.getMember(b.mentorId);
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
                 data-countdown-start="${escapeHtml(b.startTime)}" data-countdown-credits="${b.credits}">
              ⏱️ ${escapeHtml(info.text)}
            </div>`;
        }

        let actionHtml = "";
        if (b.status === "Booked") {
          actionHtml = `<button class="btn btn-danger" data-cancel-booking="${escapeHtml(b.id)}">Cancel Session</button>`;
        } else if (b.status === "Completed" && b.rating === null) {
          actionHtml = `
            <div style="display:flex; gap:6px; align-items:center;">
              <select id="rate-${escapeHtml(b.id)}">
                <option value="5">5 ★</option>
                <option value="4">4 ★</option>
                <option value="3">3 ★</option>
                <option value="2">2 ★</option>
                <option value="1">1 ★</option>
              </select>
              <button class="btn btn-primary" data-rate-booking="${escapeHtml(b.id)}">Submit Rating</button>
            </div>`;
        } else if (b.status === "Completed" && b.rating !== null) {
          actionHtml = `<span class="badge badge-success">Rated: ${b.rating} ★</span>`;
        }

        return `
          <div class="session-row">
            <div>
              <strong>${escapeHtml(b.skillTitle)}</strong> <small class="muted">(${escapeHtml(b.id)})</small>
              <div class="meta-row">
                <span>Mentor: ${escapeHtml(mentor?.name || "Unknown")}</span>
                <span>•</span>
                <span>${formatDateTime(b.startTime)} (${b.duration} min)</span>
                <span>•</span>
                <span>${b.credits} Credits</span>
              </div>
              ${countdownHtml}
              ${b.focusNote ? `<div class="note-box">Your goal: ${escapeHtml(b.focusNote)}</div>` : ""}
              ${b.mentorTakeaway ? `<div class="note-box takeaway">Mentor takeaway: ${escapeHtml(b.mentorTakeaway)}</div>` : ""}
            </div>
            <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
              <span class="badge ${statusBadge}">${escapeHtml(b.status)}</span>
              ${actionHtml}
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderMentorDesk() {
    const mentorBookings = engine.state.bookings
      .filter((b) => b.mentorId === engine.state.currentMemberId)
      .slice()
      .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));

    const container = document.getElementById("mentorBookingsList");
    if (mentorBookings.length === 0) {
      container.innerHTML = `<div class="empty-state">No learners have booked your offers yet.</div>`;
      return;
    }

    container.innerHTML = mentorBookings
      .map((b) => {
        const learner = engine.getMember(b.learnerId);
        const statusBadge =
          b.status === "Booked"
            ? "badge-primary"
            : b.status === "Completed"
            ? "badge-success"
            : "badge-danger";

        return `
          <div class="session-row">
            <div style="flex:1; min-width:220px;">
              <strong>${escapeHtml(b.skillTitle)}</strong> <small class="muted">(${escapeHtml(b.id)})</small>
              <div class="meta-row">
                <span>Learner: ${escapeHtml(learner?.name || "Unknown")}</span>
                <span>•</span>
                <span>${formatDateTime(b.startTime)}</span>
                <span>•</span>
                <span>${b.credits} Credits</span>
              </div>
              ${b.focusNote ? `<div class="note-box">Learner goal: ${escapeHtml(b.focusNote)}</div>` : ""}
              ${b.mentorTakeaway ? `<div class="note-box takeaway">Takeaway saved: ${escapeHtml(b.mentorTakeaway)}</div>` : ""}
            </div>
            <div style="display:flex; flex-direction:column; gap:6px; align-items:flex-end;">
              <span class="badge ${statusBadge}">${escapeHtml(b.status)}</span>
              ${
                b.status === "Booked"
                  ? `<input type="text" id="takeaway-${escapeHtml(b.id)}" placeholder="Optional takeaway / resource link" style="max-width:230px; font-size:0.8rem;" />
                     <button class="btn btn-success" data-complete-booking="${escapeHtml(b.id)}">Mark Completed</button>`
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
          <button type="button" class="btn btn-ghost" data-remove-draft="${idx}">Remove</button>
        </li>
      `
      )
      .join("");
  }

  function openBookingModal(offerId) {
    const offer = engine.state.offers.find((o) => o.id === offerId);
    if (!offer) return;
    const mentor = engine.getMember(offer.mentorId);

    document.getElementById("modalOfferTitle").textContent = offer.title;
    document.getElementById("modalOfferMeta").textContent =
      `Mentor: ${mentor?.name || "Unknown"} • ${offer.duration} min • ${offer.creditCost} Credits`;
    document.getElementById("bookingFocusNote").value = "";

    const slotsEl = document.getElementById("modalSlotsList");
    slotsEl.innerHTML = offer.slots
      .map((slot) => {
        const isPast = new Date(slot.startTime).getTime() <= Date.now();
        const unavailable = slot.isBooked || isPast;
        const statusText = slot.isBooked ? "Already taken" : isPast ? "In the past" : "Available";
        const btnLabel = slot.isBooked ? "Taken" : isPast ? "Past Slot" : "Book Slot";
        return `
          <div class="slot-item">
            <div>
              <strong>${formatDateTime(slot.startTime)}</strong>
              <div class="muted">${statusText}</div>
            </div>
            <button class="btn ${unavailable ? "btn-ghost" : "btn-primary"}"
                    data-book-offer="${escapeHtml(offer.id)}" data-book-slot="${escapeHtml(slot.id)}">
              ${btnLabel}
            </button>
          </div>
        `;
      })
      .join("");

    document.getElementById("bookingModal").classList.remove("hidden");
  }

  function renderAll() {
    renderHeader();
    renderMarketplace();
    renderWallet();
    renderMySessions();
    renderMentorDesk();
  }

  document.addEventListener("click", (e) => {
    const goalBtn = e.target.closest("[data-goal-cat]");
    if (goalBtn) {
      engine.toggleLearningGoal(goalBtn.dataset.goalCat);
      renderMarketplace();
      return;
    }

    const openBtn = e.target.closest("[data-open-offer]");
    if (openBtn) {
      openBookingModal(openBtn.dataset.openOffer);
      return;
    }

    const bookBtn = e.target.closest("[data-book-offer]");
    if (bookBtn) {
      const focusNote = document.getElementById("bookingFocusNote").value;
      const res = engine.bookSession(bookBtn.dataset.bookOffer, bookBtn.dataset.bookSlot, focusNote);
      if (!res.ok) {
        showToast(res.error, "error");
        return;
      }
      document.getElementById("bookingModal").classList.add("hidden");
      showToast(`Booked! Confirmation ID: ${res.bookingId}`, "success");
      renderAll();
      return;
    }

    const cancelBtn = e.target.closest("[data-cancel-booking]");
    if (cancelBtn) {
      const res = engine.cancelSession(cancelBtn.dataset.cancelBooking);
      if (!res.ok) {
        showToast(res.error, "error");
        return;
      }
      showToast(`Session cancelled. Refunded ${res.refund} credit(s).`, "success");
      renderAll();
      return;
    }

    const completeBtn = e.target.closest("[data-complete-booking]");
    if (completeBtn) {
      const bId = completeBtn.dataset.completeBooking;
      const takeawayEl = document.getElementById(`takeaway-${bId}`);
      const res = engine.completeSession(bId, takeawayEl ? takeawayEl.value : "");
      if (!res.ok) {
        showToast(res.error, "error");
        return;
      }
      showToast(`Session completed! You earned ${res.earned} credit(s).`, "success");
      renderAll();
      return;
    }

    const rateBtn = e.target.closest("[data-rate-booking]");
    if (rateBtn) {
      const bId = rateBtn.dataset.rateBooking;
      const val = document.getElementById(`rate-${bId}`).value;
      const res = engine.rateSession(bId, val);
      if (!res.ok) {
        showToast(res.error, "error");
        return;
      }
      showToast(`Thanks! Rating (${val}★) saved.`, "success");
      renderAll();
      return;
    }

    const removeDraftBtn = e.target.closest("[data-remove-draft]");
    if (removeDraftBtn) {
      draftSlots.splice(Number(removeDraftBtn.dataset.removeDraft), 1);
      renderDraftSlots();
    }
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
    });
  });

  document.getElementById("memberSelect").addEventListener("change", (e) => {
    const res = engine.switchMember(e.target.value);
    if (!res.ok) {
      showToast(res.error, "error");
      return;
    }
    draftSlots = [];
    renderDraftSlots();
    renderAll();
    showToast(`Switched to ${res.member.name}`, "success");
  });

  document.getElementById("resetDemoBtn").addEventListener("click", () => {
    engine.resetDemo();
    draftSlots = [];
    renderDraftSlots();
    renderAll();
    showToast("Demo data restored to initial state.", "success");
  });

  ["searchInput", "categoryFilter", "levelFilter", "sortSelect", "mutualOnlyToggle"].forEach((id) => {
    document.getElementById(id).addEventListener("input", renderMarketplace);
    document.getElementById(id).addEventListener("change", renderMarketplace);
  });

  document.getElementById("closeModalBtn").addEventListener("click", () => {
    document.getElementById("bookingModal").classList.add("hidden");
  });
  document.getElementById("bookingModal").addEventListener("click", (e) => {
    if (e.target.id === "bookingModal") {
      document.getElementById("bookingModal").classList.add("hidden");
    }
  });

  document.getElementById("addSlotBtn").addEventListener("click", () => {
    const input = document.getElementById("slotDateTimeInput");
    const duration = Number(document.getElementById("offerDuration").value);
    const res = engine.validateDraftSlot(input.value, duration, draftSlots);
    if (!res.ok) {
      showToast(res.error, "error");
      return;
    }
    draftSlots.push(res.iso);
    input.value = "";
    renderDraftSlots();
  });

  document.getElementById("createOfferForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const res = engine.createOffer({
      title: document.getElementById("offerTitle").value,
      category: document.getElementById("offerCategory").value,
      level: document.getElementById("offerLevel").value,
      duration: document.getElementById("offerDuration").value,
      creditCost: document.getElementById("offerCost").value,
      slotIsos: draftSlots,
    });
    if (!res.ok) {
      showToast(res.error, "error");
      return;
    }
    draftSlots = [];
    e.target.reset();
    renderDraftSlots();
    renderAll();
    showToast(`Offer "${res.offer.title}" published!`, "success");
  });

  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) {
      engine.syncFromStorage();
      renderAll();
    }
  });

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
}

if (typeof document !== "undefined") {
  initUI();
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    SkillSwapEngine,
    escapeHtml,
    STARTING_CREDITS,
    MAX_ACTIVE_BOOKINGS,
    TWO_HOURS_MS,
  };
}