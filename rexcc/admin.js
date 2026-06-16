const el = (id) => document.getElementById(id);

const loginCard = el("loginCard");
const panel = el("panel");
const loginBtn = el("loginBtn");
const logoutBtn = el("logoutBtn");
const saveBtn = el("saveBtn");
const statusEl = el("status");
const loginError = el("loginError");
const toastEl = el("toast");

const passcodeInput = el("passcodeInput");
const emailInput = el("emailInput");
const phoneInput = el("phoneInput");
const servicesList = el("servicesList");
const workList = el("workList");
const addServiceBtn = el("addServiceBtn");
const addWorkBtn = el("addWorkBtn");
const changePasscodeBtn = el("changePasscodeBtn");
const currentPasscode = el("currentPasscode");
const newPasscode = el("newPasscode");

let site = null;

function uid(prefix) {
  return `${prefix}-${Math.random().toString(16).slice(2)}-${Date.now().toString(16)}`;
}

function toast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("is-visible");
  window.clearTimeout(toast._t);
  toast._t = window.setTimeout(() => toastEl.classList.remove("is-visible"), 1400);
}

function setStatus(message) {
  statusEl.textContent = message || "";
}

async function api(path, options) {
  const res = await fetch(path, {
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    ...options
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error || "error");
  return data;
}

async function uploadFile(file) {
  const dataUrl = await new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onerror = () => reject(new Error("read_failed"));
    r.onload = () => resolve(String(r.result || ""));
    r.readAsDataURL(file);
  });

  const res = await fetch("/api/admin/upload", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ dataUrl })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error || "upload_failed");
  return data.url;
}

function renderServices() {
  servicesList.innerHTML = "";
  site.services.forEach((s) => {
    const wrap = document.createElement("div");
    wrap.className = "item";
    wrap.dataset.id = s.id;

    const head = document.createElement("div");
    head.className = "itemHead";
    head.innerHTML = `<div class="itemHead__title">${s.title?.ar || "خدمة"}</div>`;

    const del = document.createElement("button");
    del.className = "miniBtn";
    del.type = "button";
    del.textContent = "حذف";
    del.addEventListener("click", () => {
      site.services = site.services.filter((x) => x.id !== s.id);
      renderServices();
    });

    head.appendChild(del);

    const grid = document.createElement("div");
    grid.className = "itemGrid";
    grid.innerHTML = `
      <label class="field">
        <span class="field__label">العنوان عربي</span>
        <input class="admin__input" data-k="title.ar" value="${escapeHtml(s.title?.ar || "")}" />
      </label>
      <label class="field">
        <span class="field__label">العنوان إنجليزي</span>
        <input class="admin__input" data-k="title.en" value="${escapeHtml(s.title?.en || "")}" />
      </label>
      <label class="field">
        <span class="field__label">الوصف عربي</span>
        <input class="admin__input" data-k="desc.ar" value="${escapeHtml(s.desc?.ar || "")}" />
      </label>
      <label class="field">
        <span class="field__label">الوصف إنجليزي</span>
        <input class="admin__input" data-k="desc.en" value="${escapeHtml(s.desc?.en || "")}" />
      </label>
    `;

    grid.querySelectorAll("input").forEach((input) => {
      input.addEventListener("input", () => {
        const key = input.getAttribute("data-k");
        const value = input.value;
        setDeep(s, key, value);
        head.querySelector(".itemHead__title").textContent = s.title?.ar || "خدمة";
      });
    });

    wrap.appendChild(head);
    wrap.appendChild(grid);
    servicesList.appendChild(wrap);
  });
}

function renderWork() {
  workList.innerHTML = "";
  site.work.forEach((w) => {
    const wrap = document.createElement("div");
    wrap.className = "item";
    wrap.dataset.id = w.id;

    const head = document.createElement("div");
    head.className = "itemHead";
    head.innerHTML = `<div class="itemHead__title">${w.title?.ar || "عمل"}</div>`;

    const del = document.createElement("button");
    del.className = "miniBtn";
    del.type = "button";
    del.textContent = "حذف";
    del.addEventListener("click", () => {
      site.work = site.work.filter((x) => x.id !== w.id);
      renderWork();
    });

    head.appendChild(del);

    const grid = document.createElement("div");
    grid.className = "itemGrid itemGrid--triple";
    const imageUrl = w.imageUrl || "";
    grid.innerHTML = `
      <div class="thumb">${imageUrl ? `<img src="${escapeAttr(imageUrl)}" alt="" />` : ""}</div>
      <label class="field">
        <span class="field__label">رفع صورة</span>
        <input class="admin__input" data-upload="1" type="file" accept="image/*" />
      </label>
      <label class="field">
        <span class="field__label">رابط الصورة</span>
        <input class="admin__input" data-k="imageUrl" value="${escapeHtml(imageUrl)}" />
      </label>
      <label class="field">
        <span class="field__label">العنوان عربي</span>
        <input class="admin__input" data-k="title.ar" value="${escapeHtml(w.title?.ar || "")}" />
      </label>
      <label class="field">
        <span class="field__label">العنوان إنجليزي</span>
        <input class="admin__input" data-k="title.en" value="${escapeHtml(w.title?.en || "")}" />
      </label>
      <label class="field">
        <span class="field__label">الوسم عربي</span>
        <input class="admin__input" data-k="tag.ar" value="${escapeHtml(w.tag?.ar || "")}" />
      </label>
      <label class="field">
        <span class="field__label">الوسم إنجليزي</span>
        <input class="admin__input" data-k="tag.en" value="${escapeHtml(w.tag?.en || "")}" />
      </label>
      <label class="field">
        <span class="field__label">وصف عربي</span>
        <input class="admin__input" data-k="desc.ar" value="${escapeHtml(w.desc?.ar || "")}" />
      </label>
      <label class="field">
        <span class="field__label">وصف إنجليزي</span>
        <input class="admin__input" data-k="desc.en" value="${escapeHtml(w.desc?.en || "")}" />
      </label>
    `;

    const uploadInput = grid.querySelector('input[type="file"]');
    uploadInput.addEventListener("change", async () => {
      const file = uploadInput.files?.[0];
      if (!file) return;
      setStatus("جاري رفع الصورة...");
      try {
        const url = await uploadFile(file);
        w.imageUrl = url;
        setStatus("تم رفع الصورة");
        renderWork();
      } catch {
        setStatus("فشل الرفع");
      }
    });

    grid.querySelectorAll('input[data-k]').forEach((input) => {
      input.addEventListener("input", () => {
        const key = input.getAttribute("data-k");
        const value = input.value;
        setDeep(w, key, value);
        head.querySelector(".itemHead__title").textContent = w.title?.ar || "عمل";
      });
    });

    wrap.appendChild(head);
    wrap.appendChild(grid);
    workList.appendChild(wrap);
  });
}

function setDeep(obj, dottedKey, value) {
  if (!dottedKey) return;
  const parts = dottedKey.split(".");
  if (parts.length === 1) {
    obj[parts[0]] = value;
    return;
  }
  let ref = obj;
  for (let i = 0; i < parts.length - 1; i += 1) {
    const k = parts[i];
    ref[k] = ref[k] && typeof ref[k] === "object" ? ref[k] : {};
    ref = ref[k];
  }
  ref[parts[parts.length - 1]] = value;
}

function escapeHtml(str) {
  return String(str).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function escapeAttr(str) {
  return escapeHtml(str).replaceAll("'", "&#39;");
}

function syncFromInputs() {
  site.contact.email = emailInput.value.trim();
  site.contact.phone = phoneInput.value.trim();
}

function showPanel() {
  loginCard.hidden = true;
  panel.hidden = false;
}

function showLogin() {
  loginCard.hidden = false;
  panel.hidden = true;
}

async function loadAdminSite() {
  site = await api("/api/admin/site", { method: "GET" });
  emailInput.value = site.contact?.email || "";
  phoneInput.value = site.contact?.phone || "";
  renderServices();
  renderWork();
}

loginBtn.addEventListener("click", async () => {
  loginError.textContent = "";
  const passcode = passcodeInput.value.trim();
  if (!passcode) return;
  setStatus("");
  try {
    await api("/api/login", { method: "POST", body: JSON.stringify({ passcode }) });
    await loadAdminSite();
    showPanel();
    toast("تم تسجيل الدخول");
  } catch {
    loginError.textContent = "الكود غير صحيح";
  }
});

logoutBtn.addEventListener("click", async () => {
  try {
    await api("/api/logout", { method: "POST", body: JSON.stringify({}) });
  } catch {}
  showLogin();
  toast("تم تسجيل الخروج");
});

saveBtn.addEventListener("click", async () => {
  if (!site) return;
  syncFromInputs();
  setStatus("جاري الحفظ...");
  try {
    await api("/api/admin/site", { method: "PUT", body: JSON.stringify(site) });
    setStatus("تم الحفظ");
    toast("تم حفظ التغييرات");
  } catch {
    setStatus("فشل الحفظ");
  }
});

addServiceBtn.addEventListener("click", () => {
  site.services.unshift({
    id: uid("s"),
    title: { ar: "خدمة جديدة", en: "New service" },
    desc: { ar: "", en: "" }
  });
  renderServices();
});

addWorkBtn.addEventListener("click", () => {
  site.work.unshift({
    id: uid("w"),
    tag: { ar: "صورة", en: "Image" },
    title: { ar: "عمل جديد", en: "New work" },
    desc: { ar: "", en: "" },
    imageUrl: ""
  });
  renderWork();
});

changePasscodeBtn.addEventListener("click", async () => {
  const current = currentPasscode.value.trim();
  const next = newPasscode.value.trim();
  if (!current || !next) return;
  setStatus("جاري تغيير الكود...");
  try {
    await api("/api/passcode", { method: "POST", body: JSON.stringify({ current, next }) });
    setStatus("تم تغيير الكود، سجل دخول مرة ثانية");
    toast("تم تغيير الكود");
    showLogin();
  } catch {
    setStatus("فشل تغيير الكود");
  }
});

async function tryAutoLogin() {
  try {
    await loadAdminSite();
    showPanel();
  } catch {
    showLogin();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  tryAutoLogin();
});
