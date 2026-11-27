/* =========================================================
   공통 스크립트 — 헤더, 사이드바, 다크모드, 모달, 이미지 자리표시
   각 페이지 <body data-page="home|reviews|schedule"> 로 현재 위치를 구분합니다.
   ========================================================= */

// 화면 깜빡임 방지: 저장된 테마를 가장 먼저 적용
(function () {
  const saved = localStorage.getItem("theme");
  if (saved) document.documentElement.dataset.theme = saved;
})();

const SITE = {
  name: "조이컴퍼니",
  en: "JOY COMPANY",
  tel: "02-000-0000",
};

const NAV = [
  { id: "home", label: "소개", href: "index.html" },
  { id: "reviews", label: "공사 후기", href: "reviews.html" },
  { id: "schedule", label: "공사 일정", href: "schedule.html" },
];

const SIDE_MENU = [
  {
    group: "시공 사례",
    icon: "M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6",
    items: [
      { id: "reviews", label: "공사 후기", href: "reviews.html" },
      { id: "schedule", label: "공사 일정", href: "schedule.html" },
    ],
  },
  {
    group: SITE.name,
    icon: "M12 2a10 10 0 100 20 10 10 0 000-20zM12 8v4M12 16h.01",
    items: [
      { id: "home", label: "회사 소개", href: "index.html" },
      { label: "시공 분야", href: "index.html#s2" },
      { label: "공사 과정", href: "index.html#s3" },
      { label: "상담 신청", href: "index.html#s5" },
    ],
  },
];

/* ---------- 작은 유틸 ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const svgIcon = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;

/** "2026-11-28" → Date (로컬 시간 기준) */
function parseDate(s) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}
const WEEK = ["일", "월", "화", "수", "목", "금", "토"];
function fmtDate(s, withDay = false) {
  const d = typeof s === "string" ? parseDate(s) : s;
  const base = `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()}`;
  return withDay ? `${base} (${WEEK[d.getDay()]})` : base;
}
function todayDate() {
  const n = new Date();
  return new Date(n.getFullYear(), n.getMonth(), n.getDate());
}

/**
 * 사진 자리표시 이미지 (SVG). 실제 사진이 생기면 데이터의 src 에 경로만 넣으면 됩니다.
 * @param {number} seed  색 조합 선택용 숫자
 * @param {string} label 이미지 위에 표시할 글자
 * @param {"after"|"before"} variant before 는 회색조 + 공사 전 느낌
 */
function placeholderImg(seed = 0, label = "", variant = "after") {
  const palettes = [
    ["#ece4d8", "#b89c7a", "#6f5b45"],
    ["#e1e8ec", "#8fa6b4", "#3f5563"],
    ["#ebe6f0", "#a897c2", "#5a4a75"],
    ["#e4ece1", "#97b08e", "#4b6343"],
    ["#f1e6dc", "#cc9a7c", "#7a4a33"],
    ["#e9e9e7", "#a7a7a2", "#4d4d49"],
  ];
  let [wall, floor, deep] = palettes[seed % palettes.length];
  if (variant === "before") [wall, floor, deep] = ["#d9d7d2", "#9d978c", "#5f5a52"];
  const shapes = seed % 3;
  const furniture =
    variant === "before"
      ? `<rect x="470" y="300" width="150" height="120" fill="${deep}" opacity=".35"/><path d="M120 120 l60 30 M500 90 l-40 50" stroke="${deep}" stroke-width="4" opacity=".4"/>`
      : shapes === 0
      ? `<rect x="420" y="330" width="260" height="70" rx="14" fill="${deep}"/><rect x="430" y="300" width="240" height="50" rx="14" fill="${floor}"/><circle cx="210" cy="250" r="34" fill="${floor}" opacity=".7"/>`
      : shapes === 1
      ? `<rect x="80" y="250" width="320" height="160" fill="${deep}"/><rect x="80" y="230" width="320" height="24" fill="${floor}"/><rect x="560" y="150" width="120" height="260" fill="${floor}" opacity=".8"/>`
      : `<rect x="480" y="210" width="190" height="200" rx="8" fill="#fff" opacity=".85"/><rect x="500" y="230" width="150" height="90" rx="6" fill="${floor}" opacity=".5"/><rect x="110" y="280" width="200" height="130" rx="10" fill="${deep}" opacity=".8"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
    <rect width="800" height="600" fill="${wall}"/>
    <polygon points="0,420 800,420 800,600 0,600" fill="${floor}"/>
    <rect x="270" y="80" width="200" height="200" fill="#fff" opacity=".55"/>
    <line x1="370" y1="80" x2="370" y2="280" stroke="${wall}" stroke-width="6"/>
    ${furniture}
    <text x="32" y="566" font-family="sans-serif" font-size="26" font-weight="700" fill="${deep}" opacity=".8">${esc(label)}</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
/** 사진 객체 → src. src 가 비어 있으면 자리표시 이미지 */
function photoSrc(photo, seed, fallbackLabel) {
  if (photo && photo.src) return photo.src;
  const isBefore = photo && /before/i.test(photo.caption || "");
  return placeholderImg(seed, (photo && photo.caption) || fallbackLabel, isBefore ? "before" : "after");
}

/* ---------- 헤더 / 사이드바 렌더 ---------- */
const LOGO_SVG = `<svg viewBox="0 0 32 32" fill="none"><rect width="32" height="32" rx="8" fill="currentColor"/><path d="M8 24V14l8-6 8 6v10h-5v-6h-6v6H8z" fill="var(--bg)"/></svg>`;

function renderHeader(page) {
  const el = $("#site-header");
  if (!el) return;
  el.className = "site-header";
  el.innerHTML = `
    <a class="logo" href="index.html">${LOGO_SVG}<span>${SITE.en}</span></a>
    <nav class="main-nav">
      ${NAV.map((n) => `<a href="${n.href}" class="${n.id === page ? "active" : ""}">${n.label}</a>`).join("")}
    </nav>
    <div class="header-right">
      <label class="search">
        ${svgIcon("M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.3-4.3")}
        <input id="global-search" type="search" placeholder="시공 사례를 검색하세요" />
      </label>
      <button class="icon-btn" id="theme-toggle" title="다크 모드 전환" aria-label="다크 모드 전환"></button>
    </div>`;

  // 검색: 후기 페이지면 즉시 필터, 그 외 페이지는 Enter 시 후기 페이지로 이동
  const input = $("#global-search");
  const q = new URLSearchParams(location.search).get("q");
  if (q) input.value = q;
  input.addEventListener("input", () => document.dispatchEvent(new CustomEvent("site:search", { detail: input.value })));
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && page !== "reviews") location.href = "reviews.html?q=" + encodeURIComponent(input.value);
  });

  const btn = $("#theme-toggle");
  const paint = () => {
    const dark = document.documentElement.dataset.theme === "dark";
    btn.innerHTML = dark
      ? svgIcon("M12 3v2M12 19v2M5 5l1.5 1.5M17.5 17.5L19 19M3 12h2M19 12h2M5 19l1.5-1.5M17.5 6.5L19 5M12 16a4 4 0 100-8 4 4 0 000 8z")
      : svgIcon("M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z");
  };
  paint();
  btn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    paint();
  });
}

function renderSidebar(page) {
  const el = $("#sidebar");
  if (!el) return;
  el.innerHTML = `
    <button class="side-toggle" id="side-toggle" title="메뉴 접기">${svgIcon("M4 4h16v16H4zM9 4v16")}</button>
    ${SIDE_MENU.map(
      (g) => `
      <div class="side-group">
        <div class="side-group-title">${svgIcon(g.icon).replace("<svg", '<svg width="16" height="16"')}${esc(g.group)}</div>
        ${g.items.map((i) => `<a href="${i.href}" class="${i.id && i.id === page ? "active" : ""}">${esc(i.label)}</a>`).join("")}
      </div>`
    ).join("")}`;
  const layout = el.closest(".layout");
  if (localStorage.getItem("sideClosed") === "1") layout.classList.add("side-closed");
  $("#side-toggle").addEventListener("click", () => {
    layout.classList.toggle("side-closed");
    localStorage.setItem("sideClosed", layout.classList.contains("side-closed") ? "1" : "0");
  });
}

function renderFooter() {
  const el = $("#site-footer");
  if (!el) return;
  el.className = "site-footer";
  el.innerHTML = `© ${new Date().getFullYear()} ${SITE.name} (${SITE.en}) · 상담 ${SITE.tel} · 이 페이지의 데이터는 예시입니다.`;
}

/* ---------- 모달 ---------- */
function openModal(html) {
  closeModal();
  const wrap = document.createElement("div");
  wrap.className = "modal-backdrop";
  wrap.innerHTML = `<div class="modal" role="dialog" aria-modal="true">
      <button class="icon-btn modal-close" aria-label="닫기">${svgIcon("M6 6l12 12M18 6L6 18")}</button>
      ${html}
    </div>`;
  document.body.appendChild(wrap);
  document.body.style.overflow = "hidden";
  void wrap.offsetWidth; // 강제 리플로우 → 페이드인 전환이 바로 적용됨
  wrap.classList.add("show");
  wrap.addEventListener("click", (e) => {
    if (e.target === wrap || e.target.closest(".modal-close")) closeModal();
  });
  return wrap;
}
function closeModal() {
  const m = $(".modal-backdrop");
  if (m) m.remove();
  document.body.style.overflow = "";
}
document.addEventListener("keydown", (e) => e.key === "Escape" && closeModal());

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  renderHeader(page);
  renderSidebar(page);
  renderFooter();
});
