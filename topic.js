const stateKey = "kolo-suisse-state";
const commentsKey = "kolo-topic-comments";
const params = new URLSearchParams(location.search);
const topicId = params.get("id");

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(stateKey)) ?? { topics: [] };
  } catch {
    return { topics: [] };
  }
}

let state = loadState();
let topic = state.topics?.find((entry) => entry.id === topicId);
let separateComments = {};
try {
  separateComments = JSON.parse(localStorage.getItem(commentsKey)) ?? {};
} catch {
  separateComments = {};
}

if (!topic && topicId && params.get("title")) {
  topic = {
    id: topicId,
    title: params.get("title"),
    category: params.get("category") ?? "Тема сообщества",
    body: params.get("body") ?? "",
    comments: separateComments[topicId] ?? []
  };
}

if (topic) {
  topic.comments = Array.isArray(topic.comments) ? topic.comments : [];
  if (separateComments[topicId]?.length > topic.comments.length) topic.comments = separateComments[topicId];
}

function saveState() {
  localStorage.setItem(stateKey, JSON.stringify(state));
  if (topic) {
    separateComments[topic.id] = topic.comments;
    localStorage.setItem(commentsKey, JSON.stringify(separateComments));
  }
}

function renderTopic() {
  const detail = document.querySelector("#topicDetail");
  if (!topic) {
    detail.innerHTML = `
      <p class="eyebrow">Тема не найдена</p>
      <h1>Эта тема недоступна</h1>
      <p class="muted">Вернитесь к списку тем и выберите существующее обсуждение.</p>
    `;
    document.querySelector("#commentForm").hidden = true;
    return;
  }

  if (!Array.isArray(topic.comments)) topic.comments = [];
  document.title = `${topic.title} | Коло`;
  detail.innerHTML = `
    <p class="eyebrow">${escapeHtml(topic.category)}</p>
    <h1>${escapeHtml(topic.title)}</h1>
    <p class="topic-full-text">${escapeHtml(topic.body)}</p>
    <div class="topic-meta">${topic.comments.length} комментариев</div>
  `;
}

function renderComments() {
  const list = document.querySelector("#commentsList");
  list.innerHTML = "";
  if (!topic?.comments?.length) {
    list.innerHTML = '<div class="empty-comments">Комментариев пока нет. Начните обсуждение.</div>';
    return;
  }

  topic.comments.slice().reverse().forEach((comment) => {
    const article = document.createElement("article");
    article.className = "comment panel";
    article.innerHTML = `
      <div class="comment-head">
        <strong>${escapeHtml(comment.author)}</strong>
        <time>${escapeHtml(new Date(comment.createdAt).toLocaleString("ru-RU"))}</time>
      </div>
      <p>${escapeHtml(comment.message)}</p>
    `;
    list.append(article);
  });
}

document.querySelector("#commentForm").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!topic) return;
  const data = new FormData(event.currentTarget);
  topic.comments.push({
    id: `comment-${Date.now()}`,
    author: data.get("author"),
    message: data.get("message"),
    createdAt: new Date().toISOString()
  });
  saveState();
  event.currentTarget.reset();
  renderTopic();
  renderComments();
});

renderTopic();
renderComments();
