(() => {
  const body = document.body;
  const progress = document.querySelector("[data-progress]");
  const toast = document.querySelector("[data-toast]");
  const themeToggle = document.querySelector("[data-theme-toggle]");
  const themeLabel = document.querySelector(".theme-label");
  const modelDetail = document.querySelector("[data-model-detail]");
  const modelRows = [...document.querySelectorAll("[data-model]")];
  const tocLinks = [...document.querySelectorAll(".toc a")];
  const sections = [...document.querySelectorAll(".guide-section")];

  const modelSignals = {
    sol: "งานกำกวม / ผลกระทบสูง → ใช้ Sol",
    terra: "งานทั่วไป + tools → ใช้ Terra",
    luna: "งานชัด / ซ้ำ / volume สูง → ใช้ Luna",
  };

  const updateProgress = () => {
    if (!progress) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progress.style.width = `${Math.min(100, Math.max(0, percent))}%`;
  };

  const setActiveToc = (id) => {
    tocLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };

  if (sections.length && "IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveToc(visible.target.id);
      },
      { rootMargin: "-20% 0px -62% 0px", threshold: [0, 0.2, 0.5, 1] },
    );
    sections.forEach((section) => sectionObserver.observe(section));
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast.timeout);
    showToast.timeout = window.setTimeout(() => toast.classList.remove("is-visible"), 1800);
  };

  const copyText = async (text) => {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    const copied = document.execCommand("copy");
    helper.remove();
    return copied;
  };

  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const original = button.textContent;
      const copied = await copyText(button.dataset.copy).catch(() => false);
      button.textContent = copied ? "copied" : "select manually";
      showToast(copied ? "คัดลอกแล้ว" : "เบราว์เซอร์ไม่อนุญาตให้คัดลอก");
      window.setTimeout(() => { button.textContent = original; }, 1800);
    });
  });

  const setTheme = (night) => {
    body.classList.toggle("night", night);
    if (themeLabel) themeLabel.textContent = night ? "โหมดกลางวัน" : "โหมดกลางคืน";
    themeToggle?.setAttribute("aria-pressed", String(night));
    try { localStorage.setItem("gpt-guide-theme", night ? "night" : "day"); } catch (error) { /* private mode */ }
  };

  let savedTheme = "day";
  try { savedTheme = localStorage.getItem("gpt-guide-theme") || "day"; } catch (error) { /* private mode */ }
  setTheme(savedTheme === "night");
  themeToggle?.addEventListener("click", () => setTheme(!body.classList.contains("night")));

  modelRows.forEach((row) => {
    row.addEventListener("click", () => {
      modelRows.forEach((item) => item.classList.toggle("is-selected", item === row));
      if (modelDetail) modelDetail.textContent = modelSignals[row.dataset.model] || "เลือกโมเดลเพื่อดู signal";
      showToast(`route → ${row.dataset.model}`);
    });
  });
})();
