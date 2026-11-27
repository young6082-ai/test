/* =========================================================
   공사 후기 — 카드 목록, 필터, 상세 팝업
   데이터: data/reviews.js (window.REVIEWS, window.REVIEW_TYPES)
   랜딩 페이지에서도 카드/팝업 함수를 같이 씁니다.
   ========================================================= */

function reviewSeed(r) {
  return REVIEWS.indexOf(r);
}

/** 목록 카드 HTML (사진 → 제목 → 메타) */
function reviewCardHTML(r) {
  const seed = reviewSeed(r);
  const cover = r.photos.find((p) => !/before/i.test(p.caption)) || r.photos[0];
  return `
    <a class="card" href="#${r.id}" data-review="${r.id}">
      <div class="card-thumb">
        <img src="${photoSrc(cover, seed, r.type)}" alt="${esc(r.title)}" loading="lazy" />
        <span class="card-badge">${esc(r.type)}</span>
        <span class="card-photos">사진 ${r.photos.length}장</span>
      </div>
      <h3 class="card-title">${esc(r.title)}</h3>
      <p class="card-meta">${esc(r.region)}<span class="dot"></span>${r.area}평<span class="dot"></span>${r.weeks}주<span class="dot"></span>${fmtDate(r.completed)} 완공</p>
    </a>`;
}

/** 상세 팝업 */
function openReview(id) {
  const r = REVIEWS.find((x) => x.id === id);
  if (!r) return;
  const seed = reviewSeed(r);
  const srcs = r.photos.map((p) => photoSrc(p, seed, r.type));
  const m = openModal(`
    <div class="gallery-main">
      <img id="g-main" src="${srcs[0]}" alt="" />
      <span class="gallery-cap" id="g-cap">${esc(r.photos[0].caption)}</span>
    </div>
    <div class="gallery-thumbs">
      ${srcs.map((s, i) => `<button class="${i === 0 ? "active" : ""}" data-i="${i}"><img src="${s}" alt="" /></button>`).join("")}
    </div>
    <div class="modal-body">
      <span class="tag accent">${esc(r.type)}</span>
      <h2 style="margin-top:10px;font-size:24px">${esc(r.title)}</h2>
      <p style="margin-top:6px;color:var(--muted)">${esc(r.summary)}</p>
      <dl class="info-table">
        <div><dt>지역</dt><dd>${esc(r.region)}</dd></div>
        <div><dt>면적</dt><dd>${r.area}평</dd></div>
        <div><dt>공사 기간</dt><dd>${r.weeks}주</dd></div>
        <div><dt>완공일</dt><dd>${fmtDate(r.completed)}</dd></div>
      </dl>
      <div class="quote">${esc(r.review)}</div>
      <p class="quote-by"><span class="stars">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</span> · ${esc(r.customer)}</p>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:18px">${r.tags.map((t) => `<span class="tag">#${esc(t)}</span>`).join("")}</div>
    </div>`);
  m.querySelector(".gallery-thumbs").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const i = +b.dataset.i;
    $("#g-main", m).src = srcs[i];
    $("#g-cap", m).textContent = r.photos[i].caption;
    $$(".gallery-thumbs button", m).forEach((x) => x.classList.toggle("active", x === b));
  });
}

// 어느 페이지든 후기 카드를 누르면 팝업
document.addEventListener("click", (e) => {
  const card = e.target.closest("[data-review]");
  if (!card) return;
  e.preventDefault();
  openReview(card.dataset.review);
});

/* ---------- 후기 페이지 전용 ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const grid = $("#review-grid");
  if (!grid) return;

  const params = new URLSearchParams(location.search);
  const state = {
    type: params.get("type") || "전체",
    q: params.get("q") || "",
    sort: "latest",
  };

  function renderChips() {
    const counts = { 전체: REVIEWS.length };
    REVIEWS.forEach((r) => (counts[r.type] = (counts[r.type] || 0) + 1));
    $("#chips").innerHTML = ["전체", ...REVIEW_TYPES]
      .map((t) => `<button class="chip ${t === state.type ? "active" : ""}" data-type="${t}">${t}<span class="count">${counts[t] || 0}</span></button>`)
      .join("");
  }

  function render() {
    const q = state.q.trim().toLowerCase();
    let list = REVIEWS.filter(
      (r) =>
        (state.type === "전체" || r.type === state.type) &&
        (!q || [r.title, r.region, r.summary, ...r.tags].join(" ").toLowerCase().includes(q))
    );
    if (state.sort === "latest") list.sort((a, b) => b.completed.localeCompare(a.completed));
    if (state.sort === "area") list.sort((a, b) => b.area - a.area);
    if (state.sort === "rating") list.sort((a, b) => b.rating - a.rating);

    $("#result-count").textContent = `${list.length}개의 시공 사례${q ? ` · "${state.q}" 검색 결과` : ""}`;
    grid.innerHTML = list.length ? list.map(reviewCardHTML).join("") : `<p class="empty">조건에 맞는 후기가 없습니다.</p>`;
    renderChips();
  }

  $("#chips").addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    state.type = b.dataset.type;
    render();
  });
  $("#sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    render();
  });
  document.addEventListener("site:search", (e) => {
    state.q = e.detail;
    render();
  });

  render();
  if (location.hash) openReview(location.hash.slice(1));
});
