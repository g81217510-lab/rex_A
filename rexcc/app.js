const STORAGE_KEY = "rex_lang";

const TRANSLATIONS = {
  ar: {
    "brand.sub": "هوية رقمية خاصة",
    "nav.about": "عنّي",
    "nav.services": "الخدمات",
    "nav.work": "الأعمال",
    "nav.contact": "التواصل",
    "lang.toggle": "EN",
    "cta.admin": "لوحة الإدارة",
    "hero.pill": "تصميم وبرمجة مواقع حسب الطلب",
    "hero.title": "أصمم وأبرمج مواقع بهوية خاصة تصنع حضورك",
    "hero.desc":
      "هذا الموقع يعرض هويتي ومشروعي REX، ويقدّم خدمة تصميم وبرمجة مواقع مخصصة حسب الطلب مع اهتمام بالتفاصيل البصرية والخفة وسهولة التصفح.",
    "hero.cta.work": "شاهد الأعمال",
    "hero.cta.contact": "تواصل معي",
    "hero.card.label": "المجال",
    "hero.card.value": "تصميم + تطوير + تخصيص",
    "about.eyebrow": "عنّي",
    "about.title": "أصمم تجربة بصرية وأطوّرها حتى تكون جاهزة للعرض",
    "about.desc":
      "أجمع بين التصميم والتطوير في واجهة واحدة، بحيث تكون النتيجة موقعًا عمليًا أنيقًا، سهل التعديل، وسريعًا في الأداء.",
    "about.glass":
      "REX هو توجّه إبداعي يجمع بين التصميم والتطوير في واجهة واحدة، بحيث تكون النتيجة موقعًا عمليًا أنيقًا وسهل التعديل والعرض.",
    "about.f1.t": "تخصيص حسب الطلب",
    "about.f1.d": "كل مشروع بشكل فريد وفق أسلوب العميل وهدفه.",
    "about.f2.t": "برمجة خفيفة وعملية",
    "about.f2.d": "صفحة واحدة، ملفات قليلة، وسرعة عالية.",
    "about.f3.t": "هوية بصرية واضحة",
    "about.f3.d": "ألوان وخطوط متناسقة تعكس حضورك.",
    "services.eyebrow": "الخدمات",
    "services.title": "هوية خاصة، تنفيذ مخصص، وموقع جاهز للظهور",
    "services.desc":
      "التركيز هنا على الجمع بين الشكل والوظيفة بسلاسة: تصميم نظيف، بناء سريع، وتجربة واضحة من أول زيارة.",
    "services.s1.t": "تصميم واجهات بهوية خاصة",
    "services.s1.d": "واجهة متناسقة مع هويتك وتفاصيل ترفع حضورك.",
    "services.s2.t": "برمجة خفيفة وسريعة",
    "services.s2.d": "تنفيذ بدون تعقيد مع اهتمام بالأداء.",
    "services.s3.t": "تخصيص كامل للأقسام",
    "services.s3.d": "أقسام مرنة حسب احتياجك وهدفك.",
    "services.s4.t": "صفحة أعمال قابلة للتحديث",
    "services.s4.d": "تنظيم المعروضات بطريقة سهلة وواضحة.",
    "work.eyebrow": "الأعمال",
    "work.title": "مكان واحد لعرض أعمالك كصورة أو فيديو",
    "work.desc": "بطاقات كبيرة وواضحة: صورة/فيديو مع وصف مختصر بدون تعقيد.",
    "work.tag.image": "صورة",
    "work.w1.t": "صفحة مشروع مخصص",
    "work.w1.d": "يمكن تحويل هذا العنصر إلى فيديو مباشرةً عند إضافة رابط صالح.",
    "work.w2.t": "عرض هوية بصرية",
    "work.w2.d": "مثال على مشروع يمكن عرض صورة رئيسية له داخل الشبكة.",
    "contact.eyebrow": "التواصل",
    "contact.title": "جاهز أبدأ مشروعك بهوية خاصة",
    "contact.desc": "تواصل معي لاختيار الحل الأنسب لخدمتك وتصميم مشروعك بسعر مناسب.",
    "contact.email.label": "البريد الإلكتروني",
    "contact.phone.label": "رقم التواصل",
    "contact.copy": "نسخ",
    "contact.send": "إرسال بريد",
    "contact.call": "اتصال",
    "footer.rights": "© جميع الحقوق محفوظة",
    toastCopied: "تم النسخ",
  },
  en: {
    "brand.sub": "Private digital identity",
    "nav.about": "About",
    "nav.services": "Services",
    "nav.work": "Work",
    "nav.contact": "Contact",
    "lang.toggle": "AR",
    "cta.admin": "Dashboard",
    "hero.pill": "Custom websites — design & build",
    "hero.title": "I design and build websites with a signature identity",
    "hero.desc":
      "REX is a compact one-page showcase for design & development services — crafted for clarity, speed, and a premium visual presence.",
    "hero.cta.work": "See work",
    "hero.cta.contact": "Contact me",
    "hero.card.label": "Focus",
    "hero.card.value": "Design + Development + Customization",
    "about.eyebrow": "About",
    "about.title": "A visual experience refined until it is ready to present",
    "about.desc":
      "I bring design and development together in one coherent interface so the final result is clean, fast, and easy to evolve.",
    "about.glass":
      "REX is a creative direction that blends design and development in one polished layer—so the outcome feels premium, lightweight, and presentation-ready.",
    "about.f1.t": "Tailored to the brief",
    "about.f1.d": "Each project is shaped around the client’s goal and style.",
    "about.f2.t": "Lightweight build",
    "about.f2.d": "Few files, one page, and performance-first.",
    "about.f3.t": "Clear brand system",
    "about.f3.d": "Consistent colors and typography that elevate presence.",
    "services.eyebrow": "Services",
    "services.title": "Private identity, custom execution, ready-to-ship website",
    "services.desc": "A balanced focus on function and feel: clean UI, fast build, and a confident first impression.",
    "services.s1.t": "Brand-led UI design",
    "services.s1.d": "An interface aligned with your identity and details that feel intentional.",
    "services.s2.t": "Fast & clean development",
    "services.s2.d": "No complexity—just a solid build with great performance.",
    "services.s3.t": "Section customization",
    "services.s3.d": "Flexible page structure based on what you need to show.",
    "services.s4.t": "Update-friendly work section",
    "services.s4.d": "A clear layout for showcasing projects.",
    "work.eyebrow": "Work",
    "work.title": "One place to showcase your work as image or video",
    "work.desc": "Large cards with a clear hierarchy: media + a short description.",
    "work.tag.image": "Image",
    "work.w1.t": "Custom project page",
    "work.w1.d": "This tile can be switched to video later by adding a valid URL.",
    "work.w2.t": "Brand identity showcase",
    "work.w2.d": "Example of a project with a main image preview inside the grid.",
    "contact.eyebrow": "Contact",
    "contact.title": "Ready to start your project with a private identity",
    "contact.desc": "Reach out and we’ll tailor the right approach for your project.",
    "contact.email.label": "Email",
    "contact.phone.label": "Phone",
    "contact.copy": "Copy",
    "contact.send": "Send email",
    "contact.call": "Call",
    "footer.rights": "© All rights reserved",
    toastCopied: "Copied",
  },
};

function getPreferredLang() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === "ar" || stored === "en") return stored;
  return "ar";
}

function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.ar;

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  localStorage.setItem(STORAGE_KEY, lang);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!key) return;
    const value = dict[key];
    if (typeof value === "string") el.textContent = value;
  });
}

let siteData = null;

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderServices(site, lang) {
  const grid = document.getElementById("servicesGrid");
  if (!grid) return;
  const icons = ["✦", "⟡", "⌁", "◎"];
  const items = Array.isArray(site?.services) ? site.services : [];
  grid.innerHTML = items
    .map((s, idx) => {
      const title = s?.title?.[lang] || s?.title?.ar || "";
      const desc = s?.desc?.[lang] || s?.desc?.ar || "";
      return `
        <article class="card service">
          <div class="service__icon" aria-hidden="true">${icons[idx % icons.length]}</div>
          <h3 class="service__title">${escapeHtml(title)}</h3>
          <p class="service__desc">${escapeHtml(desc)}</p>
        </article>
      `;
    })
    .join("");
}

function renderWork(site, lang) {
  const grid = document.getElementById("workGrid");
  if (!grid) return;
  const items = Array.isArray(site?.work) ? site.work : [];
  grid.innerHTML = items
    .map((w) => {
      const tag = w?.tag?.[lang] || w?.tag?.ar || "";
      const title = w?.title?.[lang] || w?.title?.ar || "";
      const desc = w?.desc?.[lang] || w?.desc?.ar || "";
      const imageUrl = w?.imageUrl || "";
      const mediaClass = imageUrl === "/rex_log.png" || imageUrl.endsWith("/rex_log.png") ? "workCard__media workCard__media--logo" : "workCard__media";
      const alt = title || "Preview";
      return `
        <article class="card workCard">
          <div class="workCard__tag">${escapeHtml(tag)}</div>
          <div class="${mediaClass}">
            ${imageUrl ? `<img alt="${escapeHtml(alt)}" src="${escapeHtml(imageUrl)}" />` : ""}
          </div>
          <div class="workCard__body">
            <h3 class="workCard__title">${escapeHtml(title)}</h3>
            <p class="workCard__desc">${escapeHtml(desc)}</p>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderContact(site) {
  const email = site?.contact?.email;
  const phone = site?.contact?.phone;
  if (typeof email === "string") {
    const val = document.getElementById("emailValue");
    if (val) val.textContent = email;
    const link = document.getElementById("emailLink");
    if (link) link.setAttribute("href", `mailto:${email}`);
  }
  if (typeof phone === "string") {
    const val = document.getElementById("phoneValue");
    if (val) val.textContent = phone;
    const link = document.getElementById("phoneLink");
    if (link) link.setAttribute("href", `tel:${phone.replaceAll(" ", "")}`);
  }
}

function renderSite(site) {
  const lang = getPreferredLang();
  renderServices(site, lang);
  renderWork(site, lang);
  renderContact(site);
}

async function loadSite() {
  try {
    const res = await fetch("/api/public", { cache: "no-store" });
    if (!res.ok) return;
    siteData = await res.json();
    renderSite(siteData);
  } catch {}
}

function setupNavSpy() {
  const links = Array.from(document.querySelectorAll(".nav__link"));
  const byId = new Map(
    links
      .map((a) => {
        const href = a.getAttribute("href") || "";
        const id = href.startsWith("#") ? href.slice(1) : "";
        return id ? [id, a] : null;
      })
      .filter(Boolean),
  );

  const sections = Array.from(document.querySelectorAll("section[id]"));
  const obs = new IntersectionObserver(
    (entries) => {
      const best = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0))[0];
      if (!best) return;
      const id = best.target.getAttribute("id");
      if (!id) return;
      links.forEach((a) => a.classList.remove("is-active"));
      const link = byId.get(id);
      if (link) link.classList.add("is-active");
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: [0.15, 0.3, 0.45] },
  );

  sections.forEach((s) => obs.observe(s));
}

function toast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("is-visible");
  window.clearTimeout(toast._t);
  toast._t = window.setTimeout(() => el.classList.remove("is-visible"), 1400);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function setupCopyButtons() {
  document.addEventListener("click", async (e) => {
    const btn = e.target?.closest?.("[data-copy]");
    if (!btn) return;
    const target = btn.getAttribute("data-copy");
    if (!target) return;
    const el = document.querySelector(target);
    const text = (el?.textContent || "").trim();
    if (!text) return;
    const ok = await copyText(text);
    const lang = getPreferredLang();
    toast(ok ? TRANSLATIONS[lang].toastCopied : text);
  });
}

function setupLangToggle() {
  const btn = document.getElementById("langToggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const current = getPreferredLang();
    const next = current === "ar" ? "en" : "ar";
    applyLanguage(next);
    if (siteData) renderSite(siteData);
  });
}

function init() {
  applyLanguage(getPreferredLang());
  setupLangToggle();
  setupNavSpy();
  setupCopyButtons();
  loadSite();
}

document.addEventListener("DOMContentLoaded", init);
