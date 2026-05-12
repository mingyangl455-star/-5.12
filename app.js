const SYSTEM_TAGS = [
  "耐心教学",
  "英语地道",
  "口语清晰",
  "发音标准",
  "会纠错",
  "聊天轻松",
  "时间守时",
  "准备充分",
  "文化科普",
  "鼓励型语伴",
];

/** 个人档案中最多对外展示的评价条数 */
const MAX_VISIBLE_REVIEWS = 3;
const GIVEN_PAGE_SIZE = 10;
const RECEIVED_PAGE_SIZE = 5;

// 好友（示例数据）：可评价条件 eligible=true
const friends = [
  {
    id: "f-1",
    name: "Arzu",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arzu",
    eligible: true,
  },
  {
    id: "f-2",
    name: "Nina",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nina",
    eligible: true,
  },
  {
    id: "f-3",
    name: "Ken",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ken",
    eligible: false,
  },
];

// 我对别人的评价（示例数据）
const givenReviews = [
  {
    id: "g-1",
    createdAt: 200001,
    targetId: "f-1",
    targetName: "Arzu",
    targetAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arzu",
    tags: ["聊天轻松", "口语清晰"],
    comment: "很友好，很愿意耐心听我讲完，会用更自然的表达带我复述一遍。",
  },
  {
    id: "g-2",
    createdAt: 200002,
    targetId: "f-4",
    targetName: "Nina",
    targetAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nina",
    tags: ["耐心教学", "英语地道"],
    comment: "她会用很慢的速度重复句子，直到我能完整复述，真的很耐心。",
  },
  {
    id: "g-3",
    createdAt: 200003,
    targetId: "f-5",
    targetName: "Ken",
    targetAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ken",
    tags: ["发音标准", "会纠错"],
    comment: "纠正了我好几个发错的音，还教我怎么正确咬字。",
  },
  {
    id: "g-4",
    createdAt: 200004,
    targetId: "f-6",
    targetName: "Lisa",
    targetAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa",
    tags: ["鼓励型语伴", "聊天轻松"],
    comment: "每次聊完都觉得心情很好，她会用很多可爱的表情和语气词。",
  },
  {
    id: "g-5",
    createdAt: 200005,
    targetId: "f-7",
    targetName: "Mark",
    targetAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mark",
    tags: ["准备充分", "文化科普"],
    comment: "提前发了三页话题提纲，还准备了当地节日的视频链接。",
  },
  {
    id: "g-6",
    createdAt: 200006,
    targetId: "f-8",
    targetName: "Eva",
    targetAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Eva",
    tags: ["时间守时", "口语清晰"],
    comment: "每次都是准时上线，说话语速适中，很容易跟上。",
  },
  {
    id: "g-7",
    createdAt: 200007,
    targetId: "f-9",
    targetName: "Jin",
    targetAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jin",
    tags: ["会纠错", "耐心教学"],
    comment: "会把我说的每句话都记下来，最后统一帮我纠正语法错误。",
  },
  {
    id: "g-8",
    createdAt: 200008,
    targetId: "f-10",
    targetName: "Mia",
    targetAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mia",
    tags: ["聊天轻松", "鼓励型语伴"],
    comment: "我说错的时候她从来不打断，等我说完再温柔地纠正。",
  },
  {
    id: "g-9",
    createdAt: 200009,
    targetId: "f-11",
    targetName: "Ryan",
    targetAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ryan",
    tags: ["英语地道", "准备充分"],
    comment: "教了我很多地道的俚语和口头禅，还准备了练习对话。",
  },
  {
    id: "g-10",
    createdAt: 200010,
    targetId: "f-12",
    targetName: "Sunny",
    targetAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sunny",
    tags: ["口语清晰", "时间守时"],
    comment: "发音非常清晰，而且会放慢速度配合我的听力水平。",
  },
  {
    id: "g-11",
    createdAt: 200011,
    targetId: "f-13",
    targetName: "Tom",
    targetAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Tom2",
    tags: ["文化科普", "聊天轻松"],
    comment: "喜欢讲他国家的历史故事，听着听着就学到了很多新词汇。",
  },
  {
    id: "g-12",
    createdAt: 200012,
    targetId: "f-14",
    targetName: "Luna",
    targetAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Luna",
    tags: ["鼓励型语伴", "耐心教学"],
    comment: "我紧张到说不出话的时候，她会给我发语音鼓励我。",
  },
];

let manageActiveTab = "received"; // received | given
let givenPage = 1;
let publicPage = 1;
let otherPage = 1;
let givenDraftTarget = null; // {id,name,avatar}
let pendingVisibleId = null;

const reviews = [
  {
    id: "seed-1",
    addedAt: 100001,
    visible: true,
    name: "小安",
    role: "语伴",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=An",
    tags: ["耐心教学", "英语地道", "口语清晰"],
    comment:
      "我很开心在这里遇到这样有耐心的语伴，她人真的很好，大家快找她学语言！",
  },
  {
    id: "seed-2",
    addedAt: 100002,
    visible: false,
    name: "Leo",
    role: "语伴",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Leo",
    tags: ["发音标准", "会纠错", "聊天轻松"],
    comment:
      "每次练口语都像在和朋友聊天，会温柔地纠正我的中式表达，进步很明显。",
  },
  {
    id: "seed-3",
    addedAt: 100003,
    visible: true,
    name: "Mika",
    role: "语伴",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mika",
    tags: ["准备充分", "文化科普", "时间守时"],
    comment:
      "会提前发话题提纲，也会分享当地文化小故事，练语言的同时了解世界。",
  },
  {
    id: "seed-4",
    addedAt: 100004,
    visible: false,
    name: "Sora",
    role: "语伴",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sora",
    tags: ["鼓励型语伴", "口语清晰", "聊天轻松"],
    comment: "很擅长引导开口，紧张的时候也会被她逗笑，练完心情很好。",
  },
  {
    id: "seed-5",
    addedAt: 100005,
    visible: true,
    name: "Chen",
    role: "语伴",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Chen",
    tags: ["会纠错", "英语地道", "时间守时"],
    comment: "纠错很具体，会写出更地道的说法，复盘时特别有用。",
  },
  {
    id: "seed-6",
    addedAt: 100006,
    visible: false,
    name: "Yuki",
    role: "语伴",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Yuki",
    tags: ["文化科普", "耐心教学", "准备充分"],
    comment: "会分享很多日本当地的小习俗和流行语，学习变得很有趣。",
  },
  {
    id: "seed-7",
    addedAt: 100007,
    visible: false,
    name: "Tom",
    role: "语伴",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Tom",
    tags: ["聊天轻松", "时间守时"],
    comment: "聊天氛围很轻松，但偶尔会有点赶时间。",
  },
  {
    id: "seed-8",
    addedAt: 100008,
    visible: false,
    name: "Lina",
    role: "语伴",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lina",
    tags: ["鼓励型语伴", "口语清晰"],
    comment: "每次说完她都会微笑着点头，让人很有信心继续开口。",
  },
  {
    id: "seed-9",
    addedAt: 100009,
    visible: false,
    name: "Max",
    role: "语伴",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Max",
    tags: ["英语地道", "会纠错", "发音标准"],
    comment: "他的英音很纯正，会帮我纠正连读和弱读，收获很大。",
  },
  {
    id: "seed-10",
    addedAt: 100010,
    visible: false,
    name: "Ella",
    role: "语伴",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ella",
    tags: ["聊天轻松", "文化科普"],
    comment: "喜欢聊电影和音乐，聊着聊着就练了一小时口语。",
  },
  {
    id: "seed-11",
    addedAt: 100011,
    visible: false,
    name: "Jun",
    role: "语伴",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jun",
    tags: ["准备充分", "时间守时"],
    comment: "每次都会提前准备好话题卡片，聊得很顺畅。",
  },
  {
    id: "seed-12",
    addedAt: 100012,
    visible: false,
    name: "Amy",
    role: "语伴",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amy",
    tags: ["鼓励型语伴", "耐心教学"],
    comment: "我卡壳的时候她会慢慢引导我，从不催促。",
  },
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function setManageTab(next) {
  manageActiveTab = next;
  const tabReceived = document.getElementById("tab-received");
  const tabGiven = document.getElementById("tab-given");
  const paneReceived = document.getElementById("pane-received");
  const paneGiven = document.getElementById("pane-given");
  if (!tabReceived || !tabGiven || !paneReceived || !paneGiven) return;

  const isReceived = next === "received";
  tabReceived.classList.toggle("is-active", isReceived);
  tabGiven.classList.toggle("is-active", !isReceived);
  tabReceived.setAttribute("aria-selected", isReceived ? "true" : "false");
  tabGiven.setAttribute("aria-selected", !isReceived ? "true" : "false");
  paneReceived.classList.toggle("reviews-pane--active", isReceived);
  paneGiven.classList.toggle("reviews-pane--active", !isReceived);

  // 只在对应 tab 时刷新内容
  if (isReceived) {
    renderReviewsManage();
  } else {
    renderGivenReviews();
  }
}

/** 访客可见：仅 visible，按时间新 → 旧 */
function getPublicOrderedReviews() {
  return [...reviews]
    .filter((r) => r.visible)
    .sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
}

function sortReviewsByTimeDesc(list) {
  return [...list].sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
}

function reviewItemInnerHtml(r) {
  return `
        <div class="review-top">
          <img class="review-avatar" src="${escapeHtml(r.avatar)}" alt="" width="40" height="40" />
          <div class="review-meta">
            <div class="review-name-row">
              <span class="review-name">${escapeHtml(r.name)}</span>
              <span class="review-role">（${escapeHtml(r.role)}）</span>
              <span class="review-thinks-label">${r.peerName ? `我对「${escapeHtml(r.peerName)}」的印象` : "认为我"}</span>
            </div>
            <div class="tags tags--praise">
              ${r.tags.map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
            </div>
          </div>
        </div>
        <p class="review-text">${escapeHtml(r.comment)}</p>`;
}

function reviewItemHtml(r) {
  return `
      <li class="review-item">
        ${reviewItemInnerHtml(r)}
      </li>`;
}

function renderReviews() {
  const list = document.getElementById("review-list");
  if (!list) return;
  const publicOrdered = getPublicOrderedReviews().slice(0, MAX_VISIBLE_REVIEWS);
  list.innerHTML = publicOrdered.map((r) => reviewItemHtml(r)).join("");

  const dots = document.getElementById("review-dots");
  if (!dots) return;

  dots.style.display = publicOrdered.length > 1 ? "" : "none";
  dots.innerHTML = publicOrdered
    .map((_, i) => `<button type="button" class="review-dot" data-dot-index="${i}" aria-label="第 ${i + 1} 张"></button>`)
    .join("");

  const dotEls = Array.from(dots.querySelectorAll(".review-dot"));

  function setActiveDot(idx) {
    dotEls.forEach((d, i) => d.classList.toggle("is-active", i === idx));
  }

  function scrollToIndex(idx) {
    const item = list.children[idx];
    if (!item) return;
    item.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  }

  // 每次渲染都重绑：保证使用最新的 dotEls
  if (list._carouselAbort) list._carouselAbort.abort();
  const ac = new AbortController();
  list._carouselAbort = ac;

  let raf = 0;
  list.addEventListener(
    "scroll",
    () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const w = list.clientWidth || 1;
        const idx = Math.round(list.scrollLeft / w);
        setActiveDot(Math.max(0, Math.min(idx, dotEls.length - 1)));
      });
    },
    { signal: ac.signal }
  );

  dots.addEventListener(
    "click",
    (e) => {
      const btn = e.target.closest("[data-dot-index]");
      if (!(btn instanceof HTMLElement)) return;
      const idx = Number(btn.getAttribute("data-dot-index"));
      if (!Number.isFinite(idx)) return;
      scrollToIndex(idx);
    },
    { signal: ac.signal }
  );

  // 初始激活第 1 个圆点
  setActiveDot(0);
}

function manageRowMenuHtml(r) {
  const id = escapeHtml(r.id);
  const checked = r.visible ? "checked" : "";
  return `
    <div class="review-menu-trigger" data-menu-trigger data-review-id="${id}" aria-label="更多操作" role="button" tabindex="0">⋯</div>
    <div class="review-menu" data-menu-panel data-review-id="${id}">
      <div class="review-menu-item">
        <label class="reviews-manage-toggle">
          <input type="checkbox" data-mg-toggle data-review-id="${id}" ${checked} />
          <span class="toggle-track"><span class="toggle-thumb"></span></span>
          <span>对外展示</span>
        </label>
      </div>
      <button type="button" class="review-menu-item review-menu-delete" data-mg-action="delete" data-review-id="${id}">删除</button>
    </div>`;
}

function manageRowHtml(r) {
  return `
    <li class="review-item review-item--manage" data-review-id="${escapeHtml(r.id)}">
      ${reviewItemInnerHtml(r)}
      ${manageRowMenuHtml(r)}
    </li>`;
}

function renderPagedList(containerId, loadMoreId, rows, page, pageSize) {
  const list = document.getElementById(containerId);
  const moreWrap = document.getElementById(loadMoreId);
  if (!list || !moreWrap) return;

  const end = page * pageSize;
  const slice = rows.slice(0, end);

  list.innerHTML = slice.length
    ? slice.map((r) => manageRowHtml(r)).join("")
    : '<li class="reviews-manage-empty" style="list-style:none">暂无评价</li>';

  const showMore = rows.length > end;
  moreWrap.classList.toggle("is-hidden", !showMore);
  moreWrap.setAttribute("aria-hidden", showMore ? "false" : "true");
}

function renderReviewsManage() {
  const publicRows = sortReviewsByTimeDesc(reviews.filter((r) => r.visible));
  const otherRows = sortReviewsByTimeDesc(reviews.filter((r) => !r.visible));

  renderPagedList("review-list-manage-public", "load-more-public", publicRows, publicPage, RECEIVED_PAGE_SIZE);
  renderPagedList("review-list-manage-other", "load-more-other", otherRows, otherPage, RECEIVED_PAGE_SIZE);
}

function showToast(text) {
  const el = document.getElementById("toast-msg");
  if (!el) return;
  el.textContent = text;
  el.classList.add("is-show");
  setTimeout(() => {
    el.classList.remove("is-show");
  }, 2000);
}

function bindTagPickLimit(wrap) {
  if (!wrap) return;
  wrap.querySelectorAll(".review-tag-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const isOn = btn.classList.contains("is-on");
      if (!isOn) {
        const current = wrap.querySelectorAll(".review-tag-btn.is-on").length;
        if (current >= 3) {
          showToast("标签最多选择三个");
          return;
        }
      }
      btn.classList.toggle("is-on");
    });
  });
}

function renderTagPick() {
  const wrap = document.getElementById("review-tag-pick");
  if (!wrap) return;
  wrap.innerHTML = SYSTEM_TAGS.map(
    (t) =>
      `<button type="button" class="review-tag-btn" data-tag="${escapeHtml(t)}">${escapeHtml(
        t
      )}</button>`
  ).join("");

  bindTagPickLimit(wrap);
}

function showScreen(which) {
  const profile = document.getElementById("screen-profile");
  const chat = document.getElementById("screen-chat");
  const reviewsManage = document.getElementById("screen-reviews-manage");
  const givenScreen = document.getElementById("screen-given-review");
  const visitor = document.getElementById("screen-visitor");
  if (!profile || !chat || !reviewsManage || !givenScreen || !visitor) return;
  profile.classList.toggle("screen--active", which === "profile");
  chat.classList.toggle("screen--active", which === "chat");
  reviewsManage.classList.toggle("screen--active", which === "reviews-manage");
  givenScreen.classList.toggle("screen--active", which === "given-review");
  visitor.classList.toggle("screen--active", which === "visitor");
}

function givenReviewItemHtml(r) {
  return `
    <li class="review-item">
      <div class="review-top">
        <img class="review-avatar" src="${escapeHtml(r.targetAvatar)}" alt="" width="40" height="40" />
        <div class="review-meta">
          <div>
            <span class="review-name">${escapeHtml(r.targetName)}</span>
            <span class="review-role">（我评价的）</span>
          </div>
          <div class="thinks">
            我对 Ta 的印象
            <div class="tags tags--praise">
              ${r.tags.map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
            </div>
          </div>
        </div>
      </div>
      <p class="review-text">${escapeHtml(r.comment)}</p>
    </li>`;
}

function getGivenReviewsPageCount() {
  return Math.max(1, Math.ceil(givenReviews.length / GIVEN_PAGE_SIZE));
}

function renderGivenReviews() {
  const list = document.getElementById("given-review-list");
  const pageEl = document.getElementById("given-page-indicator");
  const btnPrev = document.getElementById("btn-given-prev");
  const btnNext = document.getElementById("btn-given-next");
  if (!list || !pageEl || !btnPrev || !btnNext) return;

  const ordered = [...givenReviews].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  const pageCount = getGivenReviewsPageCount();
  givenPage = Math.min(Math.max(1, givenPage), pageCount);
  const start = (givenPage - 1) * GIVEN_PAGE_SIZE;
  const rows = ordered.slice(start, start + GIVEN_PAGE_SIZE);

  list.innerHTML = rows.length
    ? rows.map((r) => givenReviewItemHtml(r)).join("")
    : '<li class="reviews-manage-empty" style="list-style:none">暂无我发出的评价</li>';

  pageEl.textContent = `第 ${givenPage} / ${pageCount} 页`;
  btnPrev.disabled = givenPage <= 1;
  btnNext.disabled = givenPage >= pageCount;
}

function renderFriendPicker() {
  const wrap = document.getElementById("friend-list");
  if (!wrap) return;
  const eligible = friends.filter((f) => f.eligible);
  wrap.innerHTML = eligible.length
    ? eligible
        .map(
          (f) => `
      <div class="friend-item" role="button" tabindex="0" data-friend-id="${escapeHtml(
        f.id
      )}">
        <img class="friend-avatar" src="${escapeHtml(f.avatar)}" alt="" width="38" height="38" />
        <div class="friend-meta">
          <div class="friend-name">${escapeHtml(f.name)}</div>
          <div class="friend-sub">符合评价条件</div>
        </div>
        <div class="icon-btn" aria-hidden="true">›</div>
      </div>`
        )
        .join("")
    : '<p class="reviews-manage-empty">暂无符合评价条件的好友</p>';
}

function renderGivenTagPick() {
  const wrap = document.getElementById("given-tag-pick");
  if (!wrap) return;
  wrap.innerHTML = SYSTEM_TAGS.map(
    (t) =>
      `<button type="button" class="review-tag-btn" data-tag="${escapeHtml(t)}">${escapeHtml(
        t
      )}</button>`
  ).join("");

  bindTagPickLimit(wrap);
}

function showGivenStep(which) {
  const pick = document.getElementById("given-step-pick");
  const form = document.getElementById("given-step-form");
  if (!pick || !form) return;
  const isPick = which === "pick";
  pick.classList.toggle("is-hidden", !isPick);
  pick.setAttribute("aria-hidden", isPick ? "false" : "true");
  form.classList.toggle("is-hidden", isPick);
  form.setAttribute("aria-hidden", isPick ? "true" : "false");
}

/** 进入「语伴评价」管理页；先关评价浮层，避免残留层挡住底栏导致 👤 点击无效 */
function openReviewsManageScreen(ev) {
  ev?.preventDefault?.();
  closeReviewOverlay();
  renderReviews();
  renderReviewsManage();
  showScreen("reviews-manage");
  document.getElementById("reviews-manage-scroll")?.scrollTo(0, 0);
  setManageTab("received");
}

function openReviewOverlay() {
  const overlay = document.getElementById("review-overlay");
  if (!overlay) return;
  overlay.classList.add("is-open");
  overlay.setAttribute("aria-hidden", "false");
}

function closeReviewOverlay() {
  const overlay = document.getElementById("review-overlay");
  if (!overlay) return;
  overlay.classList.remove("is-open");
  overlay.setAttribute("aria-hidden", "true");
}

function openSwapVisibleOverlay(targetId) {
  pendingVisibleId = targetId;
  const overlay = document.getElementById("swap-visible-overlay");
  const list = document.getElementById("swap-visible-list");
  if (!overlay || !list) return;
  const current = sortReviewsByTimeDesc(reviews.filter((r) => r.visible)).slice(0, MAX_VISIBLE_REVIEWS);
  list.innerHTML = current.length
    ? current
        .map(
          (r) => `
      <li class="review-item" data-swap-out-id="${escapeHtml(r.id)}">
        ${reviewItemInnerHtml(r)}
      </li>`
        )
        .join("")
    : '<li class="reviews-manage-empty" style="list-style:none">暂无可替换项</li>';
  overlay.classList.add("is-open");
  overlay.setAttribute("aria-hidden", "false");
}

function closeSwapVisibleOverlay() {
  const overlay = document.getElementById("swap-visible-overlay");
  if (!overlay) return;
  overlay.classList.remove("is-open");
  overlay.setAttribute("aria-hidden", "true");
  pendingVisibleId = null;
}

function swapVisible(inId, outId) {
  const inRev = reviews.find((r) => r.id === inId);
  const outRev = reviews.find((r) => r.id === outId);
  if (!inRev || !outRev) return;
  outRev.visible = false;
  inRev.visible = true;
}

function resetReviewForm() {
  document.querySelectorAll("#review-tag-pick .review-tag-btn").forEach((b) => {
    b.classList.remove("is-on");
  });
  const ta = document.getElementById("review-comment");
  if (ta) ta.value = "";
}

function getSelectedTags() {
  return Array.from(
    document.querySelectorAll("#review-tag-pick .review-tag-btn.is-on")
  ).map((b) => b.getAttribute("data-tag") || "");
}

function deleteReviewById(id) {
  const idx = reviews.findIndex((r) => r.id === id);
  if (idx === -1) return;
  reviews.splice(idx, 1);
}

document.getElementById("btn-open-chat")?.addEventListener("click", () => {
  showScreen("chat");
  const toast = document.getElementById("review-toast");
  toast?.classList.remove("is-hidden");
  const box = document.getElementById("chat-messages");
  if (box) box.scrollTop = box.scrollHeight;
});

document.getElementById("btn-chat-back")?.addEventListener("click", () => {
  showScreen("profile");
});

document.getElementById("btn-reviews-manage-back")?.addEventListener("click", () => {
  showScreen("profile");
});

document.getElementById("btn-visitor-back")?.addEventListener("click", () => {
  showScreen("profile");
});

document.getElementById("btn-open-visitor")?.addEventListener("click", () => {
  showScreen("visitor");
  document.querySelector("#screen-visitor main.scroll")?.scrollTo(0, 0);
});

document.getElementById("btn-visitor-reviews")?.addEventListener("click", () => {
  openReviewsManageScreen();
});

document.getElementById("tab-received")?.addEventListener("click", () => {
  publicPage = 1;
  otherPage = 1;
  setManageTab("received");
});
document.getElementById("tab-given")?.addEventListener("click", () => setManageTab("given"));

document.getElementById("btn-load-more-public")?.addEventListener("click", () => {
  publicPage += 1;
  renderReviewsManage();
});
document.getElementById("btn-load-more-other")?.addEventListener("click", () => {
  otherPage += 1;
  renderReviewsManage();
});

document.getElementById("btn-given-prev")?.addEventListener("click", () => {
  givenPage = Math.max(1, givenPage - 1);
  renderGivenReviews();
});
document.getElementById("btn-given-next")?.addEventListener("click", () => {
  givenPage = Math.min(getGivenReviewsPageCount(), givenPage + 1);
  renderGivenReviews();
});

function updateGivenScreenSub(title) {
  const sub = document.getElementById("given-screen-sub");
  if (sub) sub.textContent = title;
}

function resetGivenDraft() {
  givenDraftTarget = null;
  const ta = document.getElementById("given-comment");
  if (ta) ta.value = "";
  document
    .querySelectorAll("#given-tag-pick .review-tag-btn")
    .forEach((b) => b.classList.remove("is-on"));
}

function openGivenScreen() {
  resetGivenDraft();
  renderFriendPicker();
  renderGivenTagPick();
  showGivenStep("pick");
  updateGivenScreenSub("选择好友");
  showScreen("given-review");
  document.getElementById("given-screen-scroll")?.scrollTo(0, 0);
}

function closeGivenScreenToManage() {
  showScreen("reviews-manage");
  setManageTab("given");
  document.getElementById("reviews-manage-scroll")?.scrollTo(0, 0);
}

document.getElementById("btn-start-given-review")?.addEventListener("click", () => {
  openGivenScreen();
});

document.getElementById("btn-given-screen-back")?.addEventListener("click", () => {
  // 若在表单步，返回到选好友；否则回设置页（右 tab）
  const pick = document.getElementById("given-step-pick");
  const isPicking = pick && !pick.classList.contains("is-hidden");
  if (!isPicking) {
    showGivenStep("pick");
    updateGivenScreenSub("选择好友");
    document.getElementById("given-screen-scroll")?.scrollTo(0, 0);
    return;
  }
  closeGivenScreenToManage();
});

document.getElementById("friend-list")?.addEventListener("click", (e) => {
  const row = e.target.closest("[data-friend-id]");
  if (!(row instanceof HTMLElement)) return;
  const id = row.getAttribute("data-friend-id");
  if (!id) return;
  const f = friends.find((x) => x.id === id && x.eligible);
  if (!f) return;
  givenDraftTarget = { id: f.id, name: f.name, avatar: f.avatar };
  const nameEl = document.getElementById("given-target-name");
  if (nameEl) nameEl.textContent = f.name;
  showGivenStep("form");
  updateGivenScreenSub("填写评价");
  document.getElementById("given-screen-scroll")?.scrollTo(0, 0);
});

document.getElementById("btn-submit-given-review")?.addEventListener("click", () => {
  const pick = document.getElementById("given-step-pick");
  const isPicking = pick && !pick.classList.contains("is-hidden");
  if (isPicking) {
    alert("请先选择一个好友。");
    return;
  }
  if (!givenDraftTarget) {
    alert("请选择评价对象。");
    return;
  }
  const tags = Array.from(
    document.querySelectorAll("#given-tag-pick .review-tag-btn.is-on")
  )
    .map((b) => b.getAttribute("data-tag") || "")
    .filter(Boolean);
  const ta = document.getElementById("given-comment");
  const comment = (ta?.value || "").trim();
  if (tags.length === 0) {
    alert("请至少选择一个标签。");
    return;
  }
  if (!comment) {
    alert("请填写评语。");
    return;
  }

  const now = Date.now();
  givenReviews.unshift({
    id: `g-${now}`,
    createdAt: now,
    targetId: givenDraftTarget.id,
    targetName: givenDraftTarget.name,
    targetAvatar: givenDraftTarget.avatar,
    tags,
    comment,
  });
  givenPage = 1;
  renderGivenReviews();
  closeGivenScreenToManage();
});

document.getElementById("screen-reviews-manage")?.addEventListener("change", (e) => {
  const input = e.target;
  if (!(input instanceof HTMLInputElement) || !input.matches("[data-mg-toggle]")) return;
  if (manageActiveTab !== "received") return;
  const id = input.getAttribute("data-review-id");
  if (!id) return;
  const rev = reviews.find((r) => r.id === id);
  if (!rev) return;

  if (input.checked) {
    const otherVisible = reviews.filter((r) => r.visible && r.id !== id).length;
    if (otherVisible >= MAX_VISIBLE_REVIEWS) {
      input.checked = false;
      openSwapVisibleOverlay(id);
      return;
    }
    rev.visible = true;
  } else {
    rev.visible = false;
  }
  renderReviews();
  renderReviewsManage();
});

document.getElementById("screen-reviews-manage")?.addEventListener("click", (e) => {
  // 点击 ⋯ 菜单触发器
  const trigger = e.target.closest("[data-menu-trigger]");
  if (trigger instanceof HTMLElement) {
    const id = trigger.getAttribute("data-review-id");
    const panel = document.querySelector(`[data-menu-panel][data-review-id="${id}"]`);
    if (panel) {
      const isOpen = panel.classList.contains("is-open");
      // 先关闭所有菜单
      document.querySelectorAll("[data-menu-panel]").forEach((p) => p.classList.remove("is-open"));
      if (!isOpen) panel.classList.add("is-open");
    }
    return;
  }

  // 点击菜单外区域，关闭所有菜单
  if (!e.target.closest("[data-menu-panel]")) {
    document.querySelectorAll("[data-menu-panel]").forEach((p) => p.classList.remove("is-open"));
  }

  // 删除按钮
  const btn = e.target.closest("[data-mg-action]");
  if (!(btn instanceof HTMLElement)) return;
  const action = btn.getAttribute("data-mg-action");
  const id = btn.getAttribute("data-review-id");
  if (!id || action !== "delete") return;
  if (manageActiveTab !== "received") return;

  if (!confirm("确定删除这条评价？")) return;
  deleteReviewById(id);
  renderReviews();
  renderReviewsManage();
});

document.getElementById("swap-visible-overlay-bg")?.addEventListener("click", () => {
  closeSwapVisibleOverlay();
});
document.getElementById("btn-swap-visible-back")?.addEventListener("click", () => {
  closeSwapVisibleOverlay();
});
document.getElementById("swap-visible-list")?.addEventListener("click", (e) => {
  const item = e.target.closest("[data-swap-out-id]");
  if (!(item instanceof HTMLElement)) return;
  const outId = item.getAttribute("data-swap-out-id");
  if (!outId || !pendingVisibleId) return;
  swapVisible(pendingVisibleId, outId);
  closeSwapVisibleOverlay();
  renderReviews();
  renderReviewsManage();
});

document.getElementById("btn-open-review")?.addEventListener("click", () => {
  resetReviewForm();
  openReviewOverlay();
});

function openGuideOverlay() {
  const overlay = document.getElementById("guide-overlay");
  if (!overlay) return;
  overlay.classList.add("is-open");
  overlay.setAttribute("aria-hidden", "false");
}

function closeGuideOverlay() {
  const overlay = document.getElementById("guide-overlay");
  if (!overlay) return;
  overlay.classList.remove("is-open");
  overlay.setAttribute("aria-hidden", "true");
}

document.getElementById("btn-review-toast-close")?.addEventListener("click", () => {
  document.getElementById("review-toast")?.classList.add("is-hidden");
  openGuideOverlay();
});

document.getElementById("guide-overlay-bg")?.addEventListener("click", () => {
  closeGuideOverlay();
});

document.getElementById("btn-guide-close")?.addEventListener("click", () => {
  closeGuideOverlay();
});

document.getElementById("btn-guide-ok")?.addEventListener("click", () => {
  closeGuideOverlay();
});

document.getElementById("btn-review-back")?.addEventListener("click", () => {
  closeReviewOverlay();
});

document.getElementById("review-overlay-bg")?.addEventListener("click", () => {
  closeReviewOverlay();
});

document.getElementById("btn-submit-review")?.addEventListener("click", () => {
  const tags = getSelectedTags().filter(Boolean);
  const ta = document.getElementById("review-comment");
  const comment = (ta?.value || "").trim();

  if (tags.length === 0) {
    alert("请至少选择一个标签。");
    return;
  }
  if (!comment) {
    alert("请填写评语。");
    return;
  }

  const now = Date.now();
  const visibleCount = reviews.filter((r) => r.visible).length;
  reviews.unshift({
    id: `r-${now}`,
    addedAt: now,
    visible: visibleCount < MAX_VISIBLE_REVIEWS,
    name: "我",
    role: "最近聊过",
    peerName: "Arzu",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Me",
    tags,
    comment,
  });
  renderReviews();
  renderReviewsManage();
  document.getElementById("review-toast")?.classList.add("is-hidden");
  closeReviewOverlay();
  resetReviewForm();
});

renderReviews();
renderTagPick();
