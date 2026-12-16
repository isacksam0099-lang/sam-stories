const samEscape = (v="") => String(v).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const samSafeUrl = (v="") => /^https:\/\//i.test(String(v)) ? String(v).replace(/[\"'()]/g, c => encodeURIComponent(c)) : "";

async function renderPaymentDetails() {
  const target = document.getElementById("paymentDetailsModalBody");
  if (!target) return;
  target.textContent = "Inapakia taarifa za malipo…";
  try {
    const response = await fetch("/api/payment-details", { credentials: "same-origin", cache: "no-store" });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || "Imeshindwa kupata taarifa za malipo.");
    const p = data.paymentDetails || {};
    const rows = [["NMB",p.nmb],["HaloPesa",p.halopesa],["Airtel Money",p.airtel],["Tigo Pesa",p.tigopesa],["Vodacom M-Pesa",p.vodacom]];
    target.innerHTML = rows.map(([name,value]) => `<div class="payment-detail-row"><strong>${name}</strong><span>${samEscape(value || "Haijawekwa na Admin")}</span></div>`).join("") + `<p class="muted small" style="margin-top:10px">Taarifa hizi ni za mwongozo wa malipo ya moja kwa moja. Malipo ya Coins kwa HaloPesa/Airtel bado hayajaunganishwa kiotomatiki.</p>`;
  } catch (error) {
    target.textContent = error.message;
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  initTheme();
  applyTranslations();
  await store.initSession();
  setupModalsAndAuth(() => renderAllHome());

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const langBtn = document.getElementById("langToggle");
  if (langBtn) langBtn.addEventListener("click", toggleLanguage);

  const heroCoinsBtn = document.getElementById("heroCoinsBtn");
  if (heroCoinsBtn) heroCoinsBtn.addEventListener("click", () => openModal("coinsModal"));

  const footerTopup = document.getElementById("footerTopup");
  if (footerTopup) {
    footerTopup.addEventListener("click", (e) => {
      e.preventDefault();
      openModal("coinsModal");
    });
  }

  // Buttons that reveal Chat with Admin, Payment Details, and Themes modal
  const openChatBtn = document.getElementById("openChatAdminBtn");
  if (openChatBtn) openChatBtn.addEventListener("click", () => openModal("chatAdminModal"));

  const openPayBtn = document.getElementById("openPaymentDetailsBtn");
  if (openPayBtn) {
    openPayBtn.addEventListener("click", () => {
      renderPaymentDetails();
      openModal("paymentDetailsModal");
    });
  }

  const openForgotPassBtn = document.getElementById("openForgotPassBtn");
  if (openForgotPassBtn) {
    openForgotPassBtn.addEventListener("click", () => {
      closeModal("authModal");
      openModal("forgotPassModal");
    });
  }

  const forgotPassForm = document.getElementById("forgotPassForm");
  if (forgotPassForm) {
    forgotPassForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        await store.resetReaderPasswordLocal({
          email: document.getElementById("fpEmail").value,
          newPassword: document.getElementById("fpNewPass").value
        });
        forgotPassForm.reset();
        closeModal("forgotPassModal");
        openModal("authModal");
        showToast("Nenosiri jipya limehifadhiwa! Unaweza kuingia sasa.");
      } catch (err) {
        showToast(err.message);
      }
    });
  }

  const openThemesBtn = document.getElementById("openThemesBtn");
  if (openThemesBtn) {
    openThemesBtn.addEventListener("click", () => { window.location.href = "themes.html"; });
  }

  // Author Paid Story Submission Modal
  const openSubmitStoryBtn = document.getElementById("openSubmitStoryBtn");
  const subAuthorEmailInput = document.getElementById("subAuthorEmail");
  const subAuthorNameInput = document.getElementById("subAuthorName");
  const subPayMethodSelect = document.getElementById("subPayMethod");
  const subPhoneGroup = document.getElementById("subPhoneGroup");

  function refreshAuthorFeeDisplay() {
    const u = store.getCurrentUser();
    const emailVal = (subAuthorEmailInput && subAuthorEmailInput.value.trim()) || (u && u.email) || "";
    const fee = store.getFeeForAuthor(emailVal);
    const coinsEl = document.getElementById("authorFeeCoinsDisplay");
    const tzsEl = document.getElementById("authorFeeTzsDisplay");
    if (coinsEl) coinsEl.textContent = `${fee.submissionCoins} Coins`;
    if (tzsEl) tzsEl.textContent = `${fee.submissionTzs.toLocaleString()} TZS`;
    fetch('/api/public/settings',{credentials:'same-origin'}).then(r=>r.json()).then(cfg=>{if(coinsEl&&Number.isFinite(Number(cfg.submissionFeeCoins)))coinsEl.textContent=`${Number(cfg.submissionFeeCoins)} Coins`;}).catch(()=>{});
  }

  if (openSubmitStoryBtn) {
    openSubmitStoryBtn.addEventListener("click", () => {
      const u = store.getCurrentUser();
      if (u) {
        if (subAuthorNameInput && !subAuthorNameInput.value) subAuthorNameInput.value = u.name;
        if (subAuthorEmailInput && !subAuthorEmailInput.value) subAuthorEmailInput.value = u.email;
      }
      refreshAuthorFeeDisplay();
      openModal("submitStoryModal");
    });
  }

  if (subAuthorEmailInput) {
    subAuthorEmailInput.addEventListener("input", refreshAuthorFeeDisplay);
  }

  if (subPayMethodSelect) {
    subPayMethodSelect.addEventListener("change", () => {
      const isCoins = subPayMethodSelect.value === "COINS";
      if (subPhoneGroup) subPhoneGroup.classList.toggle("hidden", isCoins);
    });
  }

  const authorStorySubmitForm = document.getElementById("authorStorySubmitForm");
  if (authorStorySubmitForm) {
    authorStorySubmitForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        await store.submitAuthorStoryPaid({
          authorName: subAuthorNameInput.value.trim(),
          authorEmail: subAuthorEmailInput.value.trim(),
          title: document.getElementById("subStoryTitle").value.trim(),
          category: document.getElementById("subStoryCategory").value,
          synopsis: document.getElementById("subStorySynopsis").value.trim(),
          chapterContent: document.getElementById("subStoryChapter").value.trim(),
          payMethod: subPayMethodSelect.value,
          payPhone: document.getElementById("subPayPhone").value.trim()
        });
        authorStorySubmitForm.reset();
        if (subPhoneGroup) subPhoneGroup.classList.add("hidden");
        closeModal("submitStoryModal");
        renderUserNavbar(() => renderAllHome());
        showToast("Malipo yamekamilika na hadithi yako imetumwa kwa Admin!");
      } catch (err) {
        showToast(err.message);
      }
    });
  }

  let selectedCategory = "all";
  let searchQuery = "";
  let cachedStories = await store.getStories();
  let chapterCounts = {};

  async function refreshChapterCounts() {
    chapterCounts = {};
    for (const s of cachedStories) {
      const chaps = await store.getChaptersByStory(s.id);
      chapterCounts[s.id] = chaps.length;
    }
  }

  await refreshChapterCounts();

  const navBrowse = document.getElementById("navBrowse");
  const navHome = document.getElementById("navHome");
  const viewAllBtn = document.getElementById("viewAllStoriesBtn");
  const backToTop3Btn = document.getElementById("backToTop3Btn");

  function setCatalogView(full) {
    document.getElementById("homeNewStoriesSection").classList.toggle("hidden", full);
    document.getElementById("fullCatalogSection").classList.toggle("hidden", !full);
    if (navBrowse) navBrowse.classList.toggle("active", full);
    if (navHome) navHome.classList.toggle("active", !full);
    renderStories();
  }

  if (navBrowse) navBrowse.addEventListener("click", (e) => { e.preventDefault(); setCatalogView(true); });
  if (navHome) navHome.addEventListener("click", (e) => { e.preventDefault(); setCatalogView(false); });
  if (viewAllBtn) viewAllBtn.addEventListener("click", () => setCatalogView(true));
  if (backToTop3Btn) backToTop3Btn.addEventListener("click", () => setCatalogView(false));

  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.toLowerCase();
      renderStories();
    });
  }

  document.querySelectorAll(".pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      selectedCategory = pill.getAttribute("data-category");
      renderStories();
    });
  });

  window.addEventListener("langChanged", async () => {
    renderUserNavbar(() => renderAllHome());
    await renderAllHome();
  });

  function buildStoryCard(story) {
    const count = chapterCounts[story.id] || 0;
    return `
      <article class="story-card">
        <div class="story-cover" style="background-image: url('${samSafeUrl(story.cover)}')">
          <span class="story-cat-tag">${samEscape(story.category)}</span>
        </div>
        <div class="story-body">
          <div class="v5-row" style="justify-content:space-between;align-items:center"><a href="story.html?id=${encodeURIComponent(story.id)}" class="story-title">${samEscape(story.title)}</a><button type="button" class="btn btn-sm btn-outline" data-fav-story="${samEscape(story.id)}" aria-label="Favorite story">${store.isStoryFavorite(story.id) ? "♥" : "♡"}</button></div>
          <div class="story-meta">✍️ ${samEscape(story.author || APP_CONFIG.DEFAULT_AUTHOR)} &bull; 📚 ${count} Sura &bull; ${store.getStoryStatus(story) === "Completed" ? "✅ Imekamilika" : "🔄 Inaendelea"}</div>
          <p class="story-synopsis">${samEscape(story.synopsis)}</p>
          <a href="story.html?id=${encodeURIComponent(story.id)}" class="btn btn-primary btn-sm btn-block">${t("read_now")}</a>
        </div>
      </article>
    `;
  }

  function renderStories() {
    const newGrid = document.getElementById("newStoriesGrid");
    if (newGrid) {
      newGrid.innerHTML = cachedStories.slice(0, 3).map(buildStoryCard).join("");
    }

    const allGrid = document.getElementById("storiesGrid");
    if (!allGrid) return;

    const filtered = cachedStories.filter((s) => {
      const matchCat = selectedCategory === "all"
        || (selectedCategory === "favorites" ? store.isStoryFavorite(s.id) : s.category === selectedCategory);
      const matchText =
        s.title.toLowerCase().includes(searchQuery) ||
        (s.author || "").toLowerCase().includes(searchQuery) ||
        s.category.toLowerCase().includes(searchQuery) ||
        (s.synopsis || "").toLowerCase().includes(searchQuery);
      return matchCat && matchText;
    });

    if (filtered.length === 0) {
      allGrid.innerHTML = `<p class="muted">Hakuna hadithi iliyopatikana kwa kigezo hicho.</p>`;
      return;
    }

    allGrid.innerHTML = filtered.map(buildStoryCard).join("");
  }

  document.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-fav-story]");
    if (!button) return;
    try { await store.toggleFavoriteStory(button.dataset.favStory); renderStories(); showToast("Hadithi imeongezwa/kuondolewa kwenye Vipendwa."); }
    catch (error) { showToast(error.message); }
  });

  async function renderComingSoon() {
    const container = document.getElementById("comingSoonGrid");
    if (!container) return;
    const list = await store.getComingSoon();
    container.innerHTML = list
      .map(
        (item) => `
        <div class="coming-card">
          <span class="badge">${samEscape(item.eta)}</span>
          <h4>${samEscape(item.title)}</h4>
          <div class="muted small">Kategoria: ${samEscape(item.category)}</div>
          <p class="small muted" style="margin-top:6px;">${samEscape(item.note)}</p>
        </div>
      `
      )
      .join("");
  }

  async function renderAds() {
    const container = document.getElementById("adsGrid");
    if (!container) return;
    try {
      const response = await fetch('/api/ads', { credentials:'same-origin', cache:'no-store' });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Ads zimezimwa.');
      container.innerHTML = (result.ads || []).map(ad => `
        <div class="ad-card"><div class="small muted">SPONSORED · ${samEscape(ad.sponsor)}</div><h4>${samEscape(ad.title)}</h4><p class="small muted">${samEscape(ad.summary || '')}</p><a class="btn btn-sm btn-outline" href="${samSafeUrl(ad.url)}" target="_blank" rel="noopener noreferrer">Tembelea sponsor</a></div>
      `).join('') || '<div class="ad-card"><div class="small muted">SAM STORIES · TAARIFA</div><h4>Karibu SAM STORIES</h4><p class="small muted">Soma hadithi mpya au jiunge nasi kama mwandishi. Matangazo ya wadhamini yataonekana hapa yakiongezwa na Admin.</p><a class="btn btn-sm btn-outline" href="author-studio.html">Tuma Hadithi</a> <a class="btn btn-sm btn-outline" href="bookstore.html">Fungua Bookstore</a></div>';
    } catch (error) { container.textContent = error.message; }
  }


  async function renderAllHome() {
    await renderContinueReadingBanner();
    const footerAdm = document.getElementById("footerAdminLink");
    if (footerAdm) footerAdm.classList.add("hidden");
    renderStories();
    await renderComingSoon();
    await renderAds();
    renderPaymentDetails();
    await renderAdminChatFeed();
    await renderReadersRoomFeed();
  }

  await renderAllHome();
});
