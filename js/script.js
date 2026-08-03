/* ============================================================
   ReWorth – Main Script  |  Tamil ⇄ English bilingual
   ============================================================ */

(function () {
  "use strict";

  /* ── Translations ── */
  const T = {
    en: {
      nav: {
        home: "Home", detector: "AI Detector", guide: "Recycling Guide"
      },
      hero: {
        eyebrow: "✦ AI-powered circular economy",
        title1: "Turn Waste Into",
        title2: "Wealth",
        sub: "Upload or capture a photo of any waste item. Our AI powered by Google Gemini identifies it, tells you how to recycle it, and suggests eco-friendly reuse ideas.",
        cta1: "🔍 Detect Waste Now", cta2: "📖 Recycling Guide",
        trust1: "AI-Powered", trust1sub: "Gemini Vision",
        trust2: "10+", trust2sub: "Waste Categories",
        trust3: "Free", trust3sub: "Always"
      },
      detector: {
        eyebrow: "🤖 The main feature",
        title: "AI Waste Detector",
        sub: "Upload or capture a photo — Gemini AI tells you exactly what it is and how to handle it.",
        camera: "📷 Camera", capture: "📸 Capture", upload: "⬆ Upload", retake: "↺ Try Another",
        analyzing: "Analyzing with Gemini AI…",
        cameraBlocked: "Camera blocked — upload a photo instead.",
        emptyHint: "Upload or capture an image to identify waste",
        resultEmpty: "Your result will appear here once you upload or capture an image.",
        wasteType: "Waste Type", disposal: "Disposal Instructions",
        suggestions: "Recycling Suggestions", explanation: "Explanation"
      },
      guide: {
        eyebrow: "📖 Know-how",
        title: "Recycling Guide",
        sub: "Everything you need to know about every type of waste — from plastic to e-waste.",
        howTo: "How to Recycle", reuse: "Reuse Ideas", all: "All"
      },
      stats: {
        s1: "Waste Categories", s2: "Free to Use", s3: "AI Available", s4: "Worth Saving"
      },
      gemini: {
        title: "Setup Gemini API Key",
        desc: "To identify this waste item and get recycling suggestions, paste your Google AI Studio API key below.",
        keyLabel: "API Key", keyPlaceholder: "AIza…",
        saveBtn: "Save & Analyze",
        ready: "Ready — using Gemini AI",
        mock: "Demo mode — configure key for real AI",
        saved: "Gemini API key saved!", noKey: "Please enter an API key",
        invalidKey: "Invalid API Key. Please double check and try again.",
        analysisFailed: "AI analysis failed. Please try again."
      },
      footer: {
        tagline: "Turn Today's Waste into Tomorrow's Wealth.",
        quickLinks: "Quick Links", contact: "Contact", rights: "All rights reserved."
      }
    },
    ta: {
      nav: {
        home: "முகப்பு", detector: "AI கண்டறிவி", guide: "மறுசுழற்சி வழிகாட்டி"
      },
      hero: {
        eyebrow: "✦ AI-இயங்கும் சுழற்சி பொருளாதாரம்",
        title1: "கழிவை ",
        title2: "செல்வமாக மாற்றுங்கள்",
        sub: "எந்தவொரு கழிவுப் பொருளின் படத்தையும் பதிவேற்றுங்கள் அல்லது பிடியுங்கள். Google Gemini-ஆல் இயங்கும் நமது AI அதை அடையாளம் காண்கிறது, மறுசுழற்சி செய்ய வழிகாட்டுகிறது.",
        cta1: "🔍 கழிவை கண்டறியுங்கள்", cta2: "📖 மறுசுழற்சி வழிகாட்டி",
        trust1: "AI-இயங்கும்", trust1sub: "Gemini தொழில்நுட்பம்",
        trust2: "10+", trust2sub: "கழிவு வகைகள்",
        trust3: "இலவசம்", trust3sub: "எப்போதும்"
      },
      detector: {
        eyebrow: "🤖 முக்கிய அம்சம்",
        title: "AI கழிவு கண்டறிவி",
        sub: "படத்தை பதிவேற்றுங்கள் அல்லது பிடியுங்கள் — Gemini AI அது என்ன என்பதை சரியாக கூறும்.",
        camera: "📷 கேமரா", capture: "📸 படம் எடு", upload: "⬆ பதிவேற்று", retake: "↺ மீண்டும் முயற்சி",
        analyzing: "Gemini AI பகுப்பாய்வு செய்கிறது…",
        cameraBlocked: "கேமரா தடுக்கப்பட்டது — படத்தை பதிவேற்றுங்கள்.",
        emptyHint: "கழிவை அடையாளம் காண படத்தை பதிவேற்றுங்கள்",
        resultEmpty: "நீங்கள் படம் பதிவேற்றியவுடன் முடிவு இங்கே தோன்றும்.",
        wasteType: "கழிவு வகை", disposal: "அகற்றல் வழிமுறைகள்",
        suggestions: "மறுசுழற்சி ஆலோசனைகள்", explanation: "விளக்கம்"
      },
      guide: {
        eyebrow: "📖 அறிவு",
        title: "மறுசுழற்சி வழிகாட்டி",
        sub: "ஒவ்வொரு வகை கழிவையும் பற்றி நீங்கள் தெரிந்து கொள்ள வேண்டியது அனைத்தும் இங்கே.",
        howTo: "எப்படி மறுசுழற்சி செய்வது", reuse: "மறுபயன்பாட்டு யோசனைகள்", all: "அனைத்தும்"
      },
      stats: {
        s1: "கழிவு வகைகள்", s2: "இலவசமாக பயன்படுத்த", s3: "AI கிடைக்கிறது", s4: "காக்க வேண்டிய கிரகம்"
      },
      gemini: {
        title: "Gemini API திறவுகோல் அமைப்பு",
        desc: "இந்த கழிவுப் பொருளை அடையாளம் கண்டு மறுசுழற்சி ஆலோசனைகளைப் பெற, உங்கள் Google AI Studio API திறவுகோலை கீழே ஒட்டவும்.",
        keyLabel: "API திறவுகோல்", keyPlaceholder: "AIza…",
        saveBtn: "சேமித்து பகுப்பாய்",
        ready: "தயார் — Gemini AI பயன்படுத்துகிறது",
        mock: "போலி முறை — உண்மையான AI-க்கு திறவுகோல் சேர்க்கவும்",
        saved: "Gemini API திறவுகோல் சேமிக்கப்பட்டது!", noKey: "API திறவுகோலை உள்ளிடுங்கள்",
        invalidKey: "தவறான API திறவுகோல். சரிபார்த்து மீண்டும் முயற்சிக்கவும்.",
        analysisFailed: "AI பகுப்பாய்வு தோல்வி அடைந்தது. மீண்டும் முயற்சிக்கவும்."
      },
      footer: {
        tagline: "இன்றைய கழிவை நாளைய செல்வமாக மாற்றுங்கள்.",
        quickLinks: "விரைவு இணைப்புகள்", contact: "தொடர்பு", rights: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை."
      }
    }
  };

  /* ── Recycling data ── */
  const RECYCLING_DATA = [
    {
      id: "plastic", icon: "♻",
      en: { name: "Plastic", desc: "Bottles, containers, packaging film.",
            howTo: "Rinse thoroughly, remove caps, flatten where possible. Check the recycling number (#1–7) on the bottom.",
            steps: ["Rinse containers with water", "Remove caps and labels if possible", "Place in dry recyclables bin"],
            tips: "Can be repurposed as planters, storage containers, or DIY organizers." },
      ta: { name: "பிளாஸ்டிக்", desc: "பாட்டில்கள், கொள்கலன்கள், பொதிகள்.",
            howTo: "நன்றாக கழுவி, மூடிகளை நீக்கி, தட்டையாக்கவும். கீழே உள்ள மறுசுழற்சி எண்ணை (#1–7) சரிபாருங்கள்.",
            steps: ["தண்ணீரால் கழுவுங்கள்", "மூடிகளை மற்றும் லேபிள்களை நீக்குங்கள்", "உலர் மறுசுழற்சி தொட்டியில் வையுங்கள்"],
            tips: "தாவரக் கலன்கள், சேமிப்பு கொள்கலன்கள் அல்லது DIY பொருட்களாக மறுபயன்படுத்தலாம்." }
    },
    {
      id: "paper", icon: "📄",
      en: { name: "Paper", desc: "Newspapers, documents, envelopes.",
            howTo: "Keep dry, remove staples and tape. Contaminated (greasy/wet) paper goes in trash.",
            steps: ["Remove staples, tape, plastic windows", "Keep dry — wet paper can't be recycled", "Bundle and place in paper recycling"],
            tips: "Shred for compost, use as gift wrap, or donate to schools for art projects." },
      ta: { name: "காகிதம்", desc: "செய்தித்தாள்கள், ஆவணங்கள், உறைகள்.",
            howTo: "உலர்வாக வையுங்கள், ஸ்டேபிள்கள் மற்றும் டேப்பை நீக்குங்கள். எண்ணெய் படிந்த காகிதம் குப்பையில் போடுங்கள்.",
            steps: ["ஸ்டேபிள்கள், டேப் நீக்குங்கள்", "ஈரமான காகிதம் மறுசுழற்சி செய்ய முடியாது", "தொகுத்து காகித மறுசுழற்சி தொட்டியில் வையுங்கள்"],
            tips: "உரமாக்கல், பரிசு பொதி அல்லது பள்ளிகளுக்கு கொடுக்கலாம்." }
    },
    {
      id: "glass", icon: "🍾",
      en: { name: "Glass", desc: "Jars, bottles, broken glassware.",
            howTo: "Rinse, sort by color if required by your local facility (clear, green, brown).",
            steps: ["Rinse thoroughly", "Remove metal lids and caps", "Sort by color if necessary"],
            tips: "Repurpose as candle holders, vases, or storage jars." },
      ta: { name: "கண்ணாடி", desc: "ஜாடிகள், பாட்டில்கள், உடைந்த கண்ணாடி.",
            howTo: "கழுவி, தேவைப்பட்டால் நிறத்தின்படி பிரிக்கவும் (வெளிர், பச்சை, பழுப்பு).",
            steps: ["நன்றாக கழுவுங்கள்", "உலோக மூடிகளை நீக்குங்கள்", "தேவைப்பட்டால் நிறம் வாரியாக பிரிக்கவும்"],
            tips: "மெழுகுவர்த்தி நிலையங்கள், குவளைகள் அல்லது சேமிப்பு ஜாடிகளாக மறுபயன்படுத்தலாம்." }
    },
    {
      id: "metal", icon: "🔩",
      en: { name: "Metal", desc: "Cans, foil, small hardware.",
            howTo: "Rinse cans, flatten aluminum cans if possible, bundle small items.",
            steps: ["Rinse food/beverage cans", "Flatten to save space", "Place in metal recycling bin"],
            tips: "Great for DIY planters, tool organizers, or art projects." },
      ta: { name: "உலோகம்", desc: "டின்கள், ஃபாயில், சிறிய பொருட்கள்.",
            howTo: "டின்களை கழுவி, அலுமினியம் டின்களை தட்டையாக்கவும், சிறிய பொருட்களை தொகுக்கவும்.",
            steps: ["உணவு/பானம் டின்களை கழுவுங்கள்", "இடம் சேமிக்க தட்டையாக்குங்கள்", "உலோக மறுசுழற்சி தொட்டியில் வையுங்கள்"],
            tips: "DIY தாவரக் கலன்கள், கருவி ஏற்பாடு அல்லது கலைப் பணிகளுக்கு உகந்தது." }
    },
    {
      id: "cardboard", icon: "📦",
      en: { name: "Cardboard", desc: "Boxes, cartons, packaging.",
            howTo: "Flatten boxes, keep dry, remove tape and labels. Waxed cardboard is not recyclable.",
            steps: ["Flatten all boxes", "Remove tape, labels, foam inserts", "Keep dry and stack for pickup"],
            tips: "Perfect for shipping, storage, or kids' craft projects." },
      ta: { name: "அட்டை", desc: "பெட்டிகள், கார்ட்டன்கள், பொதிகள்.",
            howTo: "பெட்டிகளை தட்டையாக்கி, உலர்வாக வைத்து, டேப் மற்றும் லேபிள்களை நீக்கவும்.",
            steps: ["அனைத்து பெட்டிகளையும் தட்டையாக்குங்கள்", "டேப், லேபிள்களை நீக்குங்கள்", "உலர்வாக வைத்து சேகரிப்புக்கு தயார் செய்யுங்கள்"],
            tips: "அனுப்புதல், சேமிப்பு அல்லது குழந்தைகள் கைவினை பணிகளுக்கு சிறந்தது." }
    },
    {
      id: "organic", icon: "🍎",
      en: { name: "Organic Waste", desc: "Food scraps, garden trimmings.",
            howTo: "Compost at home or use municipal organic collection. Avoid meat, dairy, oils in home compost.",
            steps: ["Separate food scraps from trash", "Add to compost bin or collection", "Turn compost regularly for faster breakdown"],
            tips: "Finished compost enriches garden soil. Biogas from organic waste can generate energy." },
      ta: { name: "இயற்கை கழிவு", desc: "உணவு எச்சங்கள், தோட்ட கழிவுகள்.",
            howTo: "வீட்டில் உரமாக்கவும் அல்லது நகராட்சி சேகரிப்புக்கு அனுப்பவும். இறைச்சி, பால் பொருட்களை வீட்டு உரத்தில் சேர்க்காதீர்கள்.",
            steps: ["உணவு எச்சங்களை குப்பையிலிருந்து பிரிக்கவும்", "உரக் தொட்டியில் சேர்க்கவும்", "விரைவான மட்கலுக்கு தொடர்ந்து கிளறவும்"],
            tips: "முடிந்த உரம் தோட்ட மண்ணை வளப்படுத்துகிறது. உயிர்வாயு ஆற்றல் உற்பத்திக்கும் பயன்படுகிறது." }
    },
    {
      id: "ewaste", icon: "📱",
      en: { name: "E-Waste", desc: "Cables, batteries, old devices.",
            howTo: "Drop at certified e-waste collection centers. Never throw in regular trash — contains toxic materials.",
            steps: ["Locate certified e-waste center", "Wipe personal data from devices", "Drop off or schedule pickup"],
            tips: "Donate working devices. Many components can be salvaged and refurbished." },
      ta: { name: "மின்னணு கழிவு", desc: "கேபிள்கள், பேட்டரிகள், பழைய சாதனங்கள்.",
            howTo: "சான்றளிக்கப்பட்ட மின்னணு கழிவு மையங்களில் ஒப்படைக்கவும். சாதாரண குப்பையில் போடாதீர்கள் — நச்சு பொருட்கள் உள்ளன.",
            steps: ["சான்றளிக்கப்பட்ட மின்னணு கழிவு மையத்தை கண்டுபிடியுங்கள்", "சாதனங்களில் இருந்து தனிப்பட்ட தகவல்களை நீக்குங்கள்", "ஒப்படையுங்கள் அல்லது சேகரிப்பை திட்டமிடுங்கள்"],
            tips: "பயன்படும் சாதனங்களை நன்கொடையாக வழங்குங்கள். பல பாகங்களை சேகரித்து புதுப்பிக்கலாம்." }
    },
    {
      id: "fabric", icon: "👕",
      en: { name: "Fabric / Textiles", desc: "Old clothing, linens, textiles.",
            howTo: "Donate wearable items. Send damaged textiles to textile recycling facilities.",
            steps: ["Wash and dry items", "Donate wearable clothing to charities", "Recycle damaged textiles at drop-off centers"],
            tips: "Cut into cleaning rags, make patchwork, or repurpose as tote bags." },
      ta: { name: "துணி / ஆடைகள்", desc: "பழைய ஆடைகள், படுக்கை விரிப்புகள், துணிகள்.",
            howTo: "அணியக்கூடிய பொருட்களை நன்கொடையாக வழங்குங்கள். சேதமடைந்த துணிகளை மறுசுழற்சி மையங்களுக்கு அனுப்புங்கள்.",
            steps: ["பொருட்களை கழுவி உலர்த்துங்கள்", "அணியக்கூடிய ஆடைகளை தொண்டு நிறுவனங்களுக்கு வழங்குங்கள்", "சேதமடைந்த துணிகளை மறுசுழற்சி செய்யுங்கள்"],
            tips: "சுத்தப்படுத்தும் துணிகளாக வெட்டலாம், பட்ச்வொர்க் செய்யலாம் அல்லது பைகளாக மாற்றலாம்." }
    },
    {
      id: "rubber", icon: "⚙",
      en: { name: "Rubber / Tires", desc: "Tires, rubber soles, seals.",
            howTo: "Take to specialized rubber recycling centers. Some tire shops accept old tires for free.",
            steps: ["Contact local rubber recycling center", "Transport tires responsibly", "Some shops accept for free disposal"],
            tips: "Can be repurposed as flooring, garden mulch, or DIY mats." },
      ta: { name: "ரப்பர் / டயர்கள்", desc: "டயர்கள், ரப்பர் சோல்கள், சீல்கள்.",
            howTo: "சிறப்பு ரப்பர் மறுசுழற்சி மையங்களுக்கு கொண்டு செல்லுங்கள். சில டயர் கடைகள் பழைய டயர்களை இலவசமாக ஏற்கின்றன.",
            steps: ["உள்ளூர் ரப்பர் மறுசுழற்சி மையத்தை தொடர்பு கொள்ளுங்கள்", "டயர்களை பொறுப்புடன் கொண்டு செல்லுங்கள்", "சில கடைகள் இலவசமாக ஏற்கின்றன"],
            tips: "தரை விரிப்பு, தோட்ட மல்ச் அல்லது DIY பாயாக மறுபயன்படுத்தலாம்." }
    },
    {
      id: "mixed", icon: "🗑",
      en: { name: "Mixed Waste", desc: "Multi-material or unclear items.",
            howTo: "Separate components where possible (e.g., remove metal from plastic). Check with local facility.",
            steps: ["Try to separate different materials", "Check local guidelines for mixed materials", "When in doubt, ask facility staff"],
            tips: "Many mixed items can be creatively repurposed case-by-case." },
      ta: { name: "கலப்பு கழிவு", desc: "பல பொருட்கள் கலந்த அல்லது தெளிவற்ற பொருட்கள்.",
            howTo: "முடிந்தவரை பாகங்களை பிரிக்கவும். உள்ளூர் வசதியுடன் சரிபாருங்கள்.",
            steps: ["வெभिन्न பொருட்களை பிரிக்க முயற்சியுங்கள்", "கலப்பு பொருட்களுக்கான உள்ளூர் வழிகாட்டுதல்களை சரிபாருங்கள்", "சந்தேகம் இருந்தால் மையத்தினரிடம் கேளுங்கள்"],
            tips: "பல கலப்பு பொருட்களை படைப்பாற்றலுடன் மறுபயன்படுத்தலாம்." }
    }
  ];

  /* ── State ── */
  const state = {
    lang: "en",
    theme: "light",
    initialized: false
  };

  /* ── Helpers ── */
  function $(s) { return document.querySelector(s); }
  function $$(s) { return Array.from(document.querySelectorAll(s)); }
  function t(path) {
    return path.split(".").reduce((o, k) => (o && o[k] !== undefined ? o[k] : ""), T[state.lang]);
  }

  let _toastTimer;
  function toast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(_toastTimer);
    _toastTimer = setTimeout(() => el.classList.add("hidden"), 3000);
  }

  /* ── Apply translations to the whole page ── */
  function applyLang() {
    const l = state.lang;

    // Navbar & Brand
    $("#langLabel").textContent = l === "en" ? "தமிழ்" : "English";
    const navLinks = $$(".nav-links a");
    if (navLinks[0]) navLinks[0].textContent = t("nav.home");
    if (navLinks[1]) navLinks[1].textContent = t("nav.detector");
    if (navLinks[2]) navLinks[2].textContent = t("nav.guide");

    const drawerLinks = $$(".mobile-drawer a");
    if (drawerLinks[0]) drawerLinks[0].textContent = t("nav.home");
    if (drawerLinks[1]) drawerLinks[1].textContent = t("nav.detector");
    if (drawerLinks[2]) drawerLinks[2].textContent = t("nav.guide");

    // Hero
    const heroEyebrow = $(".hero .eyebrow"); if (heroEyebrow) heroEyebrow.textContent = t("hero.eyebrow");
    const h1 = $(".hero .display"); if (h1) h1.innerHTML = `${t("hero.title1")}<br><span class="gradient-text">${t("hero.title2")}</span>`;
    const heroSub = $(".hero-sub"); if (heroSub) heroSub.textContent = t("hero.sub");
    const heroCta1 = $('a[href="#detector"].btn-primary'); if (heroCta1) heroCta1.textContent = t("hero.cta1");
    const heroCta2 = $('a[href="#guide"].btn-secondary'); if (heroCta2) heroCta2.textContent = t("hero.cta2");
    
    const trustItems = $$(".trust-item");
    if (trustItems[0]) { trustItems[0].querySelector("strong").textContent = t("hero.trust1"); trustItems[0].querySelector("span").textContent = t("hero.trust1sub"); }
    if (trustItems[1]) { trustItems[1].querySelector("strong").textContent = t("hero.trust2"); trustItems[1].querySelector("span").textContent = t("hero.trust2sub"); }
    if (trustItems[2]) { trustItems[2].querySelector("strong").textContent = t("hero.trust3"); trustItems[2].querySelector("span").textContent = t("hero.trust3sub"); }

    // Detector section
    const detEyebrow = $(".detector-section .eyebrow"); if (detEyebrow) detEyebrow.textContent = t("detector.eyebrow");
    const detTitle = $(".detector-section .display"); if (detTitle) detTitle.textContent = t("detector.title");
    const detSub = $(".detector-section .section-sub"); if (detSub) detSub.textContent = t("detector.sub");
    
    const startCamBtn = $("#startCameraBtn"); if (startCamBtn) startCamBtn.textContent = t("detector.camera");
    const captureBtn  = $("#captureBtn");     if (captureBtn)  captureBtn.textContent  = t("detector.capture");
    const uploadBtn   = $("#uploadBtn");      if (uploadBtn)   uploadBtn.textContent   = t("detector.upload");
    const retakeBtn   = $("#retakeBtn");      if (retakeBtn)   retakeBtn.textContent   = t("detector.retake");
    
    const analyzingTxt = $("#detectorAnalyzing span"); if (analyzingTxt) analyzingTxt.textContent = t("detector.analyzing");
    const detErrTxt   = $("#detectorError");  if (detErrTxt)   detErrTxt.textContent   = t("detector.cameraBlocked");
    const detEmptySpan = $("#detectorEmpty span"); if (detEmptySpan) detEmptySpan.textContent = t("detector.emptyHint");
    
    const resultEmptyEl = $("#resultEmpty p"); if (resultEmptyEl) resultEmptyEl.textContent = t("detector.resultEmpty");
    const resultLabelEl = $(".result-label"); if (resultLabelEl) resultLabelEl.textContent = t("detector.wasteType");
    
    const rrLabels = $$(".rr-label");
    if (rrLabels[0]) rrLabels[0].textContent = t("detector.disposal");
    if (rrLabels[1]) rrLabels[1].textContent = t("detector.suggestions");
    if (rrLabels[2]) rrLabels[2].textContent = t("detector.explanation");

    // Guide section
    const guideEyebrow = $(".guide-section .eyebrow"); if (guideEyebrow) guideEyebrow.textContent = t("guide.eyebrow");
    const guideTitle   = $(".guide-section .display");  if (guideTitle)  guideTitle.textContent   = t("guide.title");
    const guideSub     = $(".guide-section .section-sub"); if (guideSub) guideSub.textContent     = t("guide.sub");

    // Stats
    const statLabels = $$(".stat-label");
    ["stats.s1","stats.s2","stats.s3","stats.s4"].forEach((k, i) => { if (statLabels[i]) statLabels[i].textContent = t(k); });

    // CTA
    const ctaTitle = $(".cta-inner .display");
    if (ctaTitle) ctaTitle.innerHTML = t("cta.title") ? t("cta.title").replace("\n", "<br>") : "Every piece of waste has value.<br>Let AI help you discover it.";

    // Modal
    const keyModalH3 = $("#geminiKeyModal h3"); if (keyModalH3) keyModalH3.textContent = t("gemini.title");
    const keyModalP  = $("#geminiKeyModal p"); if (keyModalP) keyModalP.textContent = t("gemini.desc");
    const keyModalFormLabel = $("#geminiModalForm label"); if (keyModalFormLabel) keyModalFormLabel.textContent = t("gemini.keyLabel");
    const keyModalSubmit = $("#geminiModalForm button[type='submit']"); if (keyModalSubmit) keyModalSubmit.textContent = t("gemini.saveBtn");

    // Footer
    const footerTagline = $(".footer-tagline"); if (footerTagline) footerTagline.textContent = t("footer.tagline");
    const footerHeadings = $$(".footer-heading");
    if (footerHeadings[0]) footerHeadings[0].textContent = t("footer.contact");
    if (footerHeadings[1]) footerHeadings[1].textContent = t("footer.quickLinks");
    const footerLinks = $$(".site-footer a");
    if (footerLinks[0]) footerLinks[0].textContent = t("nav.home");
    if (footerLinks[1]) footerLinks[1].textContent = t("nav.detector");
    if (footerLinks[2]) footerLinks[2].textContent = t("nav.guide");

    // Re-render Guide if initialised
    if (state.initialized) {
      initGuide();
      renderGuide();
    }
  }

  /* ── Theme ── */
  function setTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("rw_theme", theme);
    $("#themeToggle").textContent = theme === "dark" ? "☀" : "🌙";
  }

  function initTheme() {
    const saved = localStorage.getItem("rw_theme") || "light";
    setTheme(saved);
    $("#themeToggle").addEventListener("click", () => setTheme(state.theme === "dark" ? "light" : "dark"));
  }

  /* ── Reveal on scroll ── */
  function initReveal() {
    const els = $$(".reveal");
    if (!window.IntersectionObserver) { els.forEach(e => e.classList.add("in")); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); });
    }, { threshold: 0.12 });
    els.forEach(e => io.observe(e));
  }

  /* ── Counters ── */
  function initCounters() {
    const nums = $$(".stat-num");
    if (!window.IntersectionObserver) {
      nums.forEach(el => {
        el.textContent = (parseInt(el.dataset.count) || 0).toLocaleString() + (el.dataset.suffix || "");
      });
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count) || 0;
        const suffix = el.dataset.suffix || "";
        let start = null;
        const step = ts => {
          if (!start) start = ts;
          const p = Math.min((ts - start) / 1600, 1);
          el.textContent = Math.round(target * (1 - Math.pow(1-p, 3))).toLocaleString() + suffix;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        io.unobserve(el);
      });
    }, { threshold: 0.4 });
    nums.forEach(n => io.observe(n));
  }

  /* ── Nav ── */
  function initNav() {
    const hamburger = $("#hamburgerBtn");
    const drawer    = $("#mobileDrawer");
    hamburger.addEventListener("click", () => drawer.classList.toggle("open"));
    $$("#mobileDrawer a").forEach(a => a.addEventListener("click", () => drawer.classList.remove("open")));

    const scrollTopBtn = $("#scrollTopBtn");
    window.addEventListener("scroll", () => {
      scrollTopBtn.classList.toggle("hidden", window.scrollY < 500);
    });
    scrollTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ── AI Detector ── */
  const detector = {
    stream: null,
    lastResult: null,
    pendingBlobOrFile: null,
    els: {},
    init() {
      this.els = {
        video: $("#cameraVideo"), img: $("#capturedImage"),
        empty: $("#detectorEmpty"), analyzing: $("#detectorAnalyzing"),
        scanOverlay: $("#scanOverlay"), canvas: $("#captureCanvas"),
        error: $("#detectorError"),
        startCameraBtn: $("#startCameraBtn"), captureBtn: $("#captureBtn"),
        uploadBtn: $("#uploadBtn"), retakeBtn: $("#retakeBtn"),
        fileInput: $("#fileInput"),
        resultEmpty: $("#resultEmpty"), resultPanel: $("#resultPanel"),
        resultIcon: $("#resultIcon"), resultType: $("#resultType"),
        resultCat: $("#resultCat"), resultConf: $("#resultConf"),
        resultDisposal: $("#resultDisposal"),
        resultSuggestions: $("#resultSuggestions"),
        resultExplanation: $("#resultExplanation")
      };
      this.els.startCameraBtn.addEventListener("click", () => this.startCamera());
      this.els.captureBtn.addEventListener("click",     () => this.capture());
      this.els.uploadBtn.addEventListener("click",      () => this.els.fileInput.click());
      this.els.retakeBtn.addEventListener("click",      () => this.reset());
      this.els.fileInput.addEventListener("change",     e  => this.handleUpload(e));
    },
    async startCamera() {
      this.els.error.classList.add("hidden");
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
        this.stream = stream;
        this.els.video.srcObject = stream;
        await this.els.video.play();
        this.els.video.classList.remove("hidden");
        this.els.empty.classList.add("hidden");
        this.els.startCameraBtn.classList.add("hidden");
        this.els.captureBtn.classList.remove("hidden");
        this.els.scanOverlay.classList.remove("hidden");
      } catch (_) { this.els.error.classList.remove("hidden"); }
    },
    capture() {
      const { video, canvas } = this.els;
      canvas.width  = video.videoWidth  || 640;
      canvas.height = video.videoHeight || 480;
      canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(blob => { this.showImage(blob); this.stopStream(); this.runDetection(blob); }, "image/jpeg", 0.85);
    },
    handleUpload(e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      this.showImageURL(URL.createObjectURL(file));
      this.runDetection(file);
    },
    showImageURL(url) {
      this.els.video.classList.add("hidden");
      this.els.img.src = url;
      this.els.img.classList.remove("hidden");
      this.els.empty.classList.add("hidden");
      this.els.startCameraBtn.classList.add("hidden");
      this.els.captureBtn.classList.add("hidden");
      this.els.retakeBtn.classList.remove("hidden");
      this.els.scanOverlay.classList.add("hidden");
    },
    showImage(blob) { this.showImageURL(URL.createObjectURL(blob)); },
    async runDetection(blobOrFile) {
      // Setup panels
      this.els.resultPanel.classList.add("hidden");
      this.els.resultEmpty.classList.add("hidden");
      this.els.analyzing.classList.remove("hidden");

      const apiKey = localStorage.getItem("rw_gemini_key") || "";

      // Helper: display the result object
      const showResult = (d) => {
        this.lastResult = d;
        this.els.resultIcon.textContent        = "♻";
        this.els.resultType.textContent        = d.waste_type   || "—";
        this.els.resultCat.textContent         = d.category     || "—";
        this.els.resultConf.textContent        = "AI ✓";
        this.els.resultDisposal.textContent    = d.disposal      || "—";
        this.els.resultSuggestions.textContent = d.suggestions   || "—";
        this.els.resultExplanation.textContent = d.explanation   || "—";

        this.els.analyzing.classList.add("hidden");
        this.els.resultPanel.classList.remove("hidden");
      };

      // Prompt for API key if missing
      if (!apiKey) {
        this.pendingBlobOrFile = blobOrFile;
        this.els.analyzing.classList.add("hidden");
        
        const modal = $("#geminiKeyModal");
        if (modal) {
          modal.classList.remove("hidden");
          const errorLabel = $("#geminiModalError");
          if (errorLabel) errorLabel.classList.add("hidden");
          const keyInput = $("#geminiModalKeyInput");
          if (keyInput) {
            keyInput.value = "";
            keyInput.focus();
          }
        }
        return;
      }

      // We have a key, run direct client-side vision query
      try {
        const base64Data = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload  = () => resolve(reader.result.split(",")[1]);
          reader.onerror = reject;
          reader.readAsDataURL(blobOrFile);
        });

        const mimeType = blobOrFile.type || "image/jpeg";
        const promptText = `You are an expert waste management AI assistant.
Analyze the provided image and identify the waste material.
Respond ONLY with a JSON object (no markdown fences, no extra text) with these exact keys:
{
  "waste_type": "<specific name, e.g. Plastic Bottle or Aluminium Can>",
  "category": "<broad category, e.g. Recyclable Plastic or Metal>",
  "explanation": "<2-3 sentence description of what you see and why it belongs to this category>",
  "disposal": "<clear, actionable disposal instruction>",
  "suggestions": "<2-3 recycling or reuse suggestions separated by semicolons>"
}`;

        const MODELS = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-1.5-flash"];
        const body = JSON.stringify({
          contents: [{ parts: [{ text: promptText }, { inline_data: { mime_type: mimeType, data: base64Data } }] }]
        });

        let success = false;
        let lastErr = "";
        let authErr = false;

        for (const model of MODELS) {
          const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
          let res, js;
          try {
            res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body });
            js  = await res.json();
          } catch (_) { continue; }

          if (res.ok) {
            try {
              let text = js.candidates[0].content.parts[0].text.trim()
                .replace(/^```[a-zA-Z]*\n?/, "").replace(/\n?```$/, "");
              const data = JSON.parse(text);
              showResult(data);
              success = true;
              this.pendingBlobOrFile = null;
              break;
            } catch (_) {}
          } else {
            const msg = (js.error && js.error.message) || "";
            lastErr = msg;
            if (res.status === 401 || res.status === 403) {
              authErr = true;
              break;
            }
          }
        }

        if (!success) {
          this.els.analyzing.classList.add("hidden");
          this.els.resultEmpty.classList.remove("hidden");

          if (authErr) {
            // Remove key and open modal with error
            localStorage.removeItem("rw_gemini_key");
            refreshFABStatus();
            this.pendingBlobOrFile = blobOrFile;
            
            const modal = $("#geminiKeyModal");
            if (modal) {
              modal.classList.remove("hidden");
              const errorLabel = $("#geminiModalError");
              if (errorLabel) {
                errorLabel.textContent = t("gemini.invalidKey");
                errorLabel.classList.remove("hidden");
              }
              const keyInput = $("#geminiModalKeyInput");
              if (keyInput) {
                keyInput.value = "";
                keyInput.focus();
              }
            }
          } else {
            toast(t("gemini.analysisFailed"));
            console.error("Gemini failed: " + lastErr);
          }
        }

      } catch (err) {
        console.error("Error reading file: ", err);
        this.els.analyzing.classList.add("hidden");
        this.els.resultEmpty.classList.remove("hidden");
        toast(t("gemini.analysisFailed"));
      }
    },
    reset() {
      this.stopStream();
      ["img","video","analyzing","scanOverlay"].forEach(k => this.els[k].classList.add("hidden"));
      ["empty","resultEmpty","startCameraBtn"].forEach(k => this.els[k].classList.remove("hidden"));
      ["resultPanel","captureBtn","retakeBtn","error"].forEach(k => this.els[k].classList.add("hidden"));
      this.els.fileInput.value = "";
      this.lastResult = null;
      this.pendingBlobOrFile = null;
    },
    stopStream() {
      if (this.stream) { this.stream.getTracks().forEach(t => t.stop()); this.stream = null; }
      this.els.scanOverlay.classList.add("hidden");
    }
  };

  /* ── Recycling Guide ── */
  let activeGuideFilter = "all";

  function renderGuide() {
    const grid = $("#guideGrid");
    if (!grid) return;
    const filtered = activeGuideFilter === "all"
      ? RECYCLING_DATA
      : RECYCLING_DATA.filter(d => d.id === activeGuideFilter);
    const lang = state.lang;
    const howToLabel = t("guide.howTo");
    const reuseLabel = t("guide.reuse");
    grid.innerHTML = filtered.map(d => {
      const info  = d[lang];
      const steps = info.steps.map((s, i) =>
        `<div class="gc-step"><span>${s}</span></div>`).join("");
      return `<div class="guide-card reveal in">
        <div class="gc-head"><div class="gc-icon">${d.icon}</div><div class="gc-name">${info.name}</div></div>
        <p class="gc-desc">${info.desc}</p>
        <div class="gc-section-title">${howToLabel}</div>
        <div class="gc-tips">${info.howTo}</div>
        <div class="gc-steps">${steps}</div>
        <div class="gc-section-title" style="margin-top:12px">${reuseLabel}</div>
        <div class="gc-tips">${info.tips}</div>
      </div>`;
    }).join("");
  }

  function initGuide() {
    const filterContainer = $("#guideFilters");
    if (!filterContainer) return;
    const allLabel = t("guide.all");
    filterContainer.innerHTML =
      `<button class="filter-btn active" data-id="all">${allLabel}</button>` +
      RECYCLING_DATA.map(d => {
        const name = d[state.lang].name;
        return `<button class="filter-btn" data-id="${d.id}">${name}</button>`;
      }).join("");

    // Re-bind listener because innerHTML wipes it
    filterContainer.addEventListener("click", e => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      $$(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeGuideFilter = btn.dataset.id;
      renderGuide();
    });
  }

  /* ── Gemini Key Management ── */
  function refreshFABStatus() {
    const fab = $("#geminiToggleBtn");
    if (!fab) return;
    const key = localStorage.getItem("rw_gemini_key") || "";
    if (key) {
      fab.classList.remove("needs-key");
      fab.title = t("gemini.ready");
    } else {
      fab.classList.add("needs-key");
      fab.title = t("gemini.mock");
    }
  }

  function initGeminiKeyForm() {
    const modal      = $("#geminiKeyModal");
    const closeBtn   = $("#geminiModalClose");
    const fab        = $("#geminiToggleBtn");
    const form       = $("#geminiModalForm");
    const keyInput   = $("#geminiModalKeyInput");
    const errorLabel = $("#geminiModalError");

    // Open via FAB
    fab.addEventListener("click", () => {
      modal.classList.remove("hidden");
      errorLabel.classList.add("hidden");
      const savedKey = localStorage.getItem("rw_gemini_key") || "";
      keyInput.value = savedKey;
      keyInput.focus();
    });

    // Close Modal
    const closeModal = () => {
      modal.classList.add("hidden");
      detector.pendingBlobOrFile = null; // Clear pending blob on manual cancel
    };
    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });

    // Submit key
    form.addEventListener("submit", e => {
      e.preventDefault();
      const val = keyInput.value.trim();
      if (!val) {
        errorLabel.textContent = t("gemini.noKey");
        errorLabel.classList.remove("hidden");
        return;
      }

      localStorage.setItem("rw_gemini_key", val);
      toast(t("gemini.saved"));
      refreshFABStatus();
      modal.classList.add("hidden");

      // If there was a pending scan, run it immediately!
      if (detector.pendingBlobOrFile) {
        const blob = detector.pendingBlobOrFile;
        detector.pendingBlobOrFile = null;
        detector.runDetection(blob);
      }
    });
  }

  /* ── Lang toggle ── */
  function initLang() {
    const toggle  = $("#langToggle");
    const toggleM = $("#langToggleMobile");
    const toggleMobileBtn = $("#mobileDrawer button.lang-btn");
    function switchLang() {
      state.lang = state.lang === "en" ? "ta" : "en";
      applyLang();
    }
    if (toggle)  toggle.addEventListener("click",  switchLang);
    if (toggleM) toggleM.addEventListener("click", switchLang);
    if (toggleMobileBtn) toggleMobileBtn.addEventListener("click", switchLang);
  }

  /* ── Main init ── */
  function init() {
    const yr = $("#year");
    if (yr) yr.textContent = new Date().getFullYear();
    
    initTheme();
    initLang();
    initReveal();
    initCounters();
    initNav();
    
    detector.init();
    initGuide();
    renderGuide();
    initGeminiKeyForm();
    refreshFABStatus();
    
    applyLang();
    state.initialized = true;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();
