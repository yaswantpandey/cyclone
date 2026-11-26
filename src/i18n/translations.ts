export type SupportedLanguage = "en" | "hi";

export interface TranslationCatalog {
  skipToContent: string;
  brandSubtitle: string;
  modeFamily: string;
  modeForecaster: string;
  switchToForecaster: string;
  switchToFamily: string;
  languageSwitchLabel: string;
  demoBannerBadge: string;
  demoBannerText: string;
  helplineTitle: string;
  helplineIndia: string;
  helplineNdma: string;
  helplineNdrf: string;
  aiDisclaimerShort: string;
  navFamilyHome: string;
  navMap: string;
  navGuides: string;
  navEmergencyKit: string;
  navAskGuide: string;
  navSafetyCheck: string;
  navChecking: string;
  navStormLabel: string;
  familyHeroTitle: string;
  familyHeroSubtitle: string;
  step1Badge: string;
  step1Title: string;
  step1Desc: string;
  step1CtaMap: string;
  step1CtaCheck: string;
  step2Badge: string;
  step2Title: string;
  step2Desc: string;
  step2CtaKit: string;
  step2CtaGuides: string;
  step3Badge: string;
  step3Title: string;
  step3Desc: string;
  step3CtaChat: string;
  step3CtaShelters: string;
  forecasterCalloutTitle: string;
  forecasterCalloutDesc: string;
  forecasterCalloutBtn: string;
  stormArrivingIn: string;
  hoursLabel: string;
  windSpeedLabel: string;
  waveRiseLabel: string;
  rainAlertLabel: string;
  shelterReadyLabel: string;
  redAlertTitle: string;
  redAlertAction: string;
  textSummaryToggleShow: string;
  textSummaryToggleHide: string;
}

export const TRANSLATIONS: Record<SupportedLanguage, TranslationCatalog> = {
  en: {
    skipToContent: "Skip to main content",
    brandSubtitle: "Family storm safety, flood maps & interactive weather lab",
    modeFamily: "Family Mode",
    modeForecaster: "Forecaster Mode",
    switchToForecaster: "Switch to Forecaster Mode (3D, NCMRWF & Models)",
    switchToFamily: "Back to Family Safety Mode",
    languageSwitchLabel: "हिंदी",
    demoBannerBadge: "DEMO SIMULATION DATA",
    demoBannerText:
      "Telemetry, river levels, red zones, and relief fund figures shown here are curated demo scenarios for preparedness learning. Always follow official IMD & NDMA bulletins.",
    helplineTitle: "Official Emergency Helplines (India)",
    helplineIndia: "National Emergency: 112",
    helplineNdma: "NDMA Disaster Helpline: 1078",
    helplineNdrf: "NDRF Control: 011-24363260",
    aiDisclaimerShort: "AI-generated guidance — follow official IMD/NDMA instructions.",
    navFamilyHome: "Family Safety",
    navMap: "2D Flood Map",
    navGuides: "Safety Guides",
    navEmergencyKit: "Emergency Kit",
    navAskGuide: "Ask Guide",
    navSafetyCheck: "Safety Check",
    navChecking: "Checking...",
    navStormLabel: "Storm:",
    familyHeroTitle: "Stay Safe Together: Your 3-Step Storm Plan",
    familyHeroSubtitle:
      "Simple, calm guidance for kids, families, and neighbors — check your risk, pack your Go-Bag, and know where to find safe shelter.",
    step1Badge: "STEP 1",
    step1Title: "Am I Safe?",
    step1Desc:
      "Check how close the storm is, how high coastal waves and nearby rivers may rise, and whether your neighborhood is in a flood watch zone.",
    step1CtaMap: "Open 2D Flood Map",
    step1CtaCheck: "Run AI Safety Check",
    step2Badge: "STEP 2",
    step2Title: "What Do I Pack?",
    step2Desc:
      "Use our interactive Go-Bag checklist to pack 3 days of clean drinking water, flashlights, medicines, documents, and power banks before winds arrive.",
    step2CtaKit: "Open Go-Bag Checklist",
    step2CtaGuides: "Read Family Safety Guides",
    step3Badge: "STEP 3",
    step3Title: "Where Do I Go?",
    step3Desc:
      "Review reinforced shelters and hospitals on higher ground, keep emergency helpline 112 handy, and ask our friendly Storm Safety Guide any question.",
    step3CtaChat: "Ask Storm Safety Guide",
    step3CtaShelters: "View Shelters & City Helpers",
    forecasterCalloutTitle: "Looking for 3D Vortex, MoES / NCMRWF Forecast Bust Detection & Hydro-Models?",
    forecasterCalloutDesc:
      "Switch to Forecaster Mode to access the 3D Three.js storm visualizer, Day 1–10 NWP bust probability dashboard, storm surge physics, CWC river telemetry, and parametric fund simulation.",
    forecasterCalloutBtn: "Open Forecaster Mode",
    stormArrivingIn: "Landfall estimate",
    hoursLabel: "hours",
    windSpeedLabel: "Peak Wind",
    waveRiseLabel: "Coastal Wave Rise",
    rainAlertLabel: "24h Rainfall",
    shelterReadyLabel: "Shelters & Lifelines Tracked",
    redAlertTitle: "DEMO FLOOD WATCH — Simulated River Red Zones Active",
    redAlertAction: "View Flood Red Zones →",
    textSummaryToggleShow: "Show Text & Data Table View",
    textSummaryToggleHide: "Hide Text & Data Table View",
  },
  hi: {
    skipToContent: "मुख्य सामग्री पर जाएं",
    brandSubtitle: "परिवार के लिए चक्रवात सुरक्षा, बाढ़ मानचित्र और मौसम प्रयोगशाला",
    modeFamily: "परिवार सुरक्षा मोड",
    modeForecaster: "मौसम विशेषज्ञ मोड",
    switchToForecaster: "मौसम विशेषज्ञ मोड खोलें (3D, NCMRWF और मॉडल)",
    switchToFamily: "परिवार सुरक्षा मोड पर वापस जाएं",
    languageSwitchLabel: "English",
    demoBannerBadge: "डेमो सिमुलेशन डेटा",
    demoBannerText:
      "यहाँ दिखाए गए नदी स्तर, रेड ज़ोन और राहत कोष के आँकड़े अभ्यास व तैयारी के लिए डेमो परिदृश्य हैं। कृपया हमेशा आधिकारिक IMD और NDMA चेतावनी का पालन करें।",
    helplineTitle: "आधिकारिक आपातकालीन हेल्पलाइन (भारत)",
    helplineIndia: "राष्ट्रीय आपातकाल: 112",
    helplineNdma: "NDMA आपदा हेल्पलाइन: 1078",
    helplineNdrf: "NDRF नियंत्रण कक्ष: 011-24363260",
    aiDisclaimerShort: "AI द्वारा तैयार सुझाव — कृपया आधिकारिक IMD/NDMA निर्देशों का पालन करें।",
    navFamilyHome: "परिवार सुरक्षा",
    navMap: "2D बाढ़ मानचित्र",
    navGuides: "सुरक्षा निर्देश",
    navEmergencyKit: "आपातकालीन किट",
    navAskGuide: "गाइड से पूछें",
    navSafetyCheck: "सुरक्षा जांच",
    navChecking: "जांच जारी...",
    navStormLabel: "तूफ़ान:",
    familyHeroTitle: "सुरक्षित रहें: परिवार की 3-चरणीय चक्रवात योजना",
    familyHeroSubtitle:
      "बच्चों, परिवारों और पड़ोसियों के लिए सरल मार्गदर्शन — जोखिम जानें, इमरजेंसी बैग तैयार करें और सुरक्षित आश्रय का रास्ता पहले से तय करें।",
    step1Badge: "चरण 1",
    step1Title: "क्या मैं सुरक्षित हूँ?",
    step1Desc:
      "जानें कि चक्रवात कितनी दूर है, समुद्र की लहरें और नदियों का जलस्तर कितना बढ़ सकता है, और क्या आपका क्षेत्र बाढ़ चेतावनी में है।",
    step1CtaMap: "2D बाढ़ मानचित्र देखें",
    step1CtaCheck: "AI सुरक्षा जांच करें",
    step2Badge: "चरण 2",
    step2Title: "बैग में क्या रखें?",
    step2Desc:
      "तेज़ हवा चलने से पहले 3 दिन का पीने का पानी, टॉर्च, दवाइयाँ, ज़रूरी कागज़ात और पावर बैंक पैक करने के लिए गो-बैग चेकलिस्ट उपयोग करें।",
    step2CtaKit: "गो-बैग चेकलिस्ट खोलें",
    step2CtaGuides: "सुरक्षा निर्देश पढ़ें",
    step3Badge: "चरण 3",
    step3Title: "कहाँ जाएं और मदद लें?",
    step3Desc:
      "ऊँचे स्थान पर बने सुरक्षित आश्रय और अस्पताल देखें, 112 हेल्पलाइन याद रखें, और किसी भी प्रश्न के लिए हमारे स्टॉर्म गाइड से पूछें।",
    step3CtaChat: "स्टॉर्म सेफ्टी गाइड से पूछें",
    step3CtaShelters: "आश्रय और शहर की सेवाएं देखें",
    forecasterCalloutTitle: "3D चक्रवात मॉडल, MoES / NCMRWF पूर्वानुमान और जल-प्रवाह विश्लेषण देखना चाहते हैं?",
    forecasterCalloutDesc:
      "3D Three.js विज़ुअलाइज़र, दिन 1–10 पूर्वानुमान बस्ट विश्लेषण, स्टॉर्म सर्ज और नदी बेसिन मॉडल खोलने के लिए मौसम विशेषज्ञ मोड पर जाएं।",
    forecasterCalloutBtn: "मौसम विशेषज्ञ मोड खोलें",
    stormArrivingIn: "तट पर पहुँचने का अनुमान",
    hoursLabel: "घंटे",
    windSpeedLabel: "अधिकतम हवा",
    waveRiseLabel: "समुद्री लहर वृद्धि",
    rainAlertLabel: "24 घंटे की वर्षा",
    shelterReadyLabel: "आश्रय व प्रमुख सेवाएं",
    redAlertTitle: "डेमो बाढ़ चेतावनी — सिमुलेटेड नदी रेड ज़ोन सक्रिय",
    redAlertAction: "बाढ़ रेड ज़ोन देखें →",
    textSummaryToggleShow: "टेक्स्ट और डेटा तालिका दिखाएं",
    textSummaryToggleHide: "टेक्स्ट और डेटा तालिका छुपाएं",
  },
};
