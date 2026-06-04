const stateKey = "kolo-suisse-state";

const defaults = {
  dataVersion: 6,
  memberCount: 156,
  paidTotal: 15600,
  registeredTotal: 156,
  publicTotal: 36,
  realizedTotal: 14,
  refundTotal: 0,
  selectedPlan: "donation",
  registrations: [{ id: "KOLO-156", amount: 100, plan: "questionnaire", active: true }],
  votes: { yes: 1280, no: 214, skip: 396 },
  votedBy: {},
  authorizedId: "",
  currentResumeId: "",
  resumeProfiles: [],
  topics: [
    {
      id: "zurich-joint-fair",
      title: "Совместная ярмарка в Zurich",
      category: "Торговля",
      body: "Собираем производителей, ремесленников и координаторов для общей торговой площадки.",
      comments: []
    },
    {
      id: "talent-fund-contest",
      title: "Конкурс Фонда поддержки талантов",
      category: "Совместный проект",
      body: "Готовим проекты на конкурс микрогрантов для членов кооператива.",
      comments: []
    }
  ],
  activity: ["KOLO-156 активен, базовый счетчик готов."]
};

let state = loadState();

const t = (source) => window.koloT?.(source) ?? source;
const formatNumber = (value) => new Intl.NumberFormat(window.koloLocale?.() ?? "ru-RU").format(value);
const formatMoney = (value) => new Intl.NumberFormat(window.koloLocale?.() ?? "ru-RU", {
  style: "currency",
  currency: "CHF",
  maximumFractionDigits: 0
}).format(value);

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(stateKey));
    if (!saved) return structuredClone(defaults);

    if (saved.dataVersion !== defaults.dataVersion) {
      return {
        ...defaults,
        votes: saved.votes ?? defaults.votes,
        votedBy: saved.votedBy ?? defaults.votedBy,
        topics: saved.topics ?? defaults.topics,
        registrations: defaults.registrations,
        activity: defaults.activity
      };
    }

    return { ...defaults, ...saved };
  } catch {
    return structuredClone(defaults);
  }
}

function saveState() {
  localStorage.setItem(stateKey, JSON.stringify(state));
}

function nextId() {
  const highest = state.registrations
    .map((entry) => Number(entry.id.replace("KOLO-", "")))
    .filter(Number.isFinite)
    .reduce((max, value) => Math.max(max, value), 156);
  return `KOLO-${highest + 1}`;
}

function renderStats() {
  document.querySelector("#memberCount").textContent = formatNumber(state.memberCount);
  document.querySelector("#paidTotal").textContent = formatMoney(state.paidTotal);
  document.querySelector("#registeredTotal").textContent = formatNumber(state.registeredTotal);
  document.querySelector("#publicTotal").textContent = formatNumber(state.publicTotal);
  document.querySelector("#realizedTotal").textContent = formatNumber(state.realizedTotal);
  document.querySelector("#issuedId").textContent = state.registrations.at(-1)?.id ?? "KOLO-156";
}

function renderPlans() {
  document.querySelectorAll(".plan").forEach((button) => {
    button.classList.toggle("active", button.dataset.plan === state.selectedPlan);
  });

  document.querySelectorAll(".conditional").forEach((field) => {
    const visibleFor = field.dataset.for.split(" ");
    field.hidden = !visibleFor.includes(state.selectedPlan);
  });
}

function renderActivity() {
  const list = document.querySelector("#activityLog");
  list.innerHTML = "";
  state.activity.slice(-4).reverse().forEach((item) => {
    const li = document.createElement("li");
    li.textContent = t(item);
    list.append(li);
  });
}

function renderVotes() {
  const labels = { yes: t("Да"), no: t("Нет"), skip: t("Не компетентен") };
  const total = Object.values(state.votes).reduce((sum, value) => sum + value, 0);
  const bars = document.querySelector("#voteBars");
  bars.innerHTML = "";

  Object.entries(state.votes).forEach(([key, value]) => {
    const percent = total ? Math.round((value / total) * 100) : 0;
    const row = document.createElement("div");
    row.className = "bar-row";
    row.innerHTML = `
      <span>${labels[key]}</span>
      <span class="bar-track"><span class="bar-fill" style="width:${percent}%"></span></span>
      <strong>${percent}%</strong>
    `;
    bars.append(row);
  });

  const authState = document.querySelector("#authState");
  authState.textContent = state.authorizedId
    ? `${t("Статус: авторизован как")} ${state.authorizedId}.`
    : t("Статус: не авторизован.");
}

function renderTopics() {
  const holder = document.querySelector("#topics");
  holder.innerHTML = "";
  state.topics.forEach((topic, index) => {
    if (!topic.id) topic.id = `topic-${index + 1}`;
    if (!Array.isArray(topic.comments)) topic.comments = [];
  });
  saveState();
  state.topics.slice().reverse().forEach((topic) => {
    const item = document.createElement("article");
    item.className = "topic";
    const topicParams = new URLSearchParams({
      id: topic.id,
      title: topic.title,
      category: topic.category,
      body: topic.body
    });
    item.innerHTML = `
      <small>${escapeHtml(t(topic.category))}</small>
      <a class="topic-link" href="topic.html?${topicParams.toString()}" target="_blank" rel="noopener">
        <strong>${escapeHtml(t(topic.title))}</strong>
      </a>
      <span>${escapeHtml(t(topic.body))}</span>
      <span class="topic-comments-count">${topic.comments.length} комментариев</span>
    `;
    holder.append(item);
  });
}

function fillResumeForm(profile) {
  const form = document.querySelector("#resumeForm");
  if (!form || !profile) return;

  Object.entries(profile).forEach(([key, value]) => {
    const field = form.elements[key];
    if (!field) return;
    if (field.type === "checkbox") field.checked = Boolean(value);
    else field.value = value ?? "";
  });
  document.querySelector("#resumeMemberId").textContent = profile.memberId;
  document.querySelector("#resumeSaveState").textContent =
    profile.updatedAt ? `Сохранено: ${new Date(profile.updatedAt).toLocaleString()}` : "Новая анкета";
}

function renderResumeRegistry() {
  const registry = document.querySelector("#resumeRegistry");
  if (!registry) return;

  const search = document.querySelector("#resumeSearch").value.trim().toLowerCase();
  const sector = document.querySelector("#resumeSectorFilter").value;
  const status = document.querySelector("#resumeStatusFilter").value;
  const profiles = state.resumeProfiles.filter((profile) => {
    const haystack = [profile.memberId, profile.fullName, profile.targetRole, profile.skills, profile.languages]
      .join(" ").toLowerCase();
    return (!search || haystack.includes(search)) &&
      (!sector || profile.resumeSector === sector) &&
      (!status || profile.reviewStatus === status);
  });

  registry.innerHTML = "";
  if (!profiles.length) {
    registry.innerHTML = '<div class="empty-registry">Сохраненных анкет по выбранным условиям пока нет.</div>';
    return;
  }

  profiles.slice().reverse().forEach((profile) => {
    const item = document.createElement("article");
    item.className = "resume-record";
    item.innerHTML = `
      <div>
        <span class="record-id">${escapeHtml(profile.memberId)}</span>
        <h4>${escapeHtml(profile.fullName || "Без имени")}</h4>
        <p><strong>${escapeHtml(profile.targetRole || "Роль не указана")}</strong></p>
        <p>${escapeHtml(profile.summary || "Профессиональное описание не заполнено.")}</p>
      </div>
      <div>
        <p>${escapeHtml(profile.resumeSector || "Без направления")}</p>
        <p>${escapeHtml(profile.resumeCanton || "")} · ${escapeHtml(profile.employment || "")}</p>
        <p>${escapeHtml(profile.languages || "Языки не указаны")}</p>
      </div>
      <label>
        Статус обработки
        <select data-resume-status="${escapeHtml(profile.memberId)}">
          ${["Новая анкета", "На рассмотрении", "Нужна информация", "Предложена вакансия", "Трудоустроен"]
            .map((option) => `<option${profile.reviewStatus === option ? " selected" : ""}>${option}</option>`).join("")}
        </select>
      </label>
    `;
    registry.append(item);
  });

  registry.querySelectorAll("[data-resume-status]").forEach((select) => {
    select.addEventListener("change", () => {
      const profile = state.resumeProfiles.find((entry) => entry.memberId === select.dataset.resumeStatus);
      if (!profile) return;
      profile.reviewStatus = select.value;
      profile.updatedAt = new Date().toISOString();
      saveState();
      renderResumeRegistry();
    });
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function sync() {
  saveState();
  renderStats();
  renderPlans();
  renderActivity();
  renderVotes();
  renderTopics();
  renderResumeRegistry();
}

function decodeGoogleCredential(credential) {
  const payload = credential.split(".")[1];
  const normalized = payload.replaceAll("-", "+").replaceAll("_", "/");
  return JSON.parse(decodeURIComponent(atob(normalized).split("").map((char) =>
    `%${char.charCodeAt(0).toString(16).padStart(2, "0")}`
  ).join("")));
}

function handleGoogleCredential(response) {
  try {
    const profile = decodeGoogleCredential(response.credential);
    const form = document.querySelector("#joinForm");
    form.elements.name.value = profile.name ?? "";
    form.elements.email.value = profile.email ?? "";
    state.selectedPlan = "questionnaire";
    renderPlans();
    document.querySelector("#googleStatus").textContent =
      `Google-профиль ${profile.email ?? ""} подключен. Завершите заявление и внесите взнос.`;
  } catch {
    document.querySelector("#googleStatus").textContent =
      "Не удалось прочитать Google-профиль. Попробуйте еще раз.";
  }
}

function startGoogleRegistration() {
  const status = document.querySelector("#googleStatus");
  const clientId = document.querySelector('meta[name="google-client-id"]')?.content?.trim();

  if (!clientId) {
    status.textContent =
      "Google-регистрация подготовлена. Для запуска добавьте OAuth Client ID в настройках сайта.";
    return;
  }

  if (!window.google?.accounts?.id) {
    status.textContent = "Сервис Google еще загружается. Попробуйте через несколько секунд.";
    return;
  }

  window.google.accounts.id.initialize({
    client_id: clientId,
    callback: handleGoogleCredential
  });
  window.google.accounts.id.prompt();
}

document.querySelector("#googleRegisterButton").addEventListener("click", startGoogleRegistration);

document.querySelectorAll(".plan").forEach((button) => {
  button.addEventListener("click", () => {
    state.selectedPlan = button.dataset.plan;
    renderPlans();
  });
});

document.querySelector("#joinForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const amount = Math.max(100, Number(data.get("amount") || 100));
  const id = nextId();

  state.memberCount += 1;
  state.paidTotal += amount;
  if (state.selectedPlan !== "donation") state.registeredTotal += 1;
  if (state.selectedPlan === "public") state.publicTotal += 1;

  state.registrations.push({
    id,
    amount,
    plan: state.selectedPlan,
    name: data.get("name"),
    email: data.get("email"),
    active: true
  });
  state.activity.push(
    state.selectedPlan === "donation"
      ? `${id}: поддержка ${amount} CHF подтверждена без оформления членства.`
      : `${id}: заявление члена принято, взнос ${amount} CHF подтвержден.`
  );
  if (state.selectedPlan !== "donation") {
    document.querySelector(".resume-disclosure").open = true;
    const profile = {
      memberId: id,
      fullName: data.get("name"),
      resumeEmail: data.get("email"),
      resumeCanton: data.get("canton"),
      resumeSector: data.get("sector") || "Торговля",
      summary: data.get("offers") || "",
      adminContext: data.get("needs") || "",
      reviewStatus: "Новая анкета",
      updatedAt: ""
    };
    state.resumeProfiles.push(profile);
    state.currentResumeId = id;
    fillResumeForm(profile);
  }
  event.currentTarget.reset();
  event.currentTarget.amount.value = 100;
  sync();
  if (state.selectedPlan !== "donation") document.querySelector("#resume").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#cancelButton").addEventListener("click", () => {
  const id = document.querySelector("#cancelId").value.trim().toUpperCase();
  const registration = state.registrations.find((entry) => entry.id === id);

  if (!registration || !registration.active) {
    state.activity.push(`${id || "ID"} не найден или уже аннулирован.`);
    sync();
    return;
  }

  registration.active = false;
  state.memberCount = Math.max(0, state.memberCount - 1);
  state.paidTotal = Math.max(0, state.paidTotal - registration.amount);
  state.refundTotal += registration.amount;
  state.activity.push(`${id} аннулирован, возврат ${registration.amount} CHF создан.`);
  sync();
});

document.querySelector("#loginButton").addEventListener("click", () => {
  const id = document.querySelector("#loginId").value.trim().toUpperCase();
  const registration = state.registrations.find(
    (entry) => entry.id === id && entry.active && entry.plan !== "donation"
  );
  state.authorizedId = registration ? id : "";
  if (!registration) state.activity.push(`${id || "ID"} не прошел авторизацию как член кооператива.`);
  sync();
});

document.querySelectorAll("[data-vote]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!state.authorizedId) {
      state.activity.push("Голосование отклонено: нужна авторизация по ID.");
      sync();
      return;
    }

    if (state.votedBy[state.authorizedId]) {
      state.activity.push(`${state.authorizedId} уже голосовал.`);
      sync();
      return;
    }

    const vote = button.dataset.vote;
    state.votes[vote] += 1;
    state.votedBy[state.authorizedId] = vote;
    state.activity.push(`${state.authorizedId} проголосовал.`);
    sync();
  });
});

document.querySelector("#topicForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  state.topics.push({
    id: `topic-${Date.now()}`,
    title: data.get("title"),
    category: data.get("category"),
    body: data.get("body"),
    comments: []
  });
  state.activity.push("Новая тема опубликована на площадке общения.");
  event.currentTarget.reset();
  sync();
});

document.querySelector("#resumeForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const profile = Object.fromEntries(formData.entries());
  if (!profile.memberId) {
    document.querySelector("#resumeSaveState").textContent = "Сначала зарегистрируйтесь как член кооператива";
    return;
  }
  profile.shareConsent = event.currentTarget.elements.shareConsent.checked;
  profile.reviewStatus = state.resumeProfiles.find((entry) => entry.memberId === profile.memberId)?.reviewStatus || "Новая анкета";
  profile.updatedAt = new Date().toISOString();

  const index = state.resumeProfiles.findIndex((entry) => entry.memberId === profile.memberId);
  if (index >= 0) state.resumeProfiles[index] = profile;
  else state.resumeProfiles.push(profile);
  state.currentResumeId = profile.memberId;
  document.querySelector("#resumeSaveState").textContent = `Сохранено: ${new Date(profile.updatedAt).toLocaleString()}`;
  state.activity.push(`${profile.memberId}: рабочая анкета резюме сохранена.`);
  sync();
});

document.querySelector("#clearResumeButton").addEventListener("click", () => {
  const form = document.querySelector("#resumeForm");
  const memberId = form.elements.memberId.value;
  form.reset();
  form.elements.memberId.value = memberId;
  document.querySelector("#resumeSaveState").textContent = "Черновик очищен";
});

["#resumeSearch", "#resumeSectorFilter", "#resumeStatusFilter"].forEach((selector) => {
  document.querySelector(selector).addEventListener("input", renderResumeRegistry);
  document.querySelector(selector).addEventListener("change", renderResumeRegistry);
});

document.querySelector("#exportResumesButton").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state.resumeProfiles, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "kolo-resumes.json";
  link.click();
  URL.revokeObjectURL(link.href);
});

document.querySelector("#pollForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const question = String(data.get("question"));
  const mode = data.get("mode");
  const options = mode === "standard"
    ? [t("Да"), t("Нет"), t("Не компетентен")]
    : buildContextOptions(question);

  document.querySelector("#pollPreview").innerHTML = `
    <strong>${escapeHtml(question)}</strong>
    ${options.map((option) => `<div class="poll-option">${escapeHtml(option)}</div>`).join("")}
  `;
});

function buildContextOptions(question) {
  const lower = question.toLowerCase();
  if (lower.includes("поддерж") || lower.includes("help")) {
    return ["Финансовая поддержка", "Правовая поддержка", "Интеграционная поддержка"];
  }
  if (lower.includes("работ") || lower.includes("job")) {
    return ["Поиск вакансий", "Признание квалификации", "Языковые курсы"];
  }
  if (lower.includes("жиль") || lower.includes("housing")) {
    return ["Временное жилье", "Долгосрочная аренда", "Консультация по договору"];
  }
  return ["Приоритет высокий", "Приоритет средний", "Нужно больше данных"];
}

document.querySelector("#postButton").addEventListener("click", () => {
  const draft = [
    "Кооператив «Коло» уже объединяет " + formatNumber(state.memberCount) + " участников и сторонников.",
    "Мы создаем рабочие места, развиваем совместное производство и торговлю, поддерживаем таланты и социальные проекты в Швейцарии.",
    "Стать членом кооператива или поддержать его работу можно через взнос от 100 CHF."
  ].join("\n\n");
  document.querySelector("#postDraft").textContent = draft;
});

sync();
const currentProfile = state.resumeProfiles.find((profile) => profile.memberId === state.currentResumeId);
if (currentProfile) fillResumeForm(currentProfile);
window.addEventListener("kolo-language-change", sync);
