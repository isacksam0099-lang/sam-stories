const readerEsc = (v="") => String(v).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
document.addEventListener("DOMContentLoaded", async () => {
  initTheme();
  applyTranslations();
  await store.initSession();

  const params = new URLSearchParams(window.location.search);
  const storyId = params.get("storyId");
  const chapterId = params.get("chapterId");

  const story = await store.getStoryById(storyId);
  if (!story) {
    window.location.href = "index.html";
    return;
  }

  const allChapters = await store.getChaptersByStory(story.id);
  let chapter = chapterId ? await store.getChapterById(chapterId) : null;
  if (!chapter && allChapters.length > 0) {
    chapter = allChapters[0];
  }

  if (!chapter) {
    document.getElementById("backToStoryBtn").href = `story.html?id=${story.id}`;
    document.getElementById("storyTitleLabel").textContent = story.title;
    document.getElementById("chapterTitle").textContent = "Sura ya 1 (Inaandaliwa)";
    document.getElementById("chapterContent").innerHTML = `<p>${readerEsc(story.synopsis || "Hadithi hii bado haijawekewa maudhui ya Sura ya 1. Tafadhali rudi baadaye.")}</p>`;
    return;
  }

  if (!store.isChapterUnlocked(chapter)) {
    alert("Sura hii imefungwa. Tafadhali ifungue kwanza kwenye ukurasa wa hadithi.");
    window.location.href = `story.html?id=${story.id}`;
    return;
  }

  store.saveReadingProgress(story.id, chapter.id, chapter.title);

  document.getElementById("backToStoryBtn").href = `story.html?id=${story.id}`;
  document.getElementById("storyTitleLabel").textContent = story.title;
  document.getElementById("chapterTitle").textContent = chapter.title;
  document.title = `${chapter.title} — ${story.title}`;

  const rawContent = (chapter.content || "").trim();
  const paragraphs = rawContent
    ? rawContent
        .split(/\n+/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => `<p>${readerEsc(p)}</p>`)
        .join("")
    : `<p>${readerEsc(story.synopsis || "Maudhui ya sura hii yanaandaliwa.")}</p>`;
  document.getElementById("chapterContent").innerHTML = paragraphs;

  const currentIndex = allChapters.findIndex((c) => String(c.id) === String(chapter.id));

  // PDF Download / Unlock integration inside Reader
  const readerPdfBtn = document.getElementById("readerPdfBtn");
  if (readerPdfBtn) {
    readerPdfBtn.textContent = "📄 PDF — Coming Soon";
    readerPdfBtn.disabled = true;
    readerPdfBtn.addEventListener("click", () => {
      if (!store.isPdfUnlocked(story.id)) {
        showToast(`PDF ya hadithi hii inahitaji ${pdfCost} Coins. Unapelekwa ukurasa wa hadithi kuifungua...`);
        setTimeout(() => {
          window.location.href = `story.html?id=${story.id}&unlockPdf=1`;
        }, 900);
        return;
      }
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
      const fullText = [
        `SAM STORY — ${story.title.toUpperCase()}`,
        `Mwandishi: ${story.author || APP_CONFIG.DEFAULT_AUTHOR}`,
        `Kategoria: ${story.category}`,
        `====================================================`,
        ``,
        `MUHTASARI:`,
        story.synopsis,
        ``,
        ...allChapters.map((c) => `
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
    });
  }

  const prevBtn = document.getElementById("prevChapterBtn");
  const nextBtn = document.getElementById("nextChapterBtn");

  if (currentIndex > 0) {
    const prevChap = allChapters[currentIndex - 1];
    prevBtn.disabled = false;
    prevBtn.addEventListener("click", () => {
      window.location.href = `reader.html?storyId=${story.id}&chapterId=${prevChap.id}`;
    });
  }

  if (currentIndex < allChapters.length - 1) {
    const nextChap = allChapters[currentIndex + 1];
    nextBtn.disabled = false;
    nextBtn.addEventListener("click", () => {
      if (store.isChapterUnlocked(nextChap)) {
        window.location.href = `reader.html?storyId=${story.id}&chapterId=${nextChap.id}`;
      } else {
        window.location.href = `story.html?id=${story.id}`;
      }
    });
  }

  let fontSize = Number(localStorage.getItem("sam_reader_font")) || 18;
  document.documentElement.style.setProperty("--reader-font-size", fontSize + "px");

  document.getElementById("fontIncBtn").addEventListener("click", () => {
    if (fontSize < 26) {
      fontSize += 2;
      document.documentElement.style.setProperty("--reader-font-size", fontSize + "px");
      localStorage.setItem("sam_reader_font", fontSize);
    }
  });

  document.getElementById("fontDecBtn").addEventListener("click", () => {
    if (fontSize > 14) {
      fontSize -= 2;
      document.documentElement.style.setProperty("--reader-font-size", fontSize + "px");
      localStorage.setItem("sam_reader_font", fontSize);
    }
  });

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 100;
    document.getElementById("readingProgress").style.width = pct + "%";
  });

  const readerContainer = document.getElementById("readerContainer");
  readerContainer.addEventListener("contextmenu", (e) => e.preventDefault());
  readerContainer.addEventListener("copy", (e) => {
    e.preventDefault();
    showToast("Kunakili maandishi kumezuiwa kulinda hakimiliki ya mwandishi.");
  });
});
