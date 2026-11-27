/* =========================================================
   공사 일정 — 월 달력(여러 날에 걸친 막대), 현황 카드, 상세 팝업
   데이터: data/schedule.js (window.SCHEDULE)
   ========================================================= */

const STATUS = {
  ing: { label: "진행중", color: "var(--st-ing)" },
  plan: { label: "예정", color: "var(--st-plan)" },
  done: { label: "완료", color: "var(--st-done)" },
};
const DAY = 86400000;
const MAX_LANES = 3; // 한 주에 보여줄 막대 줄 수 (넘치면 "+n건")

const TODAY = todayDate();
const projects = SCHEDULE.map((p, i) => {
  const s = parseDate(p.start), e = parseDate(p.end);
  const status = TODAY < s ? "plan" : TODAY > e ? "done" : "ing";
  const total = Math.round((e - s) / DAY) + 1;
  const passed = Math.min(total, Math.max(0, Math.round((TODAY - s) / DAY) + 1));
  return { ...p, s, e, status, total, passed, progress: status === "plan" ? 0 : passed / total, seed: i };
});

const state = {
  year: TODAY.getFullYear(),
  month: TODAY.getMonth(),
  show: { ing: true, plan: true, done: false }, // 완료 공사는 기본으로 숨김
};
const visible = () => projects.filter((p) => state.show[p.status]);

/* ---------- 달력 ---------- */
function renderCalendar() {
  $("#cal-title").textContent = `${state.year}년 ${state.month + 1}월`;
  const first = new Date(state.year, state.month, 1);
  const last = new Date(state.year, state.month + 1, 0);
  let cursor = new Date(first.getTime() - first.getDay() * DAY);
  const weeks = [];
  while (cursor <= last) {
    weeks.push(new Date(cursor));
    cursor = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + 7);
  }

  const list = visible();
  $("#cal-body").innerHTML = weeks
    .map((ws) => {
      const we = new Date(ws.getFullYear(), ws.getMonth(), ws.getDate() + 6);

      // 날짜 칸
      let html = "";
      for (let i = 0; i < 7; i++) {
        const d = new Date(ws.getFullYear(), ws.getMonth(), ws.getDate() + i);
        const cls = ["cal-day", i === 0 ? "sun" : i === 6 ? "sat" : "", d.getMonth() !== state.month ? "other" : "", +d === +TODAY ? "today" : ""].join(" ");
        html += `<div class="${cls}" style="grid-column:${i + 1}"><span>${d.getDate()}</span></div>`;
      }

      // 이번 주에 걸친 공사 → 겹치지 않게 줄(lane) 배정
      const segs = list
        .filter((p) => p.s <= we && p.e >= ws)
        .sort((a, b) => a.s - b.s || b.e - a.e)
        .map((p) => ({
          p,
          from: Math.max(0, Math.round((p.s - ws) / DAY)),
          to: Math.min(6, Math.round((p.e - ws) / DAY)),
        }));
      const laneEnds = [];
      const hidden = Array(7).fill(0);
      segs.forEach((g) => {
        let lane = laneEnds.findIndex((end) => end < g.from);
        if (lane === -1) lane = laneEnds.length;
        laneEnds[lane] = g.to;
        if (lane >= MAX_LANES) {
          for (let d = g.from; d <= g.to; d++) hidden[d]++;
          return;
        }
        const cls = ["bar", "st-" + g.p.status, g.p.s < ws ? "cont-l" : "", g.p.e > we ? "cont-r" : ""].join(" ");
        html += `<button class="${cls}" data-id="${g.p.id}" title="${esc(g.p.name)}"
          style="grid-column:${g.from + 1}/${g.to + 2};grid-row:${lane + 2};--c:${STATUS[g.p.status].color}">${esc(g.p.name)}</button>`;
      });
      hidden.forEach((n, i) => {
        if (n) {
          const d = new Date(ws.getFullYear(), ws.getMonth(), ws.getDate() + i);
          html += `<button class="more-cell" style="grid-column:${i + 1}" data-day="${+d}">+${n}건</button>`;
        }
      });
      return `<div class="cal-week">${html}</div>`;
    })
    .join("");
}

/* ---------- 요약 + 카드 목록 ---------- */
function dLabel(p) {
  if (p.status === "plan") return `D-${Math.round((p.s - TODAY) / DAY)}`;
  if (p.status === "ing") return `진행 ${p.passed}일째`;
  return "완료";
}

function projCardHTML(p) {
  return `
    <article class="proj">
      <div class="proj-top">
        <img src="${placeholderImg(p.seed, "", p.status === "done" ? "after" : "before")}" alt="" />
        <span class="dday">${dLabel(p)}</span>
        <span class="st"><span class="st-dot" style="background:${STATUS[p.status].color}"></span>${STATUS[p.status].label} · ${esc(p.type)}</span>
        <h3>${esc(p.name)}</h3>
      </div>
      <div class="proj-body">
        <div class="proj-date"><strong>${p.s.getMonth() + 1}.${p.s.getDate()} – ${p.e.getMonth() + 1}.${p.e.getDate()}</strong><span>${p.total}일</span></div>
        <p class="proj-meta">${esc(p.region)} · 담당 ${esc(p.manager)}</p>
        ${
          p.status === "ing"
            ? `<div class="progress-label"><span>공정률</span><span>${Math.round(p.progress * 100)}%</span></div><div class="progress"><i style="width:${p.progress * 100}%"></i></div>`
            : ""
        }
        <button class="btn sm primary" data-id="${p.id}" style="margin-top:10px">상세 보기</button>
      </div>
    </article>`;
}

function renderList() {
  const thisMonth = (d) => d.getFullYear() === TODAY.getFullYear() && d.getMonth() === TODAY.getMonth();
  $("#stat-ing").textContent = projects.filter((p) => p.status === "ing").length;
  $("#stat-plan").textContent = projects.filter((p) => p.status === "plan").length;
  $("#stat-done").textContent = projects.filter((p) => p.status === "done" && thisMonth(p.e)).length;

  const order = { ing: 0, plan: 1, done: 2 };
  const list = visible().sort((a, b) => order[a.status] - order[b.status] || (a.status === "done" ? b.e - a.e : a.s - b.s));
  $("#list-count").textContent = list.length;
  $("#proj-grid").innerHTML = list.length ? list.map(projCardHTML).join("") : `<p class="empty">표시할 공사가 없습니다.</p>`;
}

/* ---------- 상세 팝업 ---------- */
function openProject(id) {
  const p = projects.find((x) => x.id === id);
  if (!p) return;
  const phases = p.phases || [];
  const nowIdx = p.status === "done" ? phases.length : p.status === "plan" ? -1 : Math.min(phases.length - 1, Math.floor(p.progress * phases.length));
  openModal(`
    <div class="gallery-main" style="aspect-ratio:16/7">
      <img src="${placeholderImg(p.seed, "", p.status === "done" ? "after" : "before")}" alt="" />
      <span class="gallery-cap">${STATUS[p.status].label} · ${dLabel(p)}</span>
    </div>
    <div class="modal-body">
      <span class="tag accent">${esc(p.type)}</span>
      <h2 style="margin-top:10px;font-size:24px">${esc(p.name)}</h2>
      <dl class="info-table">
        <div><dt>기간</dt><dd>${fmtDate(p.s, true)} – ${fmtDate(p.e, true)}</dd></div>
        <div><dt>총 공사일</dt><dd>${p.total}일</dd></div>
        <div><dt>지역</dt><dd>${esc(p.region)}</dd></div>
        <div><dt>담당</dt><dd>${esc(p.manager)}</dd></div>
      </dl>
      ${
        p.status === "ing"
          ? `<div class="progress-label"><span>공정률</span><span>${Math.round(p.progress * 100)}%</span></div><div class="progress"><i style="width:${p.progress * 100}%"></i></div>`
          : ""
      }
      ${phases.length ? `<p style="margin-top:22px;font-weight:700">공정 순서</p>
        <ol class="phases">${phases.map((ph, i) => `<li class="${i < nowIdx ? "done" : i === nowIdx ? "now" : ""}">${i + 1}. ${esc(ph)}</li>`).join("")}</ol>` : ""}
      <p style="margin-top:22px;font-size:13px;color:var(--muted)">공사 중 소음 관련 문의는 담당자에게 연락 주세요. (${SITE.tel})</p>
    </div>`);
}

function openDay(ts) {
  const d = new Date(+ts);
  const list = visible().filter((p) => p.s <= d && p.e >= d);
  openModal(`<div class="modal-body">
    <h2 style="font-size:22px">${fmtDate(d, true)} 공사 ${list.length}건</h2>
    <div style="display:flex;flex-direction:column;gap:8px;margin-top:18px">
      ${list.map((p) => `<button class="bar st-${p.status}" data-id="${p.id}" style="--c:${STATUS[p.status].color};margin:0;line-height:34px">${esc(p.name)}</button>`).join("")}
    </div></div>`);
}

/* ---------- 이벤트 ---------- */
function renderAll() {
  renderCalendar();
  renderList();
}

document.addEventListener("DOMContentLoaded", () => {
  $("#cal-filters").innerHTML = Object.entries(STATUS)
    .map(([k, v]) => `<label><input type="checkbox" data-st="${k}" ${state.show[k] ? "checked" : ""} /><i style="background:${v.color}"></i>${v.label}</label>`)
    .join("");

  $("#prev").addEventListener("click", () => {
    state.month--;
    if (state.month < 0) { state.month = 11; state.year--; }
    renderCalendar();
  });
  $("#next").addEventListener("click", () => {
    state.month++;
    if (state.month > 11) { state.month = 0; state.year++; }
    renderCalendar();
  });
  $("#today").addEventListener("click", () => {
    state.year = TODAY.getFullYear();
    state.month = TODAY.getMonth();
    renderCalendar();
  });
  $("#cal-filters").addEventListener("change", (e) => {
    state.show[e.target.dataset.st] = e.target.checked;
    renderAll();
  });
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-id], [data-day]");
    if (!t) return;
    if (t.dataset.day) openDay(t.dataset.day);
    else openProject(t.dataset.id);
  });

  renderAll();
});
