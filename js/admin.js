document.addEventListener("DOMContentLoaded", async () => {
  initTheme();
  applyTranslations();
  await store.refreshAdminRole();

  const modeBadge = document.getElementById("storageModeBadge");
  if (modeBadge) {
    modeBadge.textContent = "🔐 Node Backend · Local Data";
  }

  const loginGate = document.getElementById("adminLoginGate");
  const dashboardContent = document.getElementById("adminDashboardContent");
  const adminLogoutBtn = document.getElementById("adminLogoutBtn");

  function syncAdminGateView() {
    const authed = store.isAdminAuthenticated();
    if (loginGate) loginGate.classList.toggle("hidden", authed);
    if (dashboardContent) dashboardContent.classList.toggle("hidden", !authed);
    if (adminLogoutBtn) adminLogoutBtn.classList.toggle("hidden", !authed);
  }

  // Wire up Admin Quick Buttons (Kiminyio -> Eneo Husika)
  document.querySelectorAll(".admin-jump-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      document.querySelectorAll(".admin-jump-btn").forEach((b) => b.classList.remove("active-jump"));
      btn.classList.add("active-jump");

      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      targetEl.classList.remove("admin-section-highlight");
      void targetEl.offsetWidth;
      targetEl.classList.add("admin-section-highlight");
    });
  });

  const adminLoginForm = document.getElementById("adminLoginForm");
  if (adminLoginForm) {
    adminLoginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        await store.authenticateAdmin({
          email: document.getElementById("adminGateEmail").value.trim(),
          password: document.getElementById("adminGatePin").value
        });
      
  syncAdminGateView();
        await bootAdminDashboard();
        showToast("Karibu Admin Studio, Samson Isack!");
      } catch (err) {
        showToast(err.message);
      }
    });
  }

  if (adminLogoutBtn) {
    adminLogoutBtn.addEventListener("click", async () => {
      await store.logoutAdmin();
    
  syncAdminGateView();
      showToast("Umetoka kwenye Admin Studio.");
    });
  }

  function renderRevenueDashboard() {
    const summary = store.getRevenueSummary();
    document.getElementById("totalRevenueTzs").textContent = `${summary.totalCreatorTzs.toLocaleString()} TZS`;
    document.getElementById("coinSalesTzs").textContent = `${summary.totalCoinSalesTzs.toLocaleString()} TZS`;
    document.getElementById("adRevenueTzs").textContent = `${summary.totalAdRevenueTzs.toLocaleString()} TZS`;

    const logs = store.getRevenueLogs();
    const logContainer = document.getElementById("revenueLogsList");
    if (!logContainer) return;

    if (logs.length === 0) {
      logContainer.innerHTML = `<p class="muted small">Bado hakuna muamala wa malipo au utazamaji wa Ad uliofanyika.</p>`;
      return;
    }

    logContainer.innerHTML = logs
      .map(
        (l) => `
        <div class="admin-story-row">
          <div>
            <strong>${l.title}</strong>
            <div class="small muted">Mtumiaji: ${l.buyerOrReader} &bull; ${l.createdAt}</div>
          </div>
          <div style="text-align:right;">
            <span class="status-pill status-free">+${Number(l.creatorRevenueTzs || 0).toLocaleString()} TZS</span>
            ${l.coinsGiven ? `<div class="small muted">Coins zilizotolewa: +${l.coinsGiven}</div>` : ""}
          </div>
        </div>
      `
      )
      .join("");
  }

  async function loadPaymentDetailsForm() {
    try { const response=await fetch('/api/payment-details',{credentials:'same-origin',cache:'no-store'});const data=await response.json();if(!response.ok)throw new Error(data.error||'Imeshindwa kusoma Payment Details.');const p=data.paymentDetails||{};
      document.getElementById('payDetailNmb').value=p.nmb||'';document.getElementById('payDetailHalopesa').value=p.halopesa||'';document.getElementById('payDetailAirtel').value=p.airtel||'';document.getElementById('payDetailTigopesa').value=p.tigopesa||'';document.getElementById('payDetailVodacom').value=p.vodacom||'';
    } catch(err) { showToast(err.message); }
  }

  document.getElementById('paymentDetailsForm').addEventListener('submit', async (e) => {
    e.preventDefault();const paymentDetails={nmb:document.getElementById('payDetailNmb').value.trim(),halopesa:document.getElementById('payDetailHalopesa').value.trim(),airtel:document.getElementById('payDetailAirtel').value.trim(),tigopesa:document.getElementById('payDetailTigopesa').value.trim(),vodacom:document.getElementById('payDetailVodacom').value.trim()};
    try{const response=await fetch('/api/admin/payment-details',{method:'PUT',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(paymentDetails)});const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||'Imeshindwa kuhifadhi Payment Details.');showToast('Payment Details zimehifadhiwa kwenye server.');}catch(err){showToast(err.message)}
  });

  async function refreshAdminChatInbox() {
    const counts = store.getUnreadCounts();
    const badge = document.getElementById("adminChatUnreadBadge");
    if (badge) {
      badge.textContent = counts.adminUnread > 0 ? `${counts.adminUnread} Ujumbe Mpya` : "Hakuna Mpya";
      badge.classList.toggle("has-unread", counts.adminUnread > 0);
    }

    const box = document.getElementById("adminDirectInbox");
    if (!box) return;
    const chats = await store.getAdminChats();
    box.innerHTML = chats
      .map(
        (c) => `
        <div class="inbox-card ${c.unreadForAdmin ? "unread-card" : ""}">
          <div class="comment-header">
            <strong>${c.unreadForAdmin ? "🔴 " : ""}💬 ${c.senderName}</strong>
            <span class="muted small">${c.createdAt}</span>
          </div>
          <p style="margin:6px 0;">${c.message}</p>
          ${c.adminReply ? `<div class="admin-reply-box"><strong>✍️ Jibu Lako:</strong> ${c.adminReply}</div>` : ""}
          <div class="reply-inline-form" style="margin-top:8px;">
            <input type="text" class="adm-chat-reply-input" data-id="${c.id}" placeholder="Jibu ujumbe huu..." value="${c.adminReply || ""}" />
            <button type="button" class="btn btn-sm btn-primary send-adm-chat-reply" data-id="${c.id}">Jibu</button>
          </div>
        </div>
      `
      )
      .join("");

    document.querySelectorAll(".send-adm-chat-reply").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-id");
        const input = document.querySelector(`.adm-chat-reply-input[data-id="${id}"]`);
        const text = input ? input.value.trim() : "";
        if (!text) return;
        await store.replyToAdminChat(id, text);
        await refreshAdminChatInbox();
        showToast("Jibu la Chat with Admin limetumwa!");
      });
    });
  }

  async function refreshReadersRoomInbox() {
    const counts = store.getUnreadCounts();
    const badge = document.getElementById("roomChatUnreadBadge");
    if (badge) {
      badge.textContent = counts.roomUnread > 0 ? `${counts.roomUnread} Ujumbe Mpya` : "Hakuna Mpya";
      badge.classList.toggle("has-unread", counts.roomUnread > 0);
    }

    const box = document.getElementById("readersRoomInbox");
    if (!box) return;
    const chats = await store.getReadersRoomChats();
    box.innerHTML = chats
      .map(
        (c) => `
        <div class="inbox-card ${c.unreadForAdmin ? "unread-card" : ""}">
          <div class="comment-header">
            <strong>${c.unreadForAdmin ? "🔴 " : ""}👥 ${c.senderName}</strong>
            <span class="muted small">${c.createdAt}</span>
          </div>
          <p style="margin:6px 0;">${c.message}</p>
          ${c.adminReply ? `<div class="admin-reply-box"><strong>✍️ Jibu Lako:</strong> ${c.adminReply}</div>` : ""}
          <div class="reply-inline-form" style="margin-top:8px;">
            <input type="text" class="room-chat-reply-input" data-id="${c.id}" placeholder="Jibu kwenye chat ya wasomaji..." value="${c.adminReply || ""}" />
            <button type="button" class="btn btn-sm btn-outline send-room-chat-reply" data-id="${c.id}">Jibu</button>
          </div>
        </div>
      `
      )
      .join("");

    document.querySelectorAll(".send-room-chat-reply").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-id");
        const input = document.querySelector(`.room-chat-reply-input[data-id="${id}"]`);
        const text = input ? input.value.trim() : "";
        if (!text) return;
        await store.replyToReadersRoomChat(id, text);
        await refreshReadersRoomInbox();
        showToast("Jibu limetumwa kwenye Readers Chat Inbox!");
      });
    });
  }

  async function refreshAdminLists() {
    const stories = await store.getStories();
    const select = document.getElementById("selectStoryForChapter");
    select.innerHTML = stories
      .map((s) => `<option value="${s.id}">${s.title} (${s.category})</option>`)
      .join("");

    const pdfSelect = document.getElementById("selectStoryForPdf");
    if (pdfSelect) {
      pdfSelect.innerHTML = stories
        .map((s) => `<option value="${s.id}">${s.title} — PDF: ${store.getStoryPdfPrice(s)} Coins</option>`)
        .join("");
      if (stories.length > 0) {
        document.getElementById("editStoryPdfCoins").value = store.getStoryPdfPrice(stories[0]);
        const stEl = document.getElementById("editStoryStatus");
        const bnEl = document.getElementById("editStoryBundleCoins");
        if (stEl) stEl.value = store.getStoryStatus(stories[0]);
        if (bnEl) bnEl.value = store.getStoryBundlePrice(stories[0]);
      }
    }

    if (stories.length > 0) {
      const chaps = await store.getChaptersByStory(stories[0].id);
      document.getElementById("chapterNumber").value = chaps.length + 1;
    }

    const listContainer = document.getElementById("adminStoriesList");
    const rows = [];
    for (const s of stories) {
      const chaps = await store.getChaptersByStory(s.id);
      rows.push(`
        <div class="admin-story-row">
          <div>
            <strong>${s.title}</strong> <span class="badge">${s.category}</span>
            <div class="muted small">✍️ ${s.author || APP_CONFIG.DEFAULT_AUTHOR} &bull; 📚 ${chaps.length} Sura &bull; 📄 PDF: ${store.getStoryPdfPrice(s)} Coins</div>
          </div>
          <div style="display:flex; gap:8px;">
            <a href="story.html?id=${s.id}" class="btn btn-sm btn-outline">Tazama</a>
            <button class="btn btn-sm btn-outline delete-story-btn" data-id="${s.id}" style="color:#dc2626;">Futa</button>
          </div>
        </div>
      `);
    }
    listContainer.innerHTML = rows.join("");

    document.querySelectorAll(".delete-story-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (confirm("Una uhakika unataka kufuta hadithi hii na sura zake zote?")) {
          await store.deleteStory(btn.getAttribute("data-id"));
          await refreshAdminLists();
          showToast("Hadithi imefutwa.");
        }
      });
    });

    await refreshComingSoonAdmin();
    await refreshAdminChatInbox();
    await refreshReadersRoomInbox();
    renderRevenueDashboard();
  }

  async function refreshComingSoonAdmin() {
    const box = document.getElementById("adminComingSoonList");
    if (!box) return;
    const list = await store.getComingSoon();
    box.innerHTML = list
      .map(
        (item) => `
        <div class="admin-story-row">
          <div><strong>${item.title}</strong> (${item.category}) — <span class="muted small">${item.eta}</span></div>
          <button class="btn btn-sm btn-outline del-cs-btn" data-id="${item.id}" style="color:#dc2626;">Futa</button>
        </div>
      `
      )
      .join("");

    document.querySelectorAll(".del-cs-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        await store.deleteComingSoon(btn.getAttribute("data-id"));
        await refreshComingSoonAdmin();
        showToast("Tangazo la Coming Soon limeondolewa.");
      });
    });
  }

  document.getElementById("selectStoryForChapter").addEventListener("change", async (e) => {
    const chaps = await store.getChaptersByStory(e.target.value);
    document.getElementById("chapterNumber").value = chaps.length + 1;
  });

  document.getElementById("newStoryForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = document.getElementById("storyTitle").value.trim();
    const category = document.getElementById("storyCategory").value;
    const author = document.getElementById("storyAuthor").value.trim() || APP_CONFIG.DEFAULT_AUTHOR;
    const cover = document.getElementById("storyCover").value.trim();
    const coverFileInput = document.getElementById("storyCoverFile");
    const coverFile = coverFileInput && coverFileInput.files ? coverFileInput.files[0] : null;
    const pdfUnlockCoins = document.getElementById("storyPdfCoins").value || 30;
    const pdfFileInput = document.getElementById("storyPdfFile");
    const pdfFile = pdfFileInput && pdfFileInput.files ? pdfFileInput.files[0] : null;
    const synopsis = document.getElementById("storySynopsis").value.trim();

    try {
      let pdfFileData = "";
      let pdfFileName = `${title.replace(/[^a-z0-9]/gi, "_")}.pdf`;
      if (pdfFile) {
        pdfFileData = await store.fileToDataUrl(pdfFile);
        pdfFileName = pdfFile.name;
      }
      const createdStory = await store.addStory({ title, author, category, cover, coverFile, synopsis, pdfUnlockCoins, pdfFileName, pdfFileData });
      const firstChapEl = document.getElementById("storyFirstChapterBody");
      const firstChapBody = firstChapEl ? firstChapEl.value.trim() : "";
      if (firstChapBody) {
        await store.addChapter({
          storyId: createdStory.id,
          number: 1,
          title: "Sura ya 1",
          price: 0,
          content: firstChapBody
        });
      }
      e.target.reset();
      document.getElementById("storyAuthor").value = APP_CONFIG.DEFAULT_AUTHOR;
      await refreshAdminLists();
      showToast("Hadithi mpya imechapishwa chini ya mwandishi Samson Isack!");
    } catch (err) {
      showToast(err.message);
    }
  });

  document.getElementById("newChapterForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const storyId = document.getElementById("selectStoryForChapter").value;
    const number = document.getElementById("chapterNumber").value;
    const price = document.getElementById("chapterPrice").value;
    const title = document.getElementById("chapterTitleInput").value.trim();
    const content = document.getElementById("chapterBodyInput").value.trim();

    try {
      await store.addChapter({ storyId, number, title, price, content });
      document.getElementById("chapterTitleInput").value = "";
      document.getElementById("chapterBodyInput").value = "";
      await refreshAdminLists();
      showToast("Sura mpya imechapishwa!");
    } catch (err) {
      showToast(err.message);
    }
  });

  const csForm = document.getElementById("newComingSoonForm");
  if (csForm) {
    csForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const title = document.getElementById("csTitle").value.trim();
      const category = document.getElementById("csCategory").value;
      const eta = document.getElementById("csEta").value.trim() || "Inakuja Hivi Karibuni";
      const note = document.getElementById("csNote").value.trim();
      await store.addComingSoon({ title, category, eta, note });
      e.target.reset();
      await refreshComingSoonAdmin();
      showToast("Tangazo la Coming Soon limeongezwa!");
    });
  }

  const adForm = document.getElementById("newAdForm");
  if (adForm) {
    adForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const title = document.getElementById("adTitle").value.trim();
      const sponsor = document.getElementById("adSponsor").value.trim() || "SAM STORY Ads";
      const summary = document.getElementById("adSummary").value.trim();
      const url = document.getElementById("adUrl").value.trim();
      const response=await fetch('/api/admin/ads',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({title,sponsor,summary,url})});
      const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||'Imeshindwa kuongeza tangazo.');
      e.target.reset();showToast('Tangazo la sponsor limeongezwa. Mapato yatahesabiwa tu na mtandao wa matangazo husika.');
    });
  }

  const resetBtn = document.getElementById("resetDemoBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", async () => {
      if (store.isCloud) {
        showToast("Upo kwenye Cloud Mode.");
        return;
      }
      if (confirm("Hii itarudisha hadithi na data za mwanzo za Demo. Endelea?")) {
        await store.resetDemo();
        loadPaymentDetailsForm();
        await refreshAdminLists();
        showToast("Data za Demo zimerudishwa upya.");
      }
    });
  }

  async function renderAuthorsAndSubmissions() {
    const cfg = store.getAuthorSettings();
    const gCoins = document.getElementById("globalSubCoins");
    const gTzs = document.getElementById("globalSubTzs");
    if (gCoins) gCoins.value = cfg.defaultSubmissionCoins;
    if (gTzs) gTzs.value = cfg.defaultSubmissionTzs;

    const authorsBox = document.getElementById("managedAuthorsList");
    if (authorsBox) {
      if (!cfg.authors || cfg.authors.length === 0) {
        authorsBox.innerHTML = `<p class="muted small">Bado hujaongeza mwandishi maalum. Ada ya jumla (${cfg.defaultSubmissionCoins} Coins / ${cfg.defaultSubmissionTzs.toLocaleString()} TZS) inatumika.</p>`;
      } else {
        authorsBox.innerHTML = cfg.authors
          .map(
            (a) => `
            <div class="admin-story-row">
              <div>
                <strong>✍️ ${a.name}</strong> <span class="muted small">(${a.email})</span>
                <div class="small muted">Ada ya Kutuma: <strong>${a.submissionCoins} Coins</strong> / <strong>${Number(a.submissionTzs).toLocaleString()} TZS</strong> &bull; Salio: <strong>${a.balanceCoins} Coins</strong></div>
              </div>
              <button type="button" class="btn btn-sm btn-outline del-author-btn" data-id="${a.id}" style="color:#dc2626;">Ondoa</button>
            </div>
          `
          )
          .join("");

        document.querySelectorAll(".del-author-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            store.deleteAuthorProfile(btn.getAttribute("data-id"));
            renderAuthorsAndSubmissions();
            showToast("Mwandishi ameondolewa.");
          });
        });
      }
    }

    const subsBox = document.getElementById("authorSubmissionsList");
    if (subsBox) {
      let subs = [];try{subs = await store.getAuthorSubmissions();}catch(err){subsBox.textContent=err.message;}
      if (subs.length === 0) {
        subsBox.innerHTML = `<p class="muted small">Hakuna hadithi iliyotumwa na waandishi wengine bado.</p>`;
      } else {
        subsBox.innerHTML = subs
          .map(
            (sub) => `
            <div class="admin-story-row">
              <div>
                <strong>${sub.title}</strong> <span class="badge">${sub.category}</span>
                <div class="small muted">Mwandishi: ${sub.authorName||sub.author||'Mwandishi'} (${sub.authorEmail||''}) &bull; Ada: <strong>${Number(sub.paidTzs||0).toLocaleString()} TZS</strong> (${sub.payMethod||'Coins / Legacy'})</div>
                <div class="small muted">${sub.synopsis||sub.summary||''}</div>
              </div>
              <div>
                ${
                  ['PUBLISHED','published'].includes(sub.status)
                    ? `<span class="status-pill status-free">Imechapishwa</span>`
                    : `<button type="button" class="btn btn-sm btn-primary publish-sub-btn" data-id="${sub.id}">✅ Chapisha Online</button>`
                }
              </div>
            </div>
          `
          )
          .join("");

        document.querySelectorAll(".publish-sub-btn").forEach((btn) => {
          btn.addEventListener("click", async () => {
            try {
              await store.approveAndPublishSubmission(btn.getAttribute("data-id"));
              renderAuthorsAndSubmissions();
              await refreshAdminLists();
              showToast("Hadithi ya mwandishi imechapishwa online!");
            } catch (err) {
              showToast(err.message);
            }
          });
        });
      }
    }
  }

  const globalAuthorFeeForm = document.getElementById("globalAuthorFeeForm");
  if (globalAuthorFeeForm) {
    globalAuthorFeeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      store.updateGlobalAuthorFee({
        defaultSubmissionCoins: document.getElementById("globalSubCoins").value,
        defaultSubmissionTzs: document.getElementById("globalSubTzs").value
      });
      renderAuthorsAndSubmissions();
      showToast("Ada ya jumla ya kutuma hadithi imesasishwa!");
    });
  }

  const upsertAuthorForm = document.getElementById("upsertAuthorForm");
  if (upsertAuthorForm) {
    upsertAuthorForm.addEventListener("submit", (e) => {
      e.preventDefault();
      try {
        store.upsertAuthorProfile({
          name: document.getElementById("authProfName").value,
          email: document.getElementById("authProfEmail").value,
          submissionCoins: document.getElementById("authProfSubCoins").value,
          submissionTzs: document.getElementById("authProfSubTzs").value,
          balanceCoins: document.getElementById("authProfBalCoins").value
        });
        e.target.reset();
        renderAuthorsAndSubmissions();
        showToast("Taarifa za mwandishi zimehifadhiwa!");
      } catch (err) {
        showToast(err.message);
      }
    });
  }

  const selectStoryForPdf = document.getElementById("selectStoryForPdf");
  if (selectStoryForPdf) {
    selectStoryForPdf.addEventListener("change", async (e) => {
      const s = await store.getStoryById(e.target.value);
      if (s) {
        document.getElementById("editStoryPdfCoins").value = store.getStoryPdfPrice(s);
        const stEl = document.getElementById("editStoryStatus");
        const bnEl = document.getElementById("editStoryBundleCoins");
        if (stEl) stEl.value = store.getStoryStatus(s);
        if (bnEl) bnEl.value = store.getStoryBundlePrice(s);
      }
    });
  }

  const storyPdfManageForm = document.getElementById("storyPdfManageForm");
  if (storyPdfManageForm) {
    storyPdfManageForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const storyId = document.getElementById("selectStoryForPdf").value;
      const pdfUnlockCoins = document.getElementById("editStoryPdfCoins").value;
      const fInput = document.getElementById("editStoryPdfFile");
      const file = fInput && fInput.files ? fInput.files[0] : null;
      try {
        let pdfFileData = "";
        let pdfFileName = "";
        if (file) {
          pdfFileData = await store.fileToDataUrl(file);
          pdfFileName = file.name;
        }
        await store.updateStoryPdfSettings(storyId, { pdfUnlockCoins, pdfFileName, pdfFileData });
        const stVal = document.getElementById("editStoryStatus") ? document.getElementById("editStoryStatus").value : "Ongoing";
        const bnVal = document.getElementById("editStoryBundleCoins") ? document.getElementById("editStoryBundleCoins").value : 60;
        await store.updateStoryExtras(storyId, { status: stVal, bundleCoins: bnVal });
        if (fInput) fInput.value = "";
        await refreshAdminLists();
        showToast("Bei na faili la PDF vimehifadhiwa!");
      } catch (err) {
        showToast(err.message);
      }
    });
  }

  async function bootAdminDashboard() {
    await loadPaymentDetailsForm();
    try { const migration=await store.migrateLocalContentToServer(); if(migration.addedStories||migration.addedSubmissions||migration.addedComingSoon)showToast(`Data za awali zimehamishwa: ${migration.addedStories} hadithi, ${migration.addedSubmissions||0} maombi.`); } catch(err) { console.warn('Local content migration:',err.message); }
    await renderAuthorsAndSubmissions();
    await refreshAdminLists();
  }


  syncAdminGateView();
  if (store.isAdminAuthenticated()) {
    await bootAdminDashboard();
  }
});
