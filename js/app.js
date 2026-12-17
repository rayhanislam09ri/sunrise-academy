// Sunrise Academy — interactive features
"use strict";

/* ---------- Data ---------- */
const COURSES = [
  { icon: "🧸", title: "Play Group & Nursery", level: "primary", fee: "৳1,000/mo", color: "#f472b6",
    desc: "Play-based early learning with phonics, rhymes, drawing and motor-skill activities." },
  { icon: "✏️", title: "Primary (Class 1–5)", level: "primary", fee: "৳1,200/mo", color: "#38bdf8",
    desc: "Strong foundation in Bangla, English, Maths and Science with weekly class tests." },
  { icon: "📐", title: "Junior Secondary (Class 6–8)", level: "secondary", fee: "৳1,500/mo", color: "#34d399",
    desc: "Concept-based learning with ICT, agriculture and home science practical classes." },
  { icon: "🔬", title: "SSC Science (Class 9–10)", level: "secondary", fee: "৳1,800/mo", color: "#818cf8",
    desc: "Physics, Chemistry, Biology and Higher Maths with full lab practical support." },
  { icon: "💼", title: "SSC Business Studies", level: "secondary", fee: "৳1,800/mo", color: "#fbbf24",
    desc: "Accounting, Finance & Banking and Business Entrepreneurship with project work." },
  { icon: "📜", title: "SSC Humanities", level: "secondary", fee: "৳1,800/mo", color: "#fb923c",
    desc: "Bangladesh & Global Studies, Geography and Civics taught with maps and field work." },
  { icon: "🧪", title: "HSC Science", level: "college", fee: "৳2,500/mo", color: "#6366f1",
    desc: "Board-focused preparation plus medical and engineering admission coaching support." },
  { icon: "🏦", title: "HSC Business Studies", level: "college", fee: "৳2,500/mo", color: "#0ea5e9",
    desc: "Accounting, Marketing and Production Management with real business case studies." },
  { icon: "🌍", title: "HSC Humanities", level: "college", fee: "৳2,500/mo", color: "#10b981",
    desc: "Logic, Islamic History, Social Work and Geography for university admission success." },
  { icon: "💻", title: "Computer & ICT Club", level: "extra", fee: "৳500/mo", color: "#8b5cf6",
    desc: "Typing, MS Office, basic programming and web design for Class 6 and above." },
  { icon: "🗣️", title: "Spoken English Course", level: "extra", fee: "৳800/mo", color: "#ec4899",
    desc: "Conversation practice, presentation skills and debate training every weekend." },
  { icon: "🎨", title: "Art, Music & Sports", level: "extra", fee: "৳400/mo", color: "#f97316",
    desc: "Drawing, singing, football and cricket coaching by specialist instructors." },
];

const NOTICES = [
  { day: "20", month: "Dec 2026", title: "Admission Open — Session 2027", badge: "New", category: "admission",
    text: "Admission forms for Play Group to Class 9 and HSC 1st Year are available online and at the campus office. Limited seats." },
  { day: "28", month: "Dec 2026", title: "Annual Result Publication", category: "result",
    text: "Results of the annual examination (Class 1–9) will be published at 11:00 AM in the school auditorium. Guardians are requested to attend." },
  { day: "05", month: "Jan 2027", title: "New Session Classes Begin", category: "academic",
    text: "Classes for the new academic session start on 5 January. Students must collect new books and the class routine by 3 January." },
  { day: "12", month: "Jan 2027", title: "Annual Sports Day", category: "event",
    text: "Annual sports competition will be held on the school field. Interested students should register with their class teacher by 8 January." },
  { day: "20", month: "Jan 2027", title: "Science Fair & Project Exhibition", category: "event",
    text: "Students of Class 6–12 can submit science projects. Best three projects will receive certificates and prizes." },
];

const TEACHERS = [
  { name: "Md. Abdul Karim", role: "Principal", subject: "M.A. in English, 22 yrs experience", color: "#1d4ed8" },
  { name: "Fatema Begum", role: "Vice Principal", subject: "M.Sc. in Mathematics", color: "#db2777" },
  { name: "Engr. Tanvir Hasan", role: "Head of Science", subject: "B.Sc. in Physics, BUET", color: "#059669" },
  { name: "Sharmin Akter", role: "Head of ICT", subject: "B.Sc. in Computer Science", color: "#7c3aed" },
  { name: "Rafiqul Islam", role: "Senior Teacher", subject: "M.Com. in Accounting", color: "#d97706" },
  { name: "Selina Akter", role: "Senior Teacher", subject: "M.A. in Bangla Literature", color: "#0891b2" },
  { name: "Kamrul Hasan", role: "Sports Instructor", subject: "B.P.Ed., National Athlete", color: "#65a30d" },
  { name: "Priya Rani Das", role: "Art & Music Teacher", subject: "M.F.A., Dhaka University", color: "#e11d48" },
];

const LEVEL_LABEL = { primary: "Primary", secondary: "Secondary", college: "College", extra: "Extra Curricular" };

/* ---------- Mobile menu ---------- */
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") navLinks.classList.remove("open");
});

/* ---------- Animated counters ---------- */
const counters = document.querySelectorAll("[data-count]");
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.count);
    const step = Math.max(1, Math.ceil(target / 60));
    let current = 0;
    const tick = () => {
      current = Math.min(target, current + step);
      el.textContent = current.toLocaleString() + (current === target && target >= 1000 ? "+" : "");
      if (current < target) requestAnimationFrame(tick);
    };
    tick();
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });
counters.forEach((el) => counterObserver.observe(el));

/* ---------- Courses: render, search, filter ---------- */
const courseGrid = document.getElementById("courseGrid");
const courseEmpty = document.getElementById("courseEmpty");
const courseSearch = document.getElementById("courseSearch");
let activeFilter = "all";
const courseSort = document.getElementById("courseSort");
const feeValue = (course) => Number(course.fee.replace(/[^0-9]/g, "")) || 0;

function renderCourses() {
  const query = courseSearch.value.trim().toLowerCase();
  let visible = COURSES.filter((course) => {
    const matchesFilter = activeFilter === "all" || course.level === activeFilter;
    const matchesSearch = !query ||
      course.title.toLowerCase().includes(query) ||
      course.desc.toLowerCase().includes(query) ||
      LEVEL_LABEL[course.level].toLowerCase().includes(query);
    return matchesFilter && matchesSearch;
  });

  if (courseSort.value === "fee-asc") visible = [...visible].sort((a, b) => feeValue(a) - feeValue(b));
  if (courseSort.value === "fee-desc") visible = [...visible].sort((a, b) => feeValue(b) - feeValue(a));
  if (courseSort.value === "name") visible = [...visible].sort((a, b) => a.title.localeCompare(b.title));

  courseGrid.innerHTML = visible.map((course) => `
    <article class="course">
      <div class="course-head" style="background:linear-gradient(135deg, ${course.color}, ${course.color}bb)">${course.icon}</div>
      <div class="course-body">
        <h3>${course.title}</h3>
        <p>${course.desc}</p>
        <div class="course-meta">
          <span class="fee">${course.fee}</span>
          <span class="tag">${LEVEL_LABEL[course.level]}</span>
        </div>
      </div>
    </article>`).join("");

  courseEmpty.hidden = visible.length > 0;
}

courseSearch.addEventListener("input", renderCourses);
courseSort.addEventListener("change", renderCourses);
document.getElementById("filterRow").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  chip.classList.add("active");
  activeFilter = chip.dataset.filter;
  renderCourses();
});
renderCourses();

/* ---------- Notices ---------- */
const noticeSearch = document.getElementById("noticeSearch");
const noticeFilter = document.getElementById("noticeFilter");
const noticeEmpty = document.getElementById("noticeEmpty");

function renderNotices() {
  const query = noticeSearch.value.trim().toLowerCase();
  const category = noticeFilter.value;
  const visible = NOTICES.filter((notice) => {
    const matchesCategory = category === "all" || notice.category === category;
    const matchesSearch = !query ||
      notice.title.toLowerCase().includes(query) ||
      notice.text.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
  document.getElementById("noticeList").innerHTML = visible.map((notice) => `
  <article class="notice">
    <div class="notice-date"><strong>${notice.day}</strong>${notice.month}</div>
    <div>
      <h3>${notice.title}${notice.badge ? `<span class="badge">${notice.badge}</span>` : ""}</h3>
      <p>${notice.text}</p>
    </div>
  </article>`).join("");
  noticeEmpty.hidden = visible.length > 0;
}
noticeSearch.addEventListener("input", renderNotices);
noticeFilter.addEventListener("change", renderNotices);
renderNotices();

document.getElementById("miniNotice").innerHTML = NOTICES.slice(0, 3).map((notice) => `
  <li><strong>${notice.title}</strong><small>${notice.day} ${notice.month}</small></li>`).join("");

/* ---------- Teachers: render and search ---------- */
const teacherSearch = document.getElementById("teacherSearch");
const teacherEmpty = document.getElementById("teacherEmpty");

function renderTeachers() {
  const query = teacherSearch.value.trim().toLowerCase();
  const visible = TEACHERS.filter((teacher) => !query ||
    teacher.name.toLowerCase().includes(query) ||
    teacher.role.toLowerCase().includes(query) ||
    teacher.subject.toLowerCase().includes(query));
  document.getElementById("teacherGrid").innerHTML = visible.map((teacher) => {
    const initials = teacher.name.replace(/^(Md\.|Engr\.)\s*/, "").split(" ")
      .slice(0, 2).map((word) => word[0]).join("");
    return `
  <article class="teacher">
    <div class="avatar" style="background:${teacher.color}">${initials}</div>
    <h3>${teacher.name}</h3>
    <p><strong>${teacher.role}</strong></p>
    <p>${teacher.subject}</p>
  </article>`;
  }).join("");
  teacherEmpty.hidden = visible.length > 0;
}
teacherSearch.addEventListener("input", renderTeachers);
renderTeachers();

/* ---------- Admission form ---------- */
const form = document.getElementById("admissionForm");
const formError = document.getElementById("formError");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  setTimeout(() => { toast.hidden = true; }, 4500);
}

/* Inline field validation helpers */
function normalizePhone(raw) {
  let digits = raw.replace(/[\s\-()]/g, "");
  if (digits.startsWith("+880")) digits = "0" + digits.slice(4);
  else if (digits.startsWith("880")) digits = "0" + digits.slice(3);
  return digits;
}
function setFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  error.textContent = message || "";
  error.hidden = !message;
  input.classList.toggle("invalid", Boolean(message));
  input.setAttribute("aria-invalid", message ? "true" : "false");
  return !message;
}
function validateName() {
  const name = document.getElementById("fName").value.trim();
  if (name.length < 3) return setFieldError("fName", "errName", "Please enter the student's full name (at least 3 characters).");
  if (!/^[A-Za-z\u0980-\u09FF .'-]+$/.test(name)) return setFieldError("fName", "errName", "Name should contain letters only, no numbers or symbols.");
  return setFieldError("fName", "errName", "");
}
function validatePhone() {
  const phone = normalizePhone(document.getElementById("fPhone").value.trim());
  if (!/^01[3-9]\d{8}$/.test(phone)) {
    return setFieldError("fPhone", "errPhone", "Enter a valid Bangladeshi mobile number, e.g. 01712345678 or +8801712345678.");
  }
  return setFieldError("fPhone", "errPhone", "");
}
function validateClass() {
  return setFieldError("fClass", "errClass",
    document.getElementById("fClass").value ? "" : "Please select the class you are applying for.");
}
function validateDob() {
  const value = document.getElementById("fDob").value;
  if (!value) return setFieldError("fDob", "errDob", "");
  const dob = new Date(value + "T00:00:00");
  const age = (Date.now() - dob.getTime()) / (365.25 * 24 * 3600 * 1000);
  if (Number.isNaN(age) || age < 3 || age > 25) {
    return setFieldError("fDob", "errDob", "Date of birth looks wrong — student age should be between 3 and 25 years.");
  }
  return setFieldError("fDob", "errDob", "");
}
[["fName", validateName], ["fPhone", validatePhone], ["fClass", validateClass], ["fDob", validateDob]]
  .forEach(([id, check]) => document.getElementById(id).addEventListener("blur", check));

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("fName").value.trim();
  const phone = normalizePhone(document.getElementById("fPhone").value.trim());
  const className = document.getElementById("fClass").value;

  const valid = [validateName(), validatePhone(), validateClass(), validateDob()].every(Boolean);
  if (!valid) {
    formError.textContent = "Please fix the highlighted fields and try again.";
    formError.hidden = false;
    form.querySelector(".invalid")?.focus();
    return;
  }
  formError.hidden = true;

  const application = {
    id: "SA-2027-" + Math.floor(1000 + Math.random() * 9000),
    name, phone, className,
    dob: document.getElementById("fDob").value,
    previousSchool: document.getElementById("fPrev").value.trim(),
    message: document.getElementById("fMsg").value.trim(),
    submittedAt: new Date().toISOString(),
  };
  const saved = JSON.parse(localStorage.getItem("sunriseApplications") || "[]");
  saved.push(application);
  localStorage.setItem("sunriseApplications", JSON.stringify(saved));

  showSuccessSummary(application);
  localStorage.removeItem(DRAFT_KEY);
  draftNote.hidden = true;
  form.reset();
  showToast(`✅ Application received! Your ID is ${application.id}. We will call ${phone} soon.`);
});

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* Admission draft autosave (localStorage) */
const DRAFT_KEY = "sunriseAdmissionDraft";
const DRAFT_FIELDS = ["fName", "fPhone", "fClass", "fDob", "fPrev", "fMsg"];
const draftNote = document.getElementById("draftNote");

function saveDraft() {
  const draft = {};
  DRAFT_FIELDS.forEach((id) => { draft[id] = document.getElementById(id).value; });
  if (Object.values(draft).some((v) => v.trim())) {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    draftNote.hidden = false;
  }
}
function restoreDraft() {
  try {
    const draft = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null");
    if (!draft) return;
    DRAFT_FIELDS.forEach((id) => { if (draft[id]) document.getElementById(id).value = draft[id]; });
    draftNote.hidden = false;
  } catch { /* ignore a corrupted draft */ }
}
DRAFT_FIELDS.forEach((id) => {
  document.getElementById(id).addEventListener("input", saveDraft);
  document.getElementById(id).addEventListener("change", saveDraft);
});
document.getElementById("clearDraft").addEventListener("click", () => {
  localStorage.removeItem(DRAFT_KEY);
  form.reset();
  draftNote.hidden = true;
  showToast("Draft cleared.");
});
restoreDraft();

/* Application success summary */
function showSuccessSummary(application) {
  document.getElementById("sId").textContent = application.id;
  document.getElementById("sName").textContent = application.name;
  document.getElementById("sClass").textContent = application.className;
  document.getElementById("sPhone").textContent = application.phone;
  document.getElementById("sDate").textContent =
    new Date(application.submittedAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
  const box = document.getElementById("successBox");
  box.hidden = false;
  box.scrollIntoView({ behavior: "smooth", block: "center" });
}

/* Print application button */
document.getElementById("printBtn").addEventListener("click", () => window.print());

/* Back to top and active nav highlight */
const backTop = document.getElementById("backTop");
window.addEventListener("scroll", () => { backTop.hidden = window.scrollY < 600; }, { passive: true });
backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const navAnchors = document.querySelectorAll(".nav-links a[href^='#']");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navAnchors.forEach((link) =>
      link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
  });
}, { rootMargin: "-40% 0px -55% 0px" });
["home", "about", "courses", "notice", "teachers", "results", "admission"].forEach((id) => {
  const section = document.getElementById(id);
  if (section) sectionObserver.observe(section);
});

/* AI Assistant chatbot UI */
const chatFab = document.getElementById("chatFab");
const chatPanel = document.getElementById("chatPanel");
const chatMessages = document.getElementById("chatMessages");
const chatInput = document.getElementById("chatInput");
let chatGreeted = false;

function addChatMessage(text, who) {
  const bubble = document.createElement("div");
  bubble.className = "chat-msg " + who;
  bubble.textContent = text;
  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return bubble;
}
/* Chatbot answers built from the live course / notice / teacher data (English + Bangla) */
const CHAT_KNOWLEDGE = [
  { keys: ["fee", "fees", "tuition", "cost", "price", "বেতন", "ফি", "খরচ", "টাকা"],
    answer: () => "Monthly tuition (2027):\n" +
      COURSES.filter((c) => c.level !== "extra").slice(0, 6)
        .map((c) => "• " + c.title + " — " + c.fee).join("\n") +
      "\nSibling discount 20%, merit scholarship available." },
  { keys: ["admission", "apply", "enrol", "enroll", "join", "ভর্তি", "আবেদন"],
    answer: () => "Admission for Session 2027 is open (Play Group to Class 9 and HSC 1st Year).\n" +
      "1) Fill the online form in the Admission section\n2) Attend a short assessment\n" +
      "3) Confirm the seat with the admission fee.\nOffice: Sat–Thu, 9 AM – 3 PM." },
  { keys: ["course", "class", "subject", "program", "কোর্স", "ক্লাস", "বিষয়"],
    answer: () => "We offer " + COURSES.length + " programmes:\n" +
      COURSES.map((c) => c.icon + " " + c.title + " (" + c.fee + ")").join("\n") +
      "\nUse the Courses section search to filter by level." },
  { keys: ["notice", "news", "event", "sports", "fair", "নোটিশ", "খবর", "অনুষ্ঠান"],
    answer: () => "Latest notices:\n" +
      NOTICES.slice(0, 3).map((n) => "📌 " + n.title + " — " + n.day + " " + n.month).join("\n") +
      "\nSee the Notice Board section for details." },
  { keys: ["teacher", "faculty", "principal", "শিক্ষক", "প্রধান"],
    answer: () => "Our faculty has 145 teachers. A few of them:\n" +
      TEACHERS.slice(0, 4).map((t) => "• " + t.name + " — " + t.role).join("\n") +
      "\nSearch all teachers in the Teachers section." },
  { keys: ["result", "gpa", "pass", "রেজাল্ট", "ফলাফল"],
    answer: () => "Board results 2026: SSC pass rate 98% with 67 GPA-5, HSC pass rate 96% with 41 GPA-5. " +
      "Full table is in the Results section. 🏆" },
  { keys: ["where", "location", "address", "campus", "ঠিকানা", "কোথায়", "অবস্থান"],
    answer: () => "📍 Sunrise Academy, Bank Colony, Savar, Dhaka-1340. " +
      "Bus service is available on Savar, Ashulia and Dhamrai routes." },
  { keys: ["time", "open", "hour", "when", "সময়", "কখন", "খোলা"],
    answer: () => "🕘 School hours: Saturday to Thursday, 8:00 AM – 4:00 PM. " +
      "Admission office: 9 AM – 3 PM. New session classes begin 5 January 2027." },
  { keys: ["contact", "phone", "call", "email", "যোগাযোগ", "ফোন", "নম্বর"],
    answer: () => "📞 +880 1700-000000\n✉️ info@sunriseacademy.edu.bd\nSat–Thu, 8 AM – 4 PM." },
  { keys: ["bus", "transport", "বাস", "যাতায়াত"],
    answer: () => "🚌 Yes, our own buses run on Savar, Ashulia and Dhamrai routes with trained attendants. " +
      "Ask the office for your route and transport fee." },
  { keys: ["hello", "hi", "assalamu", "salam", "হ্যালো", "আসসালামু"],
    answer: () => "Wa Alaikum Assalam! 👋 How can I help — admission, fees, courses, notices or teachers?" },
  { keys: ["thank", "ধন্যবাদ"],
    answer: () => "You are most welcome! 😊 Anything else about Sunrise Academy?" },
];

function botReply(text) {
  const q = text.toLowerCase();
  // Direct course match, e.g. "HSC Science fee?"
  const course = COURSES.find((c) =>
    q.includes(c.title.toLowerCase().replace(/\s*\(.*\)/, "")) && c.title.length > 6);
  const hit = CHAT_KNOWLEDGE.find((item) => item.keys.some((k) => q.includes(k)));
  if (course && /fee|tuition|cost|বেতন|ফি/.test(q)) {
    return course.icon + " " + course.title + " — " + course.fee + " per month.\n" + course.desc;
  }
  if (hit) return hit.answer();
  if (course) return course.icon + " " + course.title + " (" + course.fee + ")\n" + course.desc;
  return "Sorry, I could not find that. Try asking about admission, fees, courses, notices, teachers, results or location — " +
    "or call our office: +880 1700-000000 (Sat–Thu, 8 AM – 4 PM).";
}
function askChat(text) {
  const question = text.trim();
  if (!question) return;
  addChatMessage(question, "user");
  const typing = addChatMessage("…", "bot typing");
  setTimeout(() => { typing.textContent = botReply(question); typing.classList.remove("typing"); }, 450);
}
function toggleChat(open) {
  chatPanel.hidden = !open;
  chatFab.setAttribute("aria-expanded", String(open));
  if (open && !chatGreeted) {
    chatGreeted = true;
    addChatMessage("Assalamu Alaikum! 👋 I am the Sunrise Academy AI Assistant. Ask me about admission, fees, courses, notices or teachers — English or বাংলায়।", "bot");
  }
  if (open) chatInput.focus();
}
chatFab.addEventListener("click", () => toggleChat(chatPanel.hidden));
document.getElementById("chatClose").addEventListener("click", () => toggleChat(false));
document.getElementById("chatForm").addEventListener("submit", (e) => {
  e.preventDefault();
  askChat(chatInput.value);
  chatInput.value = "";
});
document.getElementById("chatQuick").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-q]");
  if (btn) askChat(btn.dataset.q);
});
