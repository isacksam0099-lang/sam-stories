const storyEsc = (v="") => String(v).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const storyUrl = (v="") => /^https:\/\//i.test(String(v)) ? String(v).replace(/[\"'()]/g, c => encodeURIComponent(c)) : "";
document.addEventListener("DOMContentLoaded", async () => {
  initTheme();
  applyTranslations();
  await store.initSession();

  const params = new URLSearchParams(window.location.search);
  const storyId = params.get("id");
  const story = await store.getStoryById(storyId);

  if (!story) {
    document.getElementById("storyDetailContainer").innerHTML =
      `<p>Hadithi haikupatikana. <a href="index.html">Rudi Nyumbani</a></p>`;
    return;
  }

  let chapters = await store.getChaptersByStory(story.id);
  let pendingUnlockChapter = null;

  async function renderAll() {
    chapters = await store.getChaptersByStory(story.id);
    renderStoryDetail();
    renderChapters();
    await renderComments();
  }

  setupModalsAndAuth(renderAll);

  const langBtn = document.getElementById("langToggle");
  if (langBtn) langBtn.addEventListener("click", toggleLanguage);
  window.addEventListener("langChanged", async () => {
    renderUserNavbar(renderAll);
    await renderAll();
  });

  function renderStoryDetail() {
    document.title = `${story.title} — SAM STORY`;
    const pdfUnlocked = store.isPdfUnlocked(story.id);
    const pdfCost = store.getStoryPdfPrice(story);
    const progress = store.getReadingProgress(story.id);
    document.getElementById("storyDetailContainer").innerHTML = `
      <img src="${storyUrl(story.cover)}" alt="${storyEsc(story.title)}" class="detail-cover" />
      <div class="detail-info">
        <span class="badge">${storyEsc(story.category)}</span>
        <span class="badge">${store.getStoryStatus(story) === "Completed" ? "✅ Imekamilika" : "🔄 Inaendelea"}</span>
        <h1>${storyEsc(story.title)}</h1>
        <div class="detail-stats">
          <span>✍️ ${storyEsc(story.author || APP_CONFIG.DEFAULT_AUTHOR)}</span>
          <span>📚 ${chapters.length} Sura</span>
          <span>❤️ ${story.likes} Likes</span>
        </div>
        <p>${storyEsc(story.synopsis)}</p>
        <div style="margin-top: 20px; display:flex; gap:10px; flex-wrap:wrap;">
          ${
            chapters.length > 0
              ? `<a href="reader.html?storyId=${story.id}&chapterId=${chapters[0].id}" class="btn btn-primary">📖 Soma Sura ya 1</a>`
              : ""
          }
          ${
            progress
              ? `<a href="reader.html?storyId=${story.id}&chapterId=${progress.chapterId}" class="btn btn-outline">⏩ Endelea: ${progress.chapterTitle}</a>`
              : ""
          }
          <button type="button" id="storyPdfActionBtn" class="btn btn-outline" disabled>📄 PDF — Coming Soon</button>
          <button type="button" id="storyBundleActionBtn" class="btn btn-outline" disabled>📦 Bundle — Coming Soon</button>
          <button type="button" id="storyFavActionBtn" class="btn btn-outline">
            ${store.isStoryFavorite(story.id) ? "⭐ Imehifadhiwa" : "☆ Hifadhi"}
          </button>
        </div>
      </div>
    `;
    const pdfBtn = document.getElementById("storyPdfActionBtn");
    if (pdfBtn) {
      pdfBtn.addEventListener("click", () => handleStoryPdfAction());
    }
    const bundleBtn = document.getElementById("storyBundleActionBtn");
    if (bundleBtn) {
      bundleBtn.addEventListener("click", () => handleStoryBundleAction());
    }
    const favBtn = document.getElementById("storyFavActionBtn");
    if (favBtn) {
      favBtn.addEventListener("click", async () => {
        try {
          const added = await store.toggleFavoriteStory(story.id);
          renderStoryDetail();
          showToast(added ? "Imehifadhiwa kwenye Vipendwa!" : "Imeondolewa kwenye Vipendwa.");
        } catch (err) {
          showToast(err.message);
        }
      });
    }

    function handleStoryBundleAction() {
      const user = store.getCurrentUser();
      if (!user) {
        openModal("authModal");
        showToast("Ingia kwenye akaunti kwanza ili kufungua kifurushi cha hadithi nzima.");
        return;
      }
      const bCost = store.getStoryBundlePrice(story);
      document.getElementById("bundleModalStoryTitle").textContent = `${story.title} — Sura zote (${chapters.length} Sura)`;
      document.getElementById("bundleCostDisplay").textContent = `${bCost} Coins`;
      document.getElementById("bundleUserBalanceDisplay").textContent = `${user.coins} Coins`;

      const confirmB = document.getElementById("confirmUnlockBundleBtn");
      const needB = document.getElementById("needMoreCoinsBundleBtn");
      if (user.coins >= bCost) {
        confirmB.classList.remove("hidden");
        needB.classList.add("hidden");
      } else {
        confirmB.classList.add("hidden");
        needB.classList.remove("hidden");
      }
      openModal("bundleUnlockModal");
    }

    const confirmUnlockBundleBtn = document.getElementById("confirmUnlockBundleBtn");
    if (confirmUnlockBundleBtn) {
      confirmUnlockBundleBtn.addEventListener("click", async () => {
        try {
          await store.unlockFullStoryBundle(story.id, chapters);
          closeModal("bundleUnlockModal");
          renderUserNavbar(renderAll);
          await renderAll();
          showToast("Sura zote za hadithi zimefunguliwa!");
        } catch (err) {
          showToast(err.message);
        }
      });
    }

    const needMoreCoinsBundleBtn = document.getElementById("needMoreCoinsBundleBtn");
    if (needMoreCoinsBundleBtn) {
      needMoreCoinsBundleBtn.addEventListener("click", () => {
        closeModal("bundleUnlockModal");
        openModal("coinsModal");
      });
    }
  }

  function triggerPdfFileDownload() {
    const fileName = story.pdfFileName || `${story.title.replace(/[^a-z0-9]/gi, "_")}.pdf`;
    if (story.pdfFileData && story.pdfFileData.startsWith("data:")) {
      const a = document.createElement("a");
      a.href = story.pdfFileData;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast(`Inapakua ${fileName}...`);
      return;
    }

    // Generate clean printable/downloadable full story PDF text file if Admin didn't upload custom binary PDF
    const fullText = [
      `SAM STORY — ${story.title.toUpperCase()}`,
      `Mwandishi: ${story.author || APP_CONFIG.DEFAULT_AUTHOR}`,
      `Kategoria: ${story.category}`,
      `====================================================`,
      ``,
      `MUHTASARI:`,
      story.synopsis,
      ``,
      ...chapters.map((c) => `
--- ${c.title} ---

${c.content}
`)
    ].join("\n");

    const blob = new Blob([fullText], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName.endsWith(".pdf") ? fileName : `${fileName}.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    showToast(`PDF ya "${story.title}" imepakuliwa!`);
  }

  function handleStoryPdfAction() {
    if (store.isPdfUnlocked(story.id)) {
      triggerPdfFileDownload();
      return;
    }
    const user = store.getCurrentUser();
    if (!user) {
      openModal("authModal");
      showToast("Ingia kwenye akaunti kwanza ili kufungua na kupakua PDF ya hadithi.");
      return;
    }
    const cost = store.getStoryPdfPrice(story);
    document.getElementById("pdfModalStoryTitle").textContent = `${story.title} (${story.pdfFileName || "PDF"})`;
    document.getElementById("pdfCostDisplay").textContent = `${cost} Coins`;
    document.getElementById("pdfUserBalanceDisplay").textContent = `${user.coins} Coins`;

    const confirmBtn = document.getElementById("confirmUnlockPdfBtn");
    const topupBtn = document.getElementById("needMoreCoinsPdfBtn");
    if (user.coins >= cost) {
      confirmBtn.classList.remove("hidden");
      topupBtn.classList.add("hidden");
    } else {
      confirmBtn.classList.add("hidden");
      topupBtn.classList.remove("hidden");
    }
    openModal("pdfUnlockModal");
  }

  const confirmUnlockPdfBtn = document.getElementById("confirmUnlockPdfBtn");
  if (confirmUnlockPdfBtn) {
    confirmUnlockPdfBtn.addEventListener("click", async () => {
      try {
        await store.unlockStoryPdf(story.id);
        closeModal("pdfUnlockModal");
        renderUserNavbar(renderAll);
        renderStoryDetail();
        showToast("PDF imefunguliwa kwa Coins! Inaanza kupakua...");
        triggerPdfFileDownload();
      } catch (err) {
        showToast(err.message);
      }
    });
  }

  const needMoreCoinsPdfBtn = document.getElementById("needMoreCoinsPdfBtn");
  if (needMoreCoinsPdfBtn) {
    needMoreCoinsPdfBtn.addEventListener("click", () => {
      closeModal("pdfUnlockModal");
      openModal("coinsModal");
    });
  }

  function renderChapters() {
    document.getElementById("chapterCountBadge").textContent = `${chapters.length} Sura`;
    const listEl = document.getElementById("chaptersList");
    if (chapters.length === 0) {
      listEl.innerHTML = `<p class="muted">Bado hakuna sura zilizochapishwa kwa hadithi hii.</p>`;
      return;
    }

    listEl.innerHTML = chapters
      .map((chap) => {
        const unlocked = store.isChapterUnlocked(chap);
        let badgeHtml = "";
        if (Number(chap.price) === 0) {
          badgeHtml = `<span class="status-pill status-free">${t("status_free")}</span>`;
        } else if (unlocked) {
          badgeHtml = `<span class="status-pill status-unlocked">🔓 ${t("status_unlocked")}</span>`;
        } else {
          badgeHtml = `<span class="status-pill status-locked">🔒 ${chap.price} Coins</span>`;
        }

        return `
          <div class="chapter-item" data-chap-id="${storyEsc(chap.id)}">
            <div><strong>${storyEsc(chap.title)}</strong> ${chap.id.startsWith("chap-") && Number(chap.id.split("-")[1]) > 10000 ? `<span class="badge">Mpya</span>` : ""}</div>
            <div>${badgeHtml}</div>
          </div>
        `;
      })
      .join("");

    document.querySelectorAll(".chapter-item").forEach((item) => {
      item.addEventListener("click", () => {
        const chapId = item.getAttribute("data-chap-id");
        const chap = chapters.find((c) => c.id === chapId);
        if (!chap) return;
        if (store.isChapterUnlocked(chap)) {
          window.location.href = `reader.html?storyId=${story.id}&chapterId=${chap.id}`;
        } else {
          openUnlockPrompt(chap);
        }
      });
    });
  }

  function openUnlockPrompt(chap) {
    const user = store.getCurrentUser();
    if (!user) {
      openModal("authModal");
      showToast("Ingia kwenye akaunti kwanza ili kufungua sura hii.");
      return;
    }

    pendingUnlockChapter = chap;
    document.getElementById("unlockDescription").textContent = chap.title;
    document.getElementById("unlockCostDisplay").textContent = `${chap.price} Coins`;
    document.getElementById("userBalanceDisplay").textContent = `${user.coins} Coins`;

    const confirmBtn = document.getElementById("confirmUnlockBtn");
    const topupBtn = document.getElementById("needMoreCoinsBtn");

    if (user.coins >= chap.price) {
      confirmBtn.classList.remove("hidden");
      topupBtn.classList.add("hidden");
    } else {
      confirmBtn.classList.add("hidden");
      topupBtn.classList.remove("hidden");
    }

    openModal("unlockModal");
  }

  document.getElementById("confirmUnlockBtn").addEventListener("click", async () => {
    if (!pendingUnlockChapter) return;
    try {
      await store.unlockChapter(pendingUnlockChapter.id);
      closeModal("unlockModal");
      showToast("Sura imefunguliwa! Inafungua...");
      setTimeout(() => {
        window.location.href = `reader.html?storyId=${story.id}&chapterId=${pendingUnlockChapter.id}`;
      }, 500);
    } catch (err) {
      showToast(err.message);
    }
  });

  document.getElementById("needMoreCoinsBtn").addEventListener("click", () => {
    closeModal("unlockModal");
    openModal("coinsModal");
  });

  async function renderComments() {
    const comments = await store.getComments(story.id);
    const container = document.getElementById("commentsList");
    if (comments.length === 0) {
      container.innerHTML = `<p class="muted small">Kuwa wa kwanza kutoa maoni au mapendekezo ya marekebisho!</p>`;
      return;
    }

    container.innerHTML = comments
      .map(
        (c) => `
        <div class="comment-item">
          <div class="comment-header">
            <strong>${storyEsc(c.userName)}</strong>
            <span class="muted">${storyEsc(c.date)}</span>
          </div>
          <p>${storyEsc(c.text)}</p>
          ${c.adminReply ? `<div class="admin-reply-box"><strong>✍️ Jibu la Admin:</strong> ${storyEsc(c.adminReply)}</div>` : ""}
          ${store.isAdminAuthenticated() ? `
            <div class="reply-inline-form" style="margin-top:8px;">
              <input type="text" class="admin-reply-input" data-comment-id="${c.id}" placeholder="Jibu la Admin..." />
              <button type="button" class="btn btn-sm btn-outline send-comment-reply-btn" data-comment-id="${c.id}">Tuma Jibu</button>
            </div>
          ` : ""}
        </div>
      `
      )
      .join("");

    document.querySelectorAll(".send-comment-reply-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const cid = btn.getAttribute("data-comment-id");
        const input = document.querySelector(`.admin-reply-input[data-comment-id="${cid}"]`);
        const replyText = input ? input.value.trim() : "";
        if (!replyText) return;
        await store.replyToComment(cid, replyText);
        await renderComments();
        showToast("Jibu la Admin limehifadhiwa!");
      });
    });
  }

  document.getElementById("commentForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const input = document.getElementById("commentInput");
    const text = input.value.trim();
    if (!text) return;
    await store.addComment(story.id, text);
    input.value = "";
    await renderComments();
    showToast("Maoni yako yametumwa!");
  });

  await renderAll();
  if (params.get("unlockPdf") === "1") {
    handleStoryPdfAction();
  }
});
