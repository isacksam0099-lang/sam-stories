const APP_CONFIG = {
  APP_NAME: "SAM STORIES",
  DEFAULT_AUTHOR: "Samson Isack",
  SUPABASE_URL: "",
  SUPABASE_ANON_KEY: "",
  PAYMENT_FUNCTION_NAME: "lipa-coins",
  FIRST_TIME_BONUS_COINS: 100,
  AD_REWARD_COINS: 5,
  AD_ESTIMATED_CREATOR_REVENUE_TZS: 50,
  DEFAULT_AUTHOR_SUBMISSION_COINS: 50,
  DEFAULT_AUTHOR_SUBMISSION_TZS: 1000,
  DEFAULT_PDF_UNLOCK_COINS: 30,
  DEFAULT_BUNDLE_COINS: 60,
  PAYMENT_DETAILS: { merchantName: "SAM STORIES", nmb: "", halopesa: "", airtel: "", tigopesa: "", vodacom: "" },
  THEMES: [
    { id: "dark", label: "Midnight", free: false, unlockCost: 20 },
    { id: "blue", label: "Ocean Blue", free: false, unlockCost: 25 },
    { id: "floral", label: "Rose Garden", free: false, unlockCost: 25 },
    { id: "zoo", label: "Fresh Green", free: false, unlockCost: 25 },
    { id: "sunset", label: "Sunset Glow", free: false, unlockCost: 30 },
    { id: "royal", label: "Royal Violet", free: false, unlockCost: 30 },
    { id: "mint", label: "Mint Breeze", free: false, unlockCost: 30 },
    { id: "coffee", label: "Coffee House", free: false, unlockCost: 35 },
    { id: "crimson", label: "Crimson Night", free: false, unlockCost: 35 },
    { id: "lavender", label: "Soft Lavender", free: false, unlockCost: 35 }
  ],
  COIN_PACKAGES: [
    { id: "pkg_100", coins: 100, priceTzs: 1000, label: "1,000 TZS", popular: false },
    { id: "pkg_300", coins: 300, priceTzs: 2500, label: "2,500 TZS", popular: true },
    { id: "pkg_700", coins: 700, priceTzs: 5000, label: "5,000 TZS", popular: false }
  ]
};
