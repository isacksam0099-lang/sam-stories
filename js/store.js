const STORAGE_KEY = "sam_story_v4_db";
const FIRST_TIME_DEVICE_KEY = "sam_story_v4_first_bonus_claimed";

const DEFAULT_SEED_DATA = {
  paymentDetails: { nmb: "", halopesa: "", airtel: "", tigopesa: "", vodacom: "" },
  stories: [
    {
      id: "story-1",
      title: "Kivuli cha Bandari ya Dar",
      author: "Samson Isack",
      category: "Mystery",
      cover: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
      synopsis: "Mpelelezi kijana Juma anapokea bahasha isiyo na jina usiku wa mvua kubwa. Ndani yake kuna ramani ya siri inayohusisha meli iliyopotea miaka ishirini iliyopita.",
      likes: 142,
      pdfUnlockCoins: 30,
      pdfFileName: "Kivuli_cha_Bandari_ya_Dar.pdf",
      pdfFileData: "",
      status: "Ongoing",
      bundleCoins: 50,
      createdAt: "2026-12-01"
    },
    {
      id: "story-2",
      title: "Moyo Wa Chuma",
      author: "Samson Isack",
      category: "Action",
      cover: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80",
      synopsis: "Baada ya kusalitiwa na kikosi chake mwenyewe, Tariq analazimika kurejea mjini akiwa na lengo moja tu: kulinda familia yake na kufichua ukweli.",
      likes: 215,
      pdfUnlockCoins: 25,
      pdfFileName: "Moyo_Wa_Chuma.pdf",
      pdfFileData: "",
      status: "Ongoing",
      bundleCoins: 45,
      createdAt: "2026-12-05"
    },
    {
      id: "story-3",
      title: "Barua Kutoka Kisiwani",
      author: "Samson Isack",
      category: "Romance",
      cover: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      synopsis: "Nadia anasafiri kwenda Zanzibar kwa mapumziko mafupi, lakini anakutana na mwandishi wa vitabu ambaye maisha yake yamefungwa na siri ya zamani.",
      likes: 189,
      pdfUnlockCoins: 25,
      pdfFileName: "Barua_Kutoka_Kisiwani.pdf",
      pdfFileData: "",
      status: "Completed",
      bundleCoins: 40,
      createdAt: "2026-12-10"
    },
    {
      id: "story-4",
      title: "Sauti ya Mji wa Chini",
      author: "Samson Isack",
      category: "Sci-Fi",
      cover: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
      synopsis: "Mwaka 2045, mitambo ya mawasiliano inaanza kupokea ishara kutoka chini ya ardhi ya jiji la Dar es Salaam.",
      likes: 120,
      pdfUnlockCoins: 20,
      pdfFileName: "Sauti_ya_Mji_wa_Chini.pdf",
      pdfFileData: "",
      status: "Ongoing",
      bundleCoins: 35,
      createdAt: "2026-11-20"
    }
  ],
  comingSoon: [
    {
      id: "cs-1",
      title: "Mshale wa Usiku Mrefu",
      category: "Action",
      eta: "Inakuja Hivi Karibuni",
      note: "Riwaya mpya na Samson Isack yenye sura 25 za mfululizo."
    },
    {
      id: "cs-2",
      title: "Siri ya Nyumba ya Pembeni",
      category: "Mystery",
      eta: "Inakuja Mwezi Huu",
      note: "Upelelezi mpya wenye misukosuko isiyotabirika."
    },
    {
      id: "cs-3",
      title: "Ahadi ya Alfajiri",
      category: "Drama",
      eta: "Inatayarishwa",
      note: "Hadithi ya familia, urafiki, na matumaini mapya."
    }
  ],
  ads: [
    {
      id: "ad-1",
      title: "Rewarded Ad #1 — SAM STORY Booster",
      sponsor: "SAM STORY Ad Network",
      rewardCoins: 5,
      creatorRevenueTzs: 50,
      summary: "Msomaji anapata +5 Coins baada ya kutazama tangazo, na wewe mwandishi unapata makadirio ya mapato ya tangazo (50 TZS / impression au kulingana na mtandao wa AdSense/AdMob/PropellerAds)."
    },
    {
      id: "ad-2",
      title: "Rewarded Ad #2 — Sura Za Ziada",
      sponsor: "East Africa Digital Ads",
      rewardCoins: 10,
      creatorRevenueTzs: 80,
      summary: "Tangazo maalum la mdhamini: linampa msomaji +10 Coins na kukuongezea mapato ya matangazo."
    }
  ],
  chapters: [
    {
      id: "chap-101",
      storyId: "story-1",
      number: 1,
      title: "Sura ya 1: Bahasha ya Saa Sita Usiku",
      price: 0,
      content: `Mvua ilikuwa ikinyesha kwa kishindo juu ya mabati ya ofisi ndogo ya Juma pale Kariakoo. Saa ya ukutani ilionyesha saa sita na dakika tano usiku. Hakutarajia mgeni yeyote muda huo.\n\nGhafla, mlango uligongwa taratibu. Mara tatu. Juma alipofungua, hakukuwa na mtu kwenye korido—isipokuwa bahasha ya kahawia iliyolowa kidogo pembeni na muhuri mwekundu usio na maandishi.\n\nAlipoifungua, alikuta picha ya zamani ya meli ya mizigo na ujumbe mfupi ulioandikwa kwa mkono: "Ukikubali kutafuta ukweli, usimwamini yeyote mwenye pete ya fedha."`
    },
    {
      id: "chap-102",
      storyId: "story-1",
      number: 2,
      title: "Sura ya 2: Alama Kwenye Gati Namba 4",
      price: 0,
      content: `Asubuhi iliyofuata, Juma alifika mapema katika eneo la bandari. Wafanyakazi walikuwa wakipakia mizigo kama kawaida, lakini macho yake yalikuwa yakitafuta kitu kimoja tu: mtu yeyote mwenye pete ya fedha.`
    },
    {
      id: "chap-103",
      storyId: "story-1",
      number: 3,
      title: "Sura ya 3: Siri ya Chumba cha Chini (VIP)",
      price: 20,
      content: `Usiku ulipoingia tena, Juma aliamua kuingia ndani ya ghala lililotelekezwa karibu na Gati Namba 4. Kwa mwanga hafifu wa tochi ya simu yake, aliona mlango wa chuma uliokuwa umefichwa nyuma ya makasha makubwa.`
    },
    {
      id: "chap-201",
      storyId: "story-2",
      number: 1,
      title: "Sura ya 1: Kurudi Nyumbani",
      price: 0,
      content: `Baada ya miaka mitano nje ya nchi, Tariq alishuka uwanja wa ndege akiwa na begi moja dogo. Hakuna aliyemkaribisha, lakini kila mtaa wa jiji hili ulikuwa bado kwenye kumbukumbu zake.`
    },
    {
      id: "chap-202",
      storyId: "story-2",
      number: 2,
      title: "Sura ya 2: Wito wa Dharura",
      price: 15,
      content: `Simu yake ilianza kuita dakika kumi tu baada ya kuingia hotelini. Sauti upande wa pili ilikuwa ikitetemeka: "Tariq, wamechukua nyaraka zote. Usije nyumbani bila tahadhari."`
    },
    {
      id: "chap-301",
      storyId: "story-3",
      number: 1,
      title: "Sura ya 1: Upepo wa Forodhani",
      price: 0,
      content: `Jioni ya kwanza Stone Town ilikuwa tulivu kuliko alivyotarajia. Nadia aliketi karibu na bahari akisoma kitabu chake.`
    },
    {
      id: "chap-401",
      storyId: "story-4",
      number: 1,
      title: "Sura ya 1: Ishara ya Chini ya Ardhi",
      price: 0,
      content: `Skrini ya rada ilianza kuwaka rangi ya buluu saa nane usiku. Ishara hiyo haikutokea angani—ilitokea mita mia chini ya ardhi.`
    }
  ],
  comments: [
    {
      id: "com-1",
      storyId: "story-1",
      userName: "Kelvin M.",
      text: "Hii hadithi ni kali sana! Kwenye aya ya pili ya sura ya 1 naomba urekebishe neno moja la uchapaji.",
      date: "2026-12-12",
      adminReply: "Asante sana Kelvin! Nimepokea maoni yako na nitalifanyia marekebisho haraka."
    }
  ],
  // Inbox 1: Chat with Admin (direct messages to Admin Samson Isack)
  adminChats: [
    {
      id: "adm-chat-1",
      senderName: "Asha N.",
      message: "Habari Samson, napenda sana hadithi zako. Je sura ya 4 ya Kivuli cha Bandari inatoka lini?",
      adminReply: "Habari Asha! Sura ya 4 ipo mbioni kupakiwa muda si mrefu, asante kwa kusoma.",
      createdAt: "2026-12-14",
      unreadForAdmin: true
    }
  ],
  // Inbox 2: Readers Chat Inbox (wasomaji wenyewe wakichati)
  readersRoomChats: [
    {
      id: "room-chat-1",
      senderName: "Baraka D.",
      message: "Jamani mmesoma sura ya 3 ya Kivuli cha Bandari? Hicho chumba cha chini kina siri gani?",
      adminReply: "",
      createdAt: "2026-12-15",
      unreadForAdmin: true
    }
  ],
  // Revenue & Transactions log for Admin Studio
  revenueLogs: [],
  downloadedThemes: ["light", "dark", "blue"],
  authorSettings: {
    defaultSubmissionCoins: 50,
    defaultSubmissionTzs: 1000,
    authors: []
  },
  authorSubmissions: [],
  withdrawalRequests: [],
  pendingPayments: [],
  // No default demo account: public builds must not ship a known password.
  users: [],
  currentUserId: null
};

class CloudStoryStore {
  constructor() {
    this.isCloud = Boolean(APP_CONFIG.SUPABASE_URL && APP_CONFIG.SUPABASE_ANON_KEY);
    this.sb = null;
    this.sessionUser = null;
    this.profile = null;
    this.unlockedSet = new Set();
    this.adminVerified = false;

    if (this.isCloud && window.supabase) {
      this.sb = window.supabase.createClient(APP_CONFIG.SUPABASE_URL, APP_CONFIG.SUPABASE_ANON_KEY);
    }

    this.localDb = this.loadLocal();
  }

  loadLocal() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_SEED_DATA));
      return JSON.parse(JSON.stringify(DEFAULT_SEED_DATA));
    }
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_SEED_DATA, ...parsed };
  }

  saveLocal() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.localDb));
  }

  async resetDemo() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_SEED_DATA));
    this.localDb = this.loadLocal();
  }

  hasClaimedFirstBonusOnDevice() {
    return localStorage.getItem(FIRST_TIME_DEVICE_KEY) === "1";
  }

  markFirstBonusClaimedOnDevice() {
    localStorage.setItem(FIRST_TIME_DEVICE_KEY, "1");
  }

  getPaymentDetails() {
    return this.localDb.paymentDetails || APP_CONFIG.PAYMENT_DETAILS;
  }

  updatePaymentDetails(newDetails) {
    this.localDb.paymentDetails = { ...this.getPaymentDetails(), ...newDetails };
    this.saveLocal();
  }

  // Themes (3 free built-in + downloadable themes)
  getDownloadedThemes() {
    const base = ["light"];
    const saved = this.localDb.downloadedThemes || base;
    return Array.from(new Set([...base, ...saved]));
  }

  async downloadOrUnlockTheme(themeId) {
    const themeObj = APP_CONFIG.THEMES.find((t) => t.id === themeId);
    if (!themeObj) throw new Error("Theme haikupatikana.");

    const downloaded = this.getDownloadedThemes();
    if (downloaded.includes(themeId) || themeObj.free) {
      this.localDb.downloadedThemes = Array.from(new Set([...downloaded, themeId]));
      this.saveLocal();
      return { ok: true, theme: themeObj };
    }

    const user = this.getCurrentUser();
    if (!user) {
      throw new Error("Ingia kwenye akaunti kwanza ili kutumia Coins kudownload theme hii.");
    }
    if (this.isCloud && user.coins < themeObj.unlockCost) {
      throw new Error(`Salio halitoshi (inahitaji ${themeObj.unlockCost} Coins). Nunua Coins au angalia Ad.`);
    }

    if (!this.isCloud) {
      const response=await fetch('/api/themes/purchase',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({themeId})});const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||'Imeshindwa kununua theme.');this.localDb.downloadedThemes=Array.from(new Set([...downloaded,themeId]));this.saveLocal();await this.initSession();return {ok:true,theme:themeObj,coins:result.coins};
      const lu = this.getLocalCurrentUser();
      lu.coins -= themeObj.unlockCost;
      this.localDb.downloadedThemes = Array.from(new Set([...downloaded, themeId]));
      this.localDb.revenueLogs.unshift({
        id: "rev-" + Date.now(),
        type: "THEME_DOWNLOAD",
        title: `Theme Download: ${themeObj.label}`,
        buyerOrReader: user.name,
        coinsAmount: -themeObj.unlockCost,
        creatorRevenueTzs: themeObj.unlockCost * 10,
        createdAt: new Date().toLocaleString()
      });
      this.saveLocal();
      await this.initSession();
      return { ok: true, theme: themeObj };
    }

    const { data, error } = await this.sb.rpc("unlock_theme_with_coins", { p_coins: themeObj.unlockCost });
    if (error || (data && data.ok === false)) {
      throw new Error((data && data.message) || (error && error.message) || "Imeshindwa kudownload theme.");
    }
    this.localDb.downloadedThemes = Array.from(new Set([...downloaded, themeId]));
    this.saveLocal();
    await this.refreshCloudUserState();
    return { ok: true, theme: themeObj };
  }

  applySelectedTheme(themeId) {
    document.documentElement.setAttribute("data-theme", themeId);
    localStorage.setItem("sam_theme", themeId);
  }

  getSavedReaderAutoCreds() {
    // Older versions stored passwords in browser localStorage. Remove that unsafe data.
    try { localStorage.removeItem("sam_story_v4_reader_autocreds"); } catch (_) {}
    return null;
  }

  saveReaderAutoCreds() {
    // Never persist a reader password in browser storage.
    try { localStorage.removeItem("sam_story_v4_reader_autocreds"); } catch (_) {}
  }

  async initSession() {
    if (!this.isCloud) {
      try {
        if(localStorage.getItem('sam_server_auth_migrated')!=='1'){this.localDb.users=[];this.localDb.currentUserId=null;this.localDb.downloadedThemes=['light'];this.saveLocal();localStorage.setItem('sam_server_auth_migrated','1');}
        const response = await fetch('/api/reader/me', { credentials:'same-origin', cache:'no-store' });
        const payload = await response.json();
        const u = payload.user;
        if (!u) { this.localDb.currentUserId = null; this.localDb.downloadedThemes=['light']; this.profile = null; this.unlockedSet = new Set(); this.saveLocal(); return null; }
        let mirror = (this.localDb.users||[]).find(x => x.id === u.id);
        if (!mirror) { mirror = { id:u.id, name:u.profile?.fullName||u.profile?.username||u.email.split('@')[0], email:u.email, coins:Number(u.coins||0), unlockedChapters:[], unlockedPdfs:[], favoriteStories:[] }; this.localDb.users.push(mirror); }
        mirror.name = u.profile?.fullName || u.profile?.username || mirror.name; mirror.email=u.email; mirror.coins=Number(u.coins||0); mirror.unlockedChapters=u.unlockedChapters||[]; mirror.unlockedPdfs=u.unlockedPdfs||[]; mirror.favoriteStories=u.profile?.favoriteStories||mirror.favoriteStories||[]; mirror.claimedFirstBonus=!!(u.bonusClaimed||Number(u.coins)>=100);
        this.localDb.currentUserId=u.id; this.profile={id:u.id,full_name:mirror.name,email:u.email,coins:mirror.coins}; this.unlockedSet=new Set(mirror.unlockedChapters);try{const themeResponse=await fetch('/api/themes',{credentials:'same-origin'});const themeData=await themeResponse.json();this.localDb.downloadedThemes=['light',...(themeData.themes||[]).filter(t=>t.owned).map(t=>t.id)];}catch{this.localDb.downloadedThemes=['light'];}this.saveLocal();return this.profile;
      } catch (error) { this.profile=null; this.unlockedSet=new Set(); return null; }
    }

    const { data: { session } } = await this.sb.auth.getSession();
    this.sessionUser = session ? session.user : null;
    await this.refreshCloudUserState();
    return this.profile;
  }

  async refreshCloudUserState() {
    if (!this.isCloud) return this.profile;
    if (!this.sessionUser) {
      this.profile = null;
      this.unlockedSet = new Set();
      return null;
    }

    const alreadyClaimed = this.hasClaimedFirstBonusOnDevice();
    const initialCoins = alreadyClaimed ? 0 : APP_CONFIG.FIRST_TIME_BONUS_COINS;

    const { data: prof } = await this.sb
      .from("profiles")
      .select("*")
      .eq("id", this.sessionUser.id)
      .single();

    if (prof) {
      this.profile = { ...prof, email: this.sessionUser.email };
    } else {
      const fallbackName = this.sessionUser.user_metadata?.full_name || this.sessionUser.email.split("@")[0];
      const { data: created } = await this.sb
        .from("profiles")
        .upsert({
          id: this.sessionUser.id,
          full_name: fallbackName,
          email: this.sessionUser.email,
          coins: initialCoins
        })
        .select()
        .single();
      if (!alreadyClaimed) this.markFirstBonusClaimedOnDevice();
      this.profile = created || {
        id: this.sessionUser.id,
        full_name: fallbackName,
        email: this.sessionUser.email,
        coins: initialCoins
      };
    }

    const { data: unlocks } = await this.sb
      .from("unlocked_chapters")
      .select("chapter_id")
      .eq("user_id", this.sessionUser.id);

    this.unlockedSet = new Set((unlocks || []).map((r) => r.chapter_id));
    return this.profile;
  }

  getCurrentUser() {
    if (this.isCloud) {
      if (!this.profile) return null;
      return {
        id: this.profile.id,
        name: this.profile.full_name || this.profile.email,
        email: this.profile.email,
        coins: Number(this.profile.coins || 0),
        unlockedChapters: Array.from(this.unlockedSet)
      };
    }
    const u = this.getLocalCurrentUser();
    return u ? { ...u } : null;
  }

  getLocalCurrentUser() {
    if (!this.localDb.currentUserId) return null;
    return this.localDb.users.find((u) => u.id === this.localDb.currentUserId) || null;
  }




  // --- CONTINUE READING PROGRESS ---
  saveReadingProgress(storyId, chapterId, chapterTitle) {
    try {
      const map = JSON.parse(localStorage.getItem("sam_story_v4_reading_progress") || "{}");
      map[storyId] = {
        storyId,
        chapterId,
        chapterTitle,
        updatedAt: new Date().toISOString()
      };
      localStorage.setItem("sam_story_v4_reading_progress", JSON.stringify(map));
    } catch (_) {}
  }

  getReadingProgress(storyId) {
    try {
      const map = JSON.parse(localStorage.getItem("sam_story_v4_reading_progress") || "{}");
      return map[storyId] || null;
    } catch (_) {
      return null;
    }
  }

  getLatestReadingProgress() {
    try {
      const map = JSON.parse(localStorage.getItem("sam_story_v4_reading_progress") || "{}");
      const entries = Object.values(map);
      if (entries.length === 0) return null;
      entries.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
      return entries[0];
    } catch (_) {
      return null;
    }
  }

  // --- MANUAL PAYMENT TRANSACTION VERIFICATION (SMS / BANK REF) ---
  getPendingPayments() {
    return this.localDb.pendingPayments || [];
  }

  submitManualPaymentProof({ type, referenceCode, amountTzs, coinsAmount, network, phone, details }) {
    throw new Error('Uwasilishaji na uthibitishaji wa malipo ya mkono umezimwa hadi backend salama na provider halisi viunganishwe.');
    const cleanRef = (referenceCode || "").trim().toUpperCase();
    if (cleanRef.length < 4) {
      throw new Error("Weka namba sahihi ya muamala (Transaction ID / SMS Reference).");
    }
    if (!Array.isArray(this.localDb.pendingPayments)) {
      this.localDb.pendingPayments = [];
    }
    const user = this.getCurrentUser();
    const item = {
      id: "pay-" + Date.now(),
      type: type || "BUY_COINS",
      referenceCode: cleanRef,
      amountTzs: Number(amountTzs || 0),
      coinsAmount: Number(coinsAmount || 0),
      network: network || "NMB",
      phone: (phone || "").trim(),
      userId: user ? user.id : null,
      userName: user ? user.name : "Mgeni",
      userEmail: user ? user.email : "",
      details: details || "",
      status: "PENDING",
      createdAt: new Date().toLocaleString()
    };
    this.localDb.pendingPayments.unshift(item);
    this.saveLocal();
    return item;
  }

  async processPendingPayment(payId, action) {
    throw new Error('Uthibitishaji wa malipo bado haujaunganishwa na provider halisi. Hakuna salio au mapato yatakayobadilishwa.');
    const list = this.localDb.pendingPayments || [];
    const item = list.find((p) => p.id === payId);
    if (!item) throw new Error("Muamala haukupatikana.");
    if (item.status !== "PENDING") return item;

    if (action === "APPROVE") {
      item.status = "APPROVED";
      if (item.type === "BUY_COINS" && item.coinsAmount > 0 && item.userId) {
        const u = (this.localDb.users || []).find((usr) => usr.id === item.userId);
        if (u) u.coins = Number(u.coins || 0) + Number(item.coinsAmount);
      }
      this.localDb.revenueLogs.unshift({
        id: "rev-" + Date.now(),
        type: item.type || "VERIFIED_PAYMENT",
        title: `Muamala Uliothibitishwa (${item.network} • Ref: ${item.referenceCode})`,
        buyerOrReader: `${item.userName} (${item.phone || item.userEmail})`,
        coinsGiven: item.coinsAmount || 0,
        creatorRevenueTzs: Number(item.amountTzs || 0),
        createdAt: new Date().toLocaleString()
      });
    } else {
      item.status = "REJECTED";
    }
    this.saveLocal();
    await this.initSession();
    return item;
  }

  // --- PASSWORD & ADMIN PIN RECOVERY ---
  async resetReaderPasswordLocal() { throw new Error("Password reset ya email bado haijaunganishwa. Wasiliana na Admin; usitumie reset ya browser kwa akaunti ya server."); }


  // --- STORY STATUS (ONGOING / COMPLETED), FAVORITES & FULL STORY BUNDLE ---
  getStoryStatus(story) {
    return (story && story.status) || "Ongoing";
  }

  getStoryBundlePrice(story) {
    if (!story) return APP_CONFIG.DEFAULT_BUNDLE_COINS || 60;
    const val = Number(story.bundleCoins);
    return Number.isFinite(val) && val > 0 ? val : (APP_CONFIG.DEFAULT_BUNDLE_COINS || 60);
  }

  async updateStoryExtras(storyId, { status, bundleCoins }) {
    if (!this.isCloud) {const response=await fetch('/api/admin/stories/'+encodeURIComponent(storyId),{method:'PATCH',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({status,bundleCoins})});const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||'Imeshindwa kuhifadhi hadithi.');return result.story;}
    const { data, error } = await this.sb
      .from("stories")
      .update({
        status: status || "Ongoing",
        bundle_coins: Math.max(1, Number(bundleCoins || 60))
      })
      .eq("id", storyId)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  isStoryFavorite(storyId) {
    const user = this.getCurrentUser();
    if (!user) return false;
    const lu = this.getLocalCurrentUser();
    const favs = (lu && lu.favoriteStories) || [];
    return favs.includes(storyId);
  }

  async toggleFavoriteStory(storyId) {
    const user = this.getCurrentUser();
    if (!user) throw new Error("Ingia kwenye akaunti kwanza ili kuhifadhi hadithi unazopenda.");
    if (!this.isCloud) {
      const response=await fetch('/api/favorites/toggle',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({storyId})});const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||'Imeshindwa kuhifadhi favorite.');const lu=this.getLocalCurrentUser();if(lu)lu.favoriteStories=result.favorites||[];this.saveLocal();return !!result.favorite;
    }
    return false;
  }

  async unlockFullStoryBundle(storyId, chaptersList) {
    throw new Error('Ununuzi wa kifurushi kizima haujaunganishwa na uthibitishaji wa server.');
    const user = this.getCurrentUser();
    if (!user) throw new Error("Ingia kwenye akaunti kwanza ili kufungua kifurushi cha hadithi nzima.");
    const story = await this.getStoryById(storyId);
    if (!story) throw new Error("Hadithi haikupatikana.");
    const cost = this.getStoryBundlePrice(story);
    if (!this.isCloud) {
      const lu = this.getLocalCurrentUser();
      if (!lu) throw new Error("Ingia kwenye akaunti kwanza.");
      if (lu.coins < cost) {
        throw new Error(`Salio halitoshi kufungua hadithi nzima (Inahitaji ${cost} Coins).`);
      }
      lu.coins -= cost;
      if (!Array.isArray(lu.unlockedChapters)) lu.unlockedChapters = [];
      (chaptersList || []).forEach((ch) => {
        if (!lu.unlockedChapters.includes(ch.id)) lu.unlockedChapters.push(ch.id);
      });
      this.localDb.revenueLogs.unshift({
        id: "rev-" + Date.now(),
        type: "BUNDLE_UNLOCK",
        title: `Full Story Bundle: ${story.title}`,
        buyerOrReader: user.name,
        coinsGiven: -cost,
        creatorRevenueTzs: cost * 10,
        createdAt: new Date().toLocaleString()
      });
      this.saveLocal();
      await this.initSession();
      return true;
    }
    return true;
  }

  // --- AUTHOR WITHDRAWAL REQUESTS (OTHER AUTHORS) ---
  getWithdrawalRequests() {
    return this.localDb.withdrawalRequests || [];
  }

  requestAuthorWithdrawal({ email, amountTzs, method, accountNumber }) {
    throw new Error('Utoaji wa mapato ya waandishi bado haujaunganishwa na mfumo salama wa malipo.');
    const cleanEmail = (email || "").trim().toLowerCase();
    const amt = Number(amountTzs || 0);
    if (!cleanEmail) throw new Error("Weka barua pepe ya mwandishi.");
    if (!Number.isFinite(amt) || amt <= 0) throw new Error("Weka kiasi sahihi cha kutoa (TZS).");
    if (!accountNumber || accountNumber.trim().length < 5) throw new Error("Weka namba ya kupokelea malipo.");

    const cfg = this.getAuthorSettings();
    const author = (cfg.authors || []).find((a) => a.email.toLowerCase() === cleanEmail);
    if (!author) throw new Error("Akaunti ya mwandishi haikupatikana kwenye mfumo.");
    if (Number(author.earningsTzs || 0) < amt) {
      throw new Error(`Salio la mapato ya mwandishi halitoshi (Ana ${Number(author.earningsTzs || 0).toLocaleString()} TZS).`);
    }

    if (!Array.isArray(this.localDb.withdrawalRequests)) this.localDb.withdrawalRequests = [];
    const reqObj = {
      id: "wd-" + Date.now(),
      authorId: author.id,
      authorName: author.name,
      authorEmail: author.email,
      amountTzs: amt,
      method: method || "NMB",
      accountNumber: accountNumber.trim(),
      status: "PENDING",
      createdAt: new Date().toLocaleString()
    };
    this.localDb.withdrawalRequests.unshift(reqObj);
    this.saveLocal();
    return reqObj;
  }

  processAuthorWithdrawal(requestId, action) {
    throw new Error('Uidhinishaji wa malipo ya waandishi bado haujaunganishwa na mfumo salama wa malipo.');
    const list = this.localDb.withdrawalRequests || [];
    const reqObj = list.find((r) => r.id === requestId);
    if (!reqObj) throw new Error("Ombi la kutoa pesa halikupatikana.");
    if (reqObj.status !== "PENDING") return reqObj;

    if (action === "APPROVE") {
      const cfg = this.getAuthorSettings();
      const author = (cfg.authors || []).find((a) => a.email.toLowerCase() === reqObj.authorEmail.toLowerCase());
      if (author) {
        author.earningsTzs = Math.max(0, Number(author.earningsTzs || 0) - Number(reqObj.amountTzs || 0));
      }
      reqObj.status = "APPROVED";
    } else {
      reqObj.status = "REJECTED";
    }
    this.saveLocal();
    return reqObj;
  }

  isAdminAuthenticated() { return this.adminVerified === true; }

  async authenticateAdmin({ email, password }) {
    const cleanEmail = (email || "").trim().toLowerCase();
    if (!cleanEmail || !password) throw new Error("Weka email na password ya Admin.");
    let response;
    try {
      response = await fetch("/api/admin/login", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: cleanEmail, password }) });
    } catch { throw new Error("Backend haipatikani. Fungua SAM STORIES kupitia npm start, si kwa kubonyeza index.html moja kwa moja."); }
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || "Imeshindikana kuingia Admin.");
    this.adminVerified = true;
    this.adminEmail = result.admin?.email || cleanEmail;
    return true;
  }

  async refreshAdminRole() {
    try {
      const response = await fetch("/api/admin/session", { credentials: "same-origin", cache: "no-store" });
      const result = await response.json();
      this.adminVerified = response.ok && result.authenticated === true;
      this.adminEmail = result.admin?.email || null;
    } catch { this.adminVerified = false; this.adminEmail = null; }
    return this.adminVerified;
  }

  async logoutAdmin() {
    try { await fetch("/api/admin/logout", { method: "POST", credentials: "same-origin" }); } finally { this.adminVerified = false; this.adminEmail = null; }
  }


  // --- PDF COINS PRICING & PAID UNLOCK / DOWNLOAD ---
  getStoryPdfPrice(story) {
    if (!story) return APP_CONFIG.DEFAULT_PDF_UNLOCK_COINS || 30;
    const val = Number(story.pdfUnlockCoins);
    return Number.isFinite(val) && val > 0 ? val : (APP_CONFIG.DEFAULT_PDF_UNLOCK_COINS || 30);
  }

  async fileToDataUrl(file) {
    if (!file) return "";
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("Imeshindwa kusoma faili la PDF."));
      reader.readAsDataURL(file);
    });
  }

  async updateStoryPdfSettings(storyId, { pdfUnlockCoins, pdfFileName, pdfFileData }) {
    const price = Math.max(1, Number(pdfUnlockCoins || 30));
    if (!this.isCloud) throw new Error('PDF uploads zitasubiri object storage salama ya server.');
    const payload = { pdf_unlock_coins: price };
    if (pdfFileName) payload.pdf_file_name = pdfFileName;
    if (pdfFileData) payload.pdf_file_url = pdfFileData;
    const { data, error } = await this.sb.from("stories").update(payload).eq("id", storyId).select().single();
    if (error) throw new Error(error.message);
    return data;
  }

  isPdfUnlocked(storyId) {
    if (this.isAdminAuthenticated()) return true;
    const user = this.getCurrentUser();
    if (!user) return false;
    const localU = this.getLocalCurrentUser();
    const list = (localU && localU.unlockedPdfs) || [];
    return list.includes(storyId);
  }

  async unlockStoryPdf(storyId) {
    if (!this.isCloud) throw new Error('Ununuzi wa PDF utawashwa baada ya kuhifadhi PDF na uthibitishaji wa Coin wallet upande wa server.');
    const user = this.getCurrentUser();
    if (!user) throw new Error("Tafadhali ingia kwenye akaunti kwanza ili kufungua PDF.");
    const story = await this.getStoryById(storyId);
    if (!story) throw new Error("Hadithi haikupatikana.");

    if (this.isPdfUnlocked(storyId)) return true;
    if (!this.isCloud) throw new Error('PDF unlock bado haijaunganishwa na storage na Coin ledger ya server.');

    const cost = this.getStoryPdfPrice(story);
    if (!this.isCloud) {
      const localUser = this.getLocalCurrentUser();
      if (!localUser) throw new Error("Tafadhali ingia kwenye akaunti kwanza.");
      if (localUser.coins < cost) {
        throw new Error(`Salio halitoshi kufungua PDF hii (Inahitaji ${cost} Coins). Nunua Coins kwanza.`);
      }
      localUser.coins -= cost;
      if (!Array.isArray(localUser.unlockedPdfs)) localUser.unlockedPdfs = [];
      localUser.unlockedPdfs.push(storyId);
      this.localDb.revenueLogs.unshift({
        id: "rev-" + Date.now(),
        type: "PDF_UNLOCK",
        title: `PDF Unlock: ${story.title}`,
        buyerOrReader: user.name,
        coinsGiven: -cost,
        creatorRevenueTzs: cost * 10,
        createdAt: new Date().toLocaleString()
      });
      this.saveLocal();
      await this.initSession();
      return true;
    }

    const { data, error } = await this.sb.rpc("unlock_pdf_with_coins", { p_story_id: storyId, p_coins: cost });
    if (error) throw new Error(error.message);
    if (data && data.ok === false) throw new Error(data.message || "Imeshindwa kufungua PDF.");
    const localUser = this.getLocalCurrentUser();
    if (localUser) {
      if (!Array.isArray(localUser.unlockedPdfs)) localUser.unlockedPdfs = [];
      localUser.unlockedPdfs.push(storyId);
      this.saveLocal();
    }
    await this.refreshCloudUserState();
    return true;
  }

  // --- OTHER AUTHORS MANAGEMENT & PAID STORY SUBMISSION ---
  getAuthorSettings() {
    if (!this.localDb.authorSettings) {
      this.localDb.authorSettings = {
        defaultSubmissionCoins: APP_CONFIG.DEFAULT_AUTHOR_SUBMISSION_COINS || 30,
        defaultSubmissionTzs: APP_CONFIG.DEFAULT_AUTHOR_SUBMISSION_TZS || 1000,
        authors: []
      };
    }
    return this.localDb.authorSettings;
  }

  updateGlobalAuthorFee({ defaultSubmissionCoins, defaultSubmissionTzs }) {
    const cfg = this.getAuthorSettings();
    cfg.defaultSubmissionCoins = Math.max(1, Number(defaultSubmissionCoins || 50));
    cfg.defaultSubmissionTzs = Math.max(100, Number(defaultSubmissionTzs || 1000));
    this.saveLocal();
    return cfg;
  }

  upsertAuthorProfile({ name, email, submissionCoins, submissionTzs, balanceCoins, earningsTzs }) {
    const cfg = this.getAuthorSettings();
    const cleanEmail = (email || "").trim().toLowerCase();
    if (!cleanEmail) throw new Error("Weka barua pepe ya mwandishi.");
    let existing = cfg.authors.find((a) => a.email.toLowerCase() === cleanEmail);
    if (existing) {
      existing.name = (name || existing.name).trim();
      existing.submissionCoins = Math.max(1, Number(submissionCoins ?? existing.submissionCoins));
      existing.submissionTzs = Math.max(100, Number(submissionTzs ?? existing.submissionTzs));
      if (balanceCoins !== undefined && balanceCoins !== "") existing.balanceCoins = Number(balanceCoins);
      if (earningsTzs !== undefined && earningsTzs !== "") existing.earningsTzs = Number(earningsTzs);
    } else {
      existing = {
        id: "auth-" + Date.now(),
        name: (name || cleanEmail.split("@")[0]).trim(),
        email: cleanEmail,
        submissionCoins: Math.max(1, Number(submissionCoins || cfg.defaultSubmissionCoins)),
        submissionTzs: Math.max(100, Number(submissionTzs || cfg.defaultSubmissionTzs)),
        balanceCoins: Number(balanceCoins || 0),
        earningsTzs: Number(earningsTzs || 0)
      };
      cfg.authors.push(existing);
    }
    this.saveLocal();
    return existing;
  }

  deleteAuthorProfile(authorId) {
    const cfg = this.getAuthorSettings();
    cfg.authors = cfg.authors.filter((a) => a.id !== authorId);
    this.saveLocal();
  }

  getFeeForAuthor(email) {
    const cfg = this.getAuthorSettings();
    const cleanEmail = (email || "").trim().toLowerCase();
    const found = cfg.authors.find((a) => a.email.toLowerCase() === cleanEmail);
    if (found) {
      return {
        submissionCoins: Number(found.submissionCoins),
        submissionTzs: Number(found.submissionTzs),
        authorRecord: found
      };
    }
    return {
      submissionCoins: Number(cfg.defaultSubmissionCoins || 50),
      submissionTzs: Number(cfg.defaultSubmissionTzs || 1000),
      authorRecord: null
    };
  }

  async getAuthorSubmissions() {
    if (!this.isCloud) {const response=await fetch('/api/admin/submissions',{credentials:'same-origin',cache:'no-store'});const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||'Imeshindwa kupata hadithi zilizotumwa.');return result.submissions||[];}
    return this.localDb.authorSubmissions || [];
  }

  async submitAuthorStoryPaid({ authorName, authorEmail, title, category, synopsis, chapterContent, payMethod, payPhone }) {
    const user = this.getCurrentUser();
    const finalEmail = (authorEmail || (user && user.email) || "").trim();
    const finalName = (authorName || (user && user.name) || "").trim();
    if (!finalEmail || !finalName) {
      throw new Error("Tafadhali weka jina lako na barua pepe.");
    }
    if (!title || !synopsis || !chapterContent) {
      throw new Error("Jaza kichwa cha hadithi, muhtasari, na maudhui ya sura ya kwanza.");
    }
    if (!this.isCloud) {if(payMethod!=='COINS')throw new Error('Malipo ya HaloPesa/Airtel bado hayajaunganishwa. Kwa sasa tumia Coins zilizopo.');const response=await fetch('/api/author/submissions',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({title,summary:synopsis,chapterTitle:`Sura ya Kwanza: ${title}`,chapterContent})});const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||'Imeshindwa kutuma hadithi.');await this.initSession();return {id:result.submission.id,authorName:finalName,authorEmail:finalEmail,title,category:category||'Drama',synopsis,chapterContent,payMethod:'COINS',paidCoins:result.feeCoins,status:'pending'};}

    const feeInfo = this.getFeeForAuthor(finalEmail);

    if (payMethod === "COINS") {
      if (!user) {
        throw new Error("Ingia kwenye akaunti kwanza ili kulipia ada ya kutuma hadithi kwa Coins.");
      }
      if (user.coins < feeInfo.submissionCoins) {
        throw new Error(`Salio lako halitoshi (${user.coins} Coins). Unahitaji ${feeInfo.submissionCoins} Coins kutuma hadithi.`);
      }
      if (!this.isCloud) {
        const lu = this.getLocalCurrentUser();
        lu.coins -= feeInfo.submissionCoins;
      }
    } else {
      if (!payPhone || payPhone.trim().length < 7) {
        throw new Error("Lazima ulipie kwanza! Weka namba sahihi ya simu ya malipo ili kutuma hadithi.");
      }
    }

    const paidAmountTzs = payMethod === "COINS" ? feeInfo.submissionCoins * 10 : feeInfo.submissionTzs;
    const submission = {
      id: "sub-" + Date.now(),
      authorName: finalName,
      authorEmail: finalEmail,
      title: title.trim(),
      category: category || "Drama",
      synopsis: synopsis.trim(),
      chapterContent: chapterContent.trim(),
      payMethod,
      payPhone: payPhone ? payPhone.trim() : "Coins Wallet",
      paidCoins: payMethod === "COINS" ? feeInfo.submissionCoins : 0,
      paidTzs: paidAmountTzs,
      status: "PAID_SUBMITTED",
      createdAt: new Date().toLocaleString()
    };

    if (!Array.isArray(this.localDb.authorSubmissions)) this.localDb.authorSubmissions = [];
    this.localDb.authorSubmissions.unshift(submission);

    const cfg = this.getAuthorSettings();
    let authorRec = cfg.authors.find((a) => a.email.toLowerCase() === finalEmail.toLowerCase());
    if (!authorRec) {
      authorRec = {
        id: "auth-" + Date.now(),
        name: finalName,
        email: finalEmail,
        submissionCoins: feeInfo.submissionCoins,
        submissionTzs: feeInfo.submissionTzs,
        balanceCoins: 0,
        earningsTzs: 0
      };
      cfg.authors.push(authorRec);
    }

    this.localDb.revenueLogs.unshift({
      id: "rev-" + Date.now(),
      type: "AUTHOR_SUBMISSION",
      title: `Ada ya Kutuma Hadithi: ${title.trim()} (${payMethod})`,
      buyerOrReader: `${finalName} (${finalEmail})`,
      coinsGiven: 0,
      creatorRevenueTzs: paidAmountTzs,
      createdAt: new Date().toLocaleString()
    });

    this.saveLocal();
    if (!this.isCloud && user) await this.initSession();
    return submission;
  }

  async approveAndPublishSubmission(subId) {
    if (!this.isCloud) {const response=await fetch('/api/admin/submissions/'+encodeURIComponent(subId)+'/publish',{method:'POST',credentials:'same-origin'});const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||'Imeshindwa kuchapisha hadithi.');return result.story;}
    const subs = await this.getAuthorSubmissions();
    const sub = subs.find((s) => s.id === subId);
    if (!sub) throw new Error("Hadithi iliyotumwa haikupatikana.");
    if (sub.status === "PUBLISHED") throw new Error("Hadithi hii tayari imechapishwa.");

    const story = await this.addStory({
      title: sub.title,
      author: sub.authorName,
      category: sub.category,
      cover: "",
      synopsis: sub.synopsis
    });
    await this.addChapter({
      storyId: story.id,
      number: 1,
      title: `Sura ya 1: ${sub.title}`,
      price: 0,
      content: sub.chapterContent
    });
    sub.status = "PUBLISHED";
    this.saveLocal();
    return story;
  }

  async migrateLocalContentToServer() {if(this.isCloud)throw new Error('Supabase mode: migration hii haitumiki.');const response=await fetch('/api/admin/import-local',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({stories:this.localDb.stories||[],chapters:this.localDb.chapters||[],comingSoon:this.localDb.comingSoon||[],submissions:this.localDb.authorSubmissions||[],paymentDetails:this.localDb.paymentDetails||{}})});const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||'Migration imeshindikana.');return result;}

  async hashLocalPassword(password, saltHex) {
    if (!window.crypto?.subtle) throw new Error("Secure password storage needs HTTPS or localhost. Open the site through its Node server.");
    const salt = saltHex ? Uint8Array.from(saltHex.match(/.{1,2}/g).map(x => parseInt(x, 16))) : crypto.getRandomValues(new Uint8Array(16));
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 210000, hash: "SHA-256" }, key, 256);
    const hash = Array.from(new Uint8Array(bits)).map(x => x.toString(16).padStart(2, "0")).join("");
    return { salt: Array.from(salt).map(x => x.toString(16).padStart(2, "0")).join(""), passwordHash: hash };
  }

  async register(name, email, password) {
    if (!this.isCloud) {
      if (password.length < 10) throw new Error("Password lazima iwe na angalau herufi 10.");
      const response=await fetch('/api/reader/register',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,email,password})});
      const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||'Usajili umeshindikana.');
      await this.initSession();const user=this.getCurrentUser();return {...user,gotFirstBonus:Number(result.welcomeBonus||0)===100};
    }

    const { data, error } = await this.sb.auth.signUp({
      email,
      password,
      options: { data: { full_name: name || email.split("@")[0] } }
    });
    if (error) throw new Error(error.message);
    this.sessionUser = data.user;
    await this.refreshCloudUserState();
    return this.getCurrentUser();
  }

  async login(email, password) {
    if (!this.isCloud) {
      const response=await fetch('/api/reader/login',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})});
      const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||'Kuingia kumeshindikana.');
      await this.initSession();return this.getCurrentUser();
    }

    const { data, error } = await this.sb.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);
    this.sessionUser = data.user;
    await this.refreshCloudUserState();
    return this.getCurrentUser();
  }

  async logout() {
    if (!this.isCloud) {
      await fetch('/api/reader/logout',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:'{}'}).catch(()=>{});
      this.localDb.currentUserId=null;this.localDb.downloadedThemes=['light'];this.profile=null;this.unlockedSet=new Set();this.saveLocal();return;
    }
    if (this.isCloud) {
      await this.sb.auth.signOut();
      this.sessionUser = null;
      this.profile = null;
      this.unlockedSet = new Set();
    } else {
      this.localDb.currentUserId = null;
      this.saveLocal();
    }
  }

  // Stories (default author: Samson Isack)
  async getStories() {
    if (!this.isCloud) { const response=await fetch('/api/stories',{credentials:'same-origin',cache:'no-store'});const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||'Imeshindwa kupata hadithi.');return (result.stories||[]).map(x=>({...x,createdAt:new Date(x.createdAt).toISOString().split('T')[0]})); }
    const { data, error } = await this.sb
      .from("stories")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data || []).map((row) => ({
      id: row.id,
      title: row.title,
      author: row.author || APP_CONFIG.DEFAULT_AUTHOR,
      category: row.category,
      cover: row.cover_url || "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80",
      synopsis: row.synopsis || "",
      likes: row.likes || 0,
      status: row.status || "Ongoing",
      bundleCoins: Number(row.bundle_coins || APP_CONFIG.DEFAULT_BUNDLE_COINS || 60),
      pdfUnlockCoins: Number(row.pdf_unlock_coins || APP_CONFIG.DEFAULT_PDF_UNLOCK_COINS || 30),
      pdfFileName: row.pdf_file_name || `${row.title}.pdf`,
      pdfFileData: row.pdf_file_url || "",
      createdAt: (row.created_at || "").split("T")[0]
    }));
  }

  async getStoryById(id) {
    const stories = await this.getStories();
    return stories.find((s) => s.id === id) || null;
  }

  async uploadCoverImage(file) {
    if (!file) return null;
    if (!this.isCloud) {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(file);
      });
    }

    const ext = file.name.split(".").pop() || "jpg";
    const filePath = `covers/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await this.sb.storage.from("story-covers").upload(filePath, file, {
      cacheControl: "3600",
      upsert: false
    });
    if (error) throw new Error("Imeshindwa kupakia picha: " + error.message);

    const { data } = this.sb.storage.from("story-covers").getPublicUrl(filePath);
    return data.publicUrl;
  }

  async addStory({ title, author, category, cover, coverFile, synopsis, pdfUnlockCoins, pdfFileName, pdfFileData }) {
    const finalAuthor = (author && author.trim()) || APP_CONFIG.DEFAULT_AUTHOR;
    let finalCover = cover;
    if (coverFile) {
      finalCover = await this.uploadCoverImage(coverFile);
    }
    finalCover = finalCover || "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80";

    if (!this.isCloud) {const response=await fetch('/api/admin/stories',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({title,author:finalAuthor,category,cover:finalCover,synopsis,pdfUnlockCoins})});const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||'Imeshindwa kuchapisha hadithi.');return result.story;}

    const { data, error } = await this.sb
      .from("stories")
      .insert({ title, author: finalAuthor, category, cover_url: finalCover, synopsis, likes: 0 })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return {
      id: data.id,
      title: data.title,
      author: data.author,
      category: data.category,
      cover: data.cover_url,
      synopsis: data.synopsis,
      likes: data.likes || 0,
      createdAt: (data.created_at || "").split("T")[0]
    };
  }

  async deleteStory(storyId) {
    if (!this.isCloud) {const response=await fetch('/api/admin/stories/'+encodeURIComponent(storyId),{method:'DELETE',credentials:'same-origin'});const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||'Imeshindwa kufuta hadithi.');return;}
    const { error } = await this.sb.from("stories").delete().eq("id", storyId);
    if (error) throw new Error(error.message);
  }

  // Coming Soon Stories
  async getComingSoon() {
    if (!this.isCloud) { const response=await fetch('/api/coming-soon',{credentials:'same-origin',cache:'no-store'});const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||'Imeshindwa kupata Coming Soon.');return result.items||[]; }
    const { data, error } = await this.sb.from("coming_soon_stories").select("*").order("created_at", { ascending: false });
    if (error) return this.localDb.comingSoon || [];
    return (data || []).map((r) => ({
      id: r.id,
      title: r.title,
      category: r.category,
      eta: r.eta || "Inakuja Hivi Karibuni",
      note: r.note || ""
    }));
  }

  async addComingSoon({ title, category, eta, note }) {
    if (!this.isCloud) {const response=await fetch('/api/admin/coming-soon',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({title,category,eta,note})});const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||'Imeshindwa kuongeza Coming Soon.');return result.item;}
    const { data, error } = await this.sb
      .from("coming_soon_stories")
      .insert({ title, category, eta, note })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  async deleteComingSoon(id) {
    if (!this.isCloud) {const response=await fetch('/api/admin/coming-soon/'+encodeURIComponent(id),{method:'DELETE',credentials:'same-origin'});const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||'Imeshindwa kufuta Coming Soon.');return;}
    await this.sb.from("coming_soon_stories").delete().eq("id", id);
  }

  // Ads: Reader gets Coins, Creator earns revenue & sees real-time log in Admin Studio
  async getAds() {
    if (!this.isCloud) return this.localDb.ads || [];
    const { data, error } = await this.sb.from("ads").select("*").order("created_at", { ascending: false });
    if (error) return this.localDb.ads || [];
    return (data || []).map((a) => ({
      id: a.id,
      title: a.title,
      sponsor: a.sponsor || "Sponsor",
      rewardCoins: Number(a.reward_coins || 5),
      creatorRevenueTzs: Number(a.creator_revenue_tzs || 50),
      summary: a.summary || ""
    }));
  }

  async addAd({ title, sponsor, rewardCoins, creatorRevenueTzs, summary }) {
    throw new Error('Matangazo ya kulipia yatawashwa baada ya mikataba ya sponsor na uthibitishaji wa server kuunganishwa.');
    const rev = Number(creatorRevenueTzs || APP_CONFIG.AD_ESTIMATED_CREATOR_REVENUE_TZS);
    const rew = Number(rewardCoins || APP_CONFIG.AD_REWARD_COINS);
    if (!this.isCloud) {
      const item = { id: "ad-" + Date.now(), title, sponsor, rewardCoins: rew, creatorRevenueTzs: rev, summary };
      this.localDb.ads.unshift(item);
      this.saveLocal();
      return item;
    }
    const { data, error } = await this.sb
      .from("ads")
      .insert({ title, sponsor, reward_coins: rew, creator_revenue_tzs: rev, summary })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  async watchAdComplete(adId) {
    throw new Error('Zawadi za matangazo zimezimwa hadi uthibitishaji wa ad network na Coin wallet ya server viunganishwe.');
    const ads = await this.getAds();
    const ad = ads.find((a) => a.id === adId);
    const reward = ad ? Number(ad.rewardCoins || 5) : 5;
    const creatorRev = ad ? Number(ad.creatorRevenueTzs || 50) : 50;
    const user = this.getCurrentUser();

    if (!this.isCloud) {
      this.localDb.revenueLogs.unshift({
        id: "rev-" + Date.now(),
        type: "AD_VIEW",
        title: `Ad Watched: ${ad ? ad.title : "Sponsor Ad"}`,
        buyerOrReader: user ? user.name : "Msomaji",
        coinsGiven: user ? reward : 0,
        creatorRevenueTzs: creatorRev,
        createdAt: new Date().toLocaleString()
      });

      if (!user) {
        this.saveLocal();
        return { credited: false, reward, creatorRevenueTzs: creatorRev };
      }

      const lu = this.getLocalCurrentUser();
      lu.coins += reward;
      this.saveLocal();
      await this.initSession();
      return { credited: true, reward, creatorRevenueTzs: creatorRev, balance: lu.coins };
    }

    if (user) {
      await this.sb.rpc("credit_ad_reward", { p_coins: reward });
      await this.refreshCloudUserState();
    }
    return { credited: Boolean(user), reward, creatorRevenueTzs: creatorRev };
  }

  getRevenueLogs() {
    // No authoritative server-side revenue ledger exists in this release.
    return [];
  }

  getRevenueSummary() {
    // Never present browser/demo estimates as earned money. A verified ledger is not implemented yet.
    return { totalCreatorTzs: 0, totalCoinSalesTzs: 0, totalAdRevenueTzs: 0, transactionsCount: 0, verified: false };
    /*
    const logs = this.getRevenueLogs();
    let totalCreatorTzs = 0;
    let totalCoinSalesTzs = 0;
    let totalAdRevenueTzs = 0;

    for (const r of logs) {
      const amt = Number(r.creatorRevenueTzs || 0);
      totalCreatorTzs += amt;
      if (r.type === "COIN_PURCHASE") totalCoinSalesTzs += amt;
      if (r.type === "AD_VIEW") totalAdRevenueTzs += amt;
    }

    return {
      totalCreatorTzs,
      totalCoinSalesTzs,
      totalAdRevenueTzs,
      transactionsCount: logs.length
    };
    */
  }

  // Chapters
  async getChaptersByStory(storyId) {
    if (!this.isCloud) {const response=await fetch('/api/stories/'+encodeURIComponent(storyId)+'/chapters',{credentials:'same-origin',cache:'no-store'});const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||'Imeshindwa kupata sura.');return result.chapters||[];}

    const { data, error } = await this.sb
      .from("chapters")
      .select("*")
      .eq("story_id", storyId)
      .order("chapter_number", { ascending: true });
    if (error) throw new Error(error.message);
    return (data || []).map((row) => ({
      id: row.id,
      storyId: row.story_id,
      number: row.chapter_number,
      title: row.title,
      price: row.price_coins,
      content: row.content
    }));
  }

  async getChapterById(chapterId) {
    if (!this.isCloud) {const response=await fetch('/api/chapters/'+encodeURIComponent(chapterId),{credentials:'same-origin',cache:'no-store'});const result=await response.json().catch(()=>({}));if(!response.ok)return null;return result.chapter||null;}

    const { data, error } = await this.sb
      .from("chapters")
      .select("*")
      .eq("id", chapterId)
      .single();
    if (error) return null;
    return {
      id: data.id,
      storyId: data.story_id,
      number: data.chapter_number,
      title: data.title,
      price: data.price_coins,
      content: data.content
    };
  }

  async addChapter({ storyId, number, title, price, content }) {
    if (!this.isCloud) {const response=await fetch('/api/admin/chapters',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({storyId,number,title,price,content})});const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||'Imeshindwa kuchapisha sura.');return result.chapter;}

    const { data, error } = await this.sb
      .from("chapters")
      .insert({
        story_id: storyId,
        chapter_number: Number(number),
        title,
        price_coins: Number(price),
        content
      })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return {
      id: data.id,
      storyId: data.story_id,
      number: data.chapter_number,
      title: data.title,
      price: data.price_coins,
      content: data.content
    };
  }

  // Payments & Coins
  async purchaseCoins({ coins, priceTzs, phone, network }) {
    throw new Error('Ununuzi wa Coins haujafunguliwa: bado hakuna provider wa Mobile Money aliyeunganishwa. Usitume pesa kwa namba za majaribio.');
    const user = this.getCurrentUser();
    if (!user) throw new Error("Tafadhali ingia kwenye akaunti kwanza ili kununua Coins.");

    if (!this.isCloud) {
      throw new Error('Ununuzi wa Coins haujawashwa bado. Mfumo wa malipo halisi haujaunganishwa. Hakuna fedha wala Coins zilizobadilishwa.');
      const localUser = this.getLocalCurrentUser();
      localUser.coins += Number(coins);
      this.localDb.revenueLogs.unshift({
        id: "rev-" + Date.now(),
        type: "COIN_PURCHASE",
        title: `Buy Coins (${coins} Coins via ${network})`,
        buyerOrReader: `${user.name} (${phone})`,
        coinsGiven: Number(coins),
        creatorRevenueTzs: Number(priceTzs),
        createdAt: new Date().toLocaleString()
      });
      this.saveLocal();
      await this.initSession();
      return { coinsAdded: Number(coins), creatorRevenueTzs: Number(priceTzs), balance: localUser.coins, mode: "DEMO" };
    }

    const selectedPackage = (APP_CONFIG.COIN_PACKAGES || []).find((pkg) => Number(pkg.coins) === Number(coins) && Number(pkg.priceTzs) === Number(priceTzs));
    if (!selectedPackage) throw new Error("Coin package haijatambuliwa. Chagua package iliyopo kwenye mfumo.");
    const { data, error } = await this.sb.functions.invoke(APP_CONFIG.PAYMENT_FUNCTION_NAME, {
      body: { packageId: selectedPackage.id, phone, network }
    });
    if (error) throw new Error("Hitilafu ya malipo: " + error.message);
    await this.refreshCloudUserState();
    return data;
  }

  isChapterUnlocked(chapter) {
    if (!chapter || Number(chapter.price) <= 0) return true;
    const user = this.getCurrentUser();
    if (!user) return false;
    return this.unlockedSet.has(chapter.id);
  }

  async unlockChapter(chapterId) {
    if (!this.isCloud) {const response=await fetch('/api/chapters/unlock',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({chapterId})});const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||'Imeshindwa kufungua sura.');await this.initSession();return true;}
    const user = this.getCurrentUser();
    if (!user) throw new Error("Tafadhali ingia kwenye akaunti kwanza.");
    const chapter = await this.getChapterById(chapterId);
    if (!chapter) throw new Error("Sura haikupatikana.");

    if (this.unlockedSet.has(chapterId) || Number(chapter.price) <= 0) {
      return true;
    }

    if (!this.isCloud) {
      const localUser = this.getLocalCurrentUser();
      if (localUser.coins < chapter.price) {
        throw new Error("Salio la Coins halitoshi. Nunua Coins au angalia Ad.");
      }
      localUser.coins -= chapter.price;
      localUser.unlockedChapters.push(chapterId);
      this.saveLocal();
      await this.initSession();
      return true;
    }

    const { data, error } = await this.sb.rpc("unlock_chapter_with_coins", {
      p_chapter_id: chapterId
    });
    if (error) throw new Error(error.message);
    if (data && data.ok === false) {
      throw new Error(data.message || "Imeshindwa kufungua sura.");
    }
    await this.refreshCloudUserState();
    return true;
  }

  // Story Comments & Admin Replies
  async getComments(storyId) {
    if (!this.isCloud) {
      return (this.localDb.comments || []).filter((c) => c.storyId === storyId);
    }
    const { data, error } = await this.sb
      .from("comments")
      .select("*")
      .eq("story_id", storyId)
      .order("created_at", { ascending: false });
    if (error) return [];
    return (data || []).map((row) => ({
      id: row.id,
      storyId: row.story_id,
      userName: row.user_name,
      text: row.body,
      adminReply: row.admin_reply || "",
      date: (row.created_at || "").split("T")[0]
    }));
  }

  async addComment(storyId, text) {
    const user = this.getCurrentUser();
    const userName = user ? user.name : "Msomaji Mgeni";

    if (!this.isCloud) {
      const comment = {
        id: "com-" + Date.now(),
        storyId,
        userName,
        text,
        adminReply: "",
        date: new Date().toISOString().split("T")[0]
      };
      this.localDb.comments.unshift(comment);
      this.saveLocal();
      return comment;
    }

    const { data, error } = await this.sb
      .from("comments")
      .insert({ story_id: storyId, user_id: user ? user.id : null, user_name: userName, body: text })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return {
      id: data.id,
      storyId: data.story_id,
      userName: data.user_name,
      text: data.body,
      adminReply: data.admin_reply || "",
      date: (data.created_at || "").split("T")[0]
    };
  }

  async replyToComment(commentId, replyText) {
    if (!this.isCloud) {
      const target = (this.localDb.comments || []).find((c) => c.id === commentId);
      if (target) {
        target.adminReply = replyText;
        this.saveLocal();
      }
      return target;
    }
    const { data, error } = await this.sb
      .from("comments")
      .update({ admin_reply: replyText })
      .eq("id", commentId)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  // Inbox 1: Chat with Admin (separate from Readers Chat Inbox)
  async getAdminChats() {
    if (!this.isCloud) return this.localDb.adminChats || [];
    const { data, error } = await this.sb
      .from("admin_chats")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) return this.localDb.adminChats || [];
    return (data || []).map((r) => ({
      id: r.id,
      senderName: r.sender_name,
      message: r.message,
      adminReply: r.admin_reply || "",
      unreadForAdmin: Boolean(r.unread_for_admin),
      createdAt: (r.created_at || "").split("T")[0]
    }));
  }

  async sendAdminChat({ senderName, message }) {
    const user = this.getCurrentUser();
    const finalName = senderName || (user ? user.name : "Msomaji");
    if (!this.isCloud) {
      const item = {
        id: "adm-chat-" + Date.now(),
        senderName: finalName,
        message,
        adminReply: "",
        unreadForAdmin: true,
        createdAt: new Date().toISOString().split("T")[0]
      };
      this.localDb.adminChats.unshift(item);
      this.saveLocal();
      return item;
    }
    const { data, error } = await this.sb
      .from("admin_chats")
      .insert({ sender_name: finalName, message, unread_for_admin: true })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  async replyToAdminChat(chatId, replyText) {
    if (!this.isCloud) {
      const target = (this.localDb.adminChats || []).find((c) => c.id === chatId);
      if (target) {
        target.adminReply = replyText;
        target.unreadForAdmin = false;
        this.saveLocal();
      }
      return target;
    }
    const { data, error } = await this.sb
      .from("admin_chats")
      .update({ admin_reply: replyText, unread_for_admin: false })
      .eq("id", chatId)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  async markAllAdminChatsRead() {
    if (!this.isCloud) {
      (this.localDb.adminChats || []).forEach((c) => { c.unreadForAdmin = false; });
      this.saveLocal();
    }
  }

  // Inbox 2: Readers Chat Inbox (wasomaji wenyewe wakichati)
  async getReadersRoomChats() {
    if (!this.isCloud) return this.localDb.readersRoomChats || [];
    const { data, error } = await this.sb
      .from("readers_room_chats")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) return this.localDb.readersRoomChats || [];
    return (data || []).map((r) => ({
      id: r.id,
      senderName: r.sender_name,
      message: r.message,
      adminReply: r.admin_reply || "",
      unreadForAdmin: Boolean(r.unread_for_admin),
      createdAt: (r.created_at || "").split("T")[0]
    }));
  }

  async sendReadersRoomChat({ senderName, message }) {
    const user = this.getCurrentUser();
    const finalName = senderName || (user ? user.name : "Msomaji");
    if (!this.isCloud) {
      const item = {
        id: "room-chat-" + Date.now(),
        senderName: finalName,
        message,
        adminReply: "",
        unreadForAdmin: true,
        createdAt: new Date().toISOString().split("T")[0]
      };
      this.localDb.readersRoomChats.unshift(item);
      this.saveLocal();
      return item;
    }
    const { data, error } = await this.sb
      .from("readers_room_chats")
      .insert({ sender_name: finalName, message, unread_for_admin: true })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  async replyToReadersRoomChat(chatId, replyText) {
    if (!this.isCloud) {
      const target = (this.localDb.readersRoomChats || []).find((c) => c.id === chatId);
      if (target) {
        target.adminReply = replyText;
        target.unreadForAdmin = false;
        this.saveLocal();
      }
      return target;
    }
    const { data, error } = await this.sb
      .from("readers_room_chats")
      .update({ admin_reply: replyText, unread_for_admin: false })
      .eq("id", chatId)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  async markAllReadersRoomRead() {
    if (!this.isCloud) {
      (this.localDb.readersRoomChats || []).forEach((c) => { c.unreadForAdmin = false; });
      this.saveLocal();
    }
  }

  getUnreadCounts() {
    const adminUnread = (this.localDb.adminChats || []).filter((c) => c.unreadForAdmin).length;
    const roomUnread = (this.localDb.readersRoomChats || []).filter((c) => c.unreadForAdmin).length;
    return {
      adminUnread,
      roomUnread,
      totalUnread: adminUnread + roomUnread
    };
  }
}

const store = new CloudStoryStore();

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 3800);
}

function initTheme() {
  const saved = localStorage.getItem("sam_theme") || "light";
  const downloaded = store.getDownloadedThemes();
  const validTheme = downloaded.includes(saved) ? saved : "light";
  document.documentElement.setAttribute("data-theme", validTheme);
  localStorage.setItem("sam_theme", validTheme);
}

function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove("hidden");
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add("hidden");
}

function setupModalsAndAuth(onAuthChange) {
  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close")));
  });

  let isRegisterMode = false;
  const toggleBtn = document.getElementById("toggleAuthMode");
  const nameGroup = document.getElementById("nameFieldGroup");
  const authTitle = document.getElementById("authModalTitle");
  const authSubmitBtn = document.getElementById("authSubmitBtn");
  const authSwitchText = document.getElementById("authSwitchText");

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      isRegisterMode = !isRegisterMode;
      nameGroup.classList.toggle("hidden", !isRegisterMode);
      authTitle.textContent = isRegisterMode ? t("auth_register_title") : t("auth_login_title");
      authSubmitBtn.textContent = isRegisterMode ? t("btn_register") : t("btn_login");
      authSwitchText.textContent = isRegisterMode ? t("auth_has_account") : t("auth_no_account");
      toggleBtn.textContent = isRegisterMode ? t("auth_login_link") : t("auth_register_link");
    });
  }

  const authForm = document.getElementById("authForm");
  if (authForm) {
    authForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("authEmail").value.trim();
      const password = document.getElementById("authPassword").value;
      const name = document.getElementById("authName") ? document.getElementById("authName").value.trim() : "";

      try {
        if (isRegisterMode) {
          const res = await store.register(name, email, password);
          if (res && res.gotFirstBonus) {
            showToast("Akaunti imefunguliwa! Umepata Coins 100 za mara ya kwanza pekee.");
          } else {
            showToast("Akaunti imefunguliwa! Bonus ya mara ya kwanza ilishatumika awali.");
          }
        } else {
          await store.login(email, password);
          showToast("Umefanikiwa kuingia!");
        }
        closeModal("authModal");
        renderUserNavbar(onAuthChange);
        if (onAuthChange) await onAuthChange();
      } catch (err) {
        showToast(err.message);
      }
    });
  }

  const coinCheckoutForm = document.getElementById("coinCheckoutForm");
  let selectedPkg = APP_CONFIG.COIN_PACKAGES[1];

  document.querySelectorAll(".coin-pkg").forEach((pkg) => {
    pkg.addEventListener("click", () => {
      document.querySelectorAll(".coin-pkg").forEach((p) => p.classList.remove("selected"));
      pkg.classList.add("selected");
      selectedPkg = {
        coins: Number(pkg.getAttribute("data-coins")),
        priceTzs: Number(pkg.getAttribute("data-price-tzs"))
      };
      const summaryEl = document.getElementById("selectedPackageSummary");
      if (summaryEl) {
        summaryEl.textContent = `${selectedPkg.coins} Coins — ${selectedPkg.priceTzs.toLocaleString()} TZS`;
      }
    });
  });

  if (coinCheckoutForm) {
    coinCheckoutForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const user = store.getCurrentUser();
      if (!user) {
        closeModal("coinsModal");
        openModal("authModal");
        showToast("Ingia kwenye akaunti kwanza ili kununua Coins.");
        return;
      }

      const phone = document.getElementById("payPhone").value.trim();
      const network = document.getElementById("payNetwork").value;

      if (!phone || phone.length < 4) {
        showToast("Weka namba au maelezo sahihi ya malipo.");
        return;
      }

      try {
        const res = await store.purchaseCoins({
          coins: selectedPkg.coins,
          priceTzs: selectedPkg.priceTzs,
          phone,
          network
        });
        closeModal("coinsModal");
        renderUserNavbar(onAuthChange);
        if (res && res.status === "PENDING") {
          showToast(`Ombi la malipo limeanzishwa (${res.reference}). Coins zitaongezwa baada ya uthibitisho wa malipo.`);
        } else {
          const balText = res && typeof res.balance !== "undefined" ? ` Salio jipya: ${res.balance} Coins.` : "";
          showToast("Malipo ya majaribio yamezimwa. Hakuna Coins zilizoongezwa.");
        }
        if (onAuthChange) await onAuthChange();
      } catch (err) {
        showToast(err.message);
      }
    });
  }

  renderUserNavbar(onAuthChange);
}

function renderUserNavbar(onAuthChange) {
  const userArea = document.getElementById("userArea");
  const adminLink = document.getElementById("adminLink");
  if (!userArea) return;

  if (adminLink) {
    adminLink.classList.add("hidden");
  }

  const user = store.getCurrentUser();
  const firstBonusBadge=document.querySelector('[data-i18n="hero_badge"]');
  if(firstBonusBadge)firstBonusBadge.classList.toggle('hidden',!!(user&&user.claimedFirstBonus)||store.hasClaimedFirstBonusOnDevice());
  if (!user) {
    userArea.innerHTML = `<button id="openAuthBtn" class="btn btn-primary btn-sm">${t("btn_login")}</button>`;
    const btn = document.getElementById("openAuthBtn");
    if (btn) btn.addEventListener("click", () => openModal("authModal"));
  } else {
    userArea.innerHTML = `
      <div class="user-pill">
        <span>${user.name}</span>
        <span class="coin-badge" id="navCoinsBtn" title="🪙 Buy Coins">🪙 ${user.coins}</span>
        <button id="logoutBtn" class="link-btn small">${t("btn_logout")}</button>
      </div>
    `;
    const coinsBtn = document.getElementById("navCoinsBtn");
    if (coinsBtn) coinsBtn.addEventListener("click", () => openModal("coinsModal"));
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", async () => {
        await store.logout();
        renderUserNavbar(onAuthChange);
        showToast("Umetoka kwenye akaunti.");
        if (onAuthChange) await onAuthChange();
      });
    }
  }
}
