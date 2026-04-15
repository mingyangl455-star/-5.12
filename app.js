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

const reviews = [
  {
    name: "小安",
    role: "语伴",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=An",
    tags: ["耐心教学", "英语地道", "口语清晰"],
    comment:
      "我很开心在这里遇到这样有耐心的语伴，她人真的很好，大家快找她学语言！",
  },
  {
    name: "Leo",
    role: "语伴",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Leo",
    tags: ["发音标准", "会纠错", "聊天轻松"],
    comment:
      "每次练口语都像在和朋友聊天，会温柔地纠正我的中式表达，进步很明显。",
  },
  {
    name: "Mika",
    role: "语伴",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mika",
    tags: ["准备充分", "文化科普", "时间守时"],
    comment:
      "会提前发话题提纲，也会分享当地文化小故事，练语言的同时了解世界。",
  },
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderReviews() {
  const list = document.getElementById("review-list");
  if (!list) return;

  list.innerHTML = reviews
    .map(
      (r) => `
      <li class="review-item">
        <div class="review-top">
          <img class="review-avatar" src="${escapeHtml(r.avatar)}" alt="" width="40" height="40" />
          <div class="review-meta">
            <div>
              <span class="review-name">${escapeHtml(r.name)}</span>
              <span class="review-role">（${escapeHtml(r.role)}）</span>
            </div>
            <div class="thinks">
              ${r.peerName ? `我对「${escapeHtml(r.peerName)}」的印象` : "认为我"}
              <div class="tags tags--praise">
                ${r.tags.map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
              </div>
            </div>
          </div>
        </div>
        <p class="review-text">${escapeHtml(r.comment)}</p>
      </li>
    `
    )
    .join("");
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

  wrap.querySelectorAll(".review-tag-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("is-on");
    });
  });
}

function showScreen(which) {
  const profile = document.getElementById("screen-profile");
  const chat = document.getElementById("screen-chat");
  if (!profile || !chat) return;
  const showProfile = which === "profile";
  profile.classList.toggle("screen--active", showProfile);
  chat.classList.toggle("screen--active", !showProfile);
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

document.getElementById("btn-open-review")?.addEventListener("click", () => {
  resetReviewForm();
  openReviewOverlay();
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

  reviews.unshift({
    name: "我",
    role: "最近聊过",
    peerName: "Arzu",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Me",
    tags,
    comment,
  });
  renderReviews();
  document.getElementById("review-toast")?.classList.add("is-hidden");
  closeReviewOverlay();
  resetReviewForm();
});

renderReviews();
renderTagPick();
