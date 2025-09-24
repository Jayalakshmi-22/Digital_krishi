export interface TranslationData {
  [key: string]: {
    [language: string]: string;
  };
}

export const translations: TranslationData = {
  // Header and Navigation
  digital_krishi_officer: {
    en: "Digital Krishi Officer",
    te: "డిజిటల్ కృషి అధికారి",
    kn: "ಡಿಜಿಟಲ್ ಕೃಷಿ ಅಧಿಕಾರಿ",
    hi: "डिजिटल कृषि अधिकारी",
    ml: "ഡിജിറ്റൽ കൃഷി ഓഫീസർ"
  },
  ai_agricultural_guidance: {
    en: "AI Agricultural Guidance",
    te: "AI వ్యవసాయ మార్గదర్శకత్వం",
    kn: "AI ಕೃಷಿ ಮಾರ್ಗದರ್ಶನ",
    hi: "AI कृषि मार्गदर्शन",
    ml: "AI കാർഷിക മാർഗ്ഗദർശനം"
  },

  // Tabs
  chat_assistant: {
    en: "Chat Assistant",
    te: "చాట్ సహాయకుడు",
    kn: "ಚಾಟ್ ಸಹಾಯಕ",
    hi: "चैट सहायक",
    ml: "ചാറ്റ് സഹായി"
  },
  disease_detection: {
    en: "Disease Detection",
    te: "వ్యాధి గుర్తింపు",
    kn: "ರೋಗ ಪತ್ತೆ",
    hi: "रोग की पहचान",
    ml: "രോഗനിർണയം"
  },
  crop_advisory: {
    en: "Crop Advisory",
    te: "పంట సలహా",
    kn: "ಬೆಳೆ ಸಲಹೆ",
    hi: "फसल सलाह",
    ml: "വിള ഉപദേശം"
  },
  finance_guide: {
    en: "Finance Guide",
    te: "ఆర్థిక మార్గదర్శి",
    kn: "ಹಣಕಾಸು ಮಾರ್ಗದರ್ಶಿ",
    hi: "वित्त गाइड",
    ml: "ധനകാര്യ ഗൈഡ്"
  },

  // Chat Interface
  krishi_assistant: {
    en: "Krishi Assistant",
    te: "కృషి సహాయకుడు",
    kn: "ಕೃಷಿ ಸಹಾಯಕ",
    hi: "कृषि सहायक",
    ml: "കൃഷി സഹായി"
  },
  welcome_message: {
    en: "Hello! I'm your Digital Krishi Officer. How can I help you today?",
    te: "నమస్కారం! నేను మీ డిజిటల్ కృషి అధికారి. ఈరోజు మీకు ఎలా సహాయం చేయగలను?",
    kn: "ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಕೃಷಿ ಅಧಿಕಾರಿ. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
    hi: "नमस्ते! मैं आपका डिजिटल कृषि अधिकारी हूं। आज मैं आपकी कैसे सहायता कर सकता हूं?",
    ml: "നമസ്കാരം! ഞാൻ നിങ്ങളുടെ ഡിജിറ്റൽ കൃഷി ഓഫീസറാണ്. ഇന്ന് എങ്ങനെ സഹായിക്കാം?"
  },
  type_message_placeholder: {
    en: "Type your question or tap mic to speak...",
    te: "మీ ప్రశ్నను టైప్ చేయండి లేదా మాట్లాడటానికి మైక్ నొక్కండి...",
    kn: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಮಾತನಾಡಲು ಮೈಕ್ ಅನ್ನು ಒತ್ತಿ...",
    hi: "अपना प्रश्न टाइप करें या बोलने के लिए माइक दबाएं...",
    ml: "നിങ്ങളുടെ ചോദ്യം ടൈപ്പ് ചെയ്യുക അല്ലെങ്കിൽ സംസാരിക്കാൻ മൈക്ക് അമർത്തുക..."
  },

  // Quick Actions
  quick_actions: {
    en: "Quick Actions",
    te: "త్వరిత చర్యలు",
    kn: "ತ್ವರಿತ ಕ್ರಿಯೆಗಳು",
    hi: "त्वरित कार्य",
    ml: "വേഗത്തിലുള്ള പ്രവർത്തനങ്ങൾ"
  },
  weather_update: {
    en: "Weather Update",
    te: "వాతావరణ నవీకరణ",
    kn: "ಹವಾಮಾನ ನವೀಕರಣ",
    hi: "मौसम अपडेट",
    ml: "കാലാവസ്ഥ അപ്ഡേറ്റ്"
  },
  market_prices: {
    en: "Market Prices",
    te: "మార్కెట్ ధరలు",
    kn: "ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು",
    hi: "बाजार मूल्য",
    ml: "മാർക്കറ്റ് വിലകൾ"
  },

  // Disease Detection
  plant_disease_detection: {
    en: "Plant Disease Detection",
    te: "మొక్కల వ్యాధి గుర్తింపు",
    kn: "ಸಸ್ಯ ರೋಗ ಪತ್ತೆ",
    hi: "पौधे की बीमारी की पहचान",
    ml: "സസ്യരോഗ നിർണയം"
  },
  upload_plant_photo_description: {
    en: "Upload a clear photo of your affected plant to get instant disease identification and treatment recommendations.",
    te: "తక్షణ వ్యాధి గుర్తింపు మరియు చికిత్స సిఫార్సులను పొందడానికి మీ వ్యాధిగ్రస్త మొక్క యొక్క స్పష్టమైన ఫోటోను అప్‌లోడ్ చేయండి.",
    kn: "ತ್ವರಿತ ರೋಗ ಗುರುತಿಸುವಿಕೆ ಮತ್ತು ಚಿಕಿತ್ಸಾ ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಲು ನಿಮ್ಮ ಪೀಡಿತ ಸಸ್ಯದ ಸ್ಪಷ್ಟ ಫೋಟೋವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
    hi: "तत्काल रोग की पहचान और उपचार की सिफारिशें प्राप्त करने के लिए अपने प्रभावित पौधे की स्पष्ट तस्वीर अपलोड करें।",
    ml: "തൽക്ഷണ രോഗനിർണയവും ചികിത്സാ ശുപാർശകളും ലഭിക്കാൻ ബാധിത ചെടിയുടെ വ്യക്തമായ ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക."
  },
  take_or_upload_photo: {
    en: "Take or Upload Plant Photo",
    te: "మొక్క ఫోటో తీయండి లేదా అప్‌లోడ్ చేయండి",
    kn: "ಸಸ್ಯದ ಫೋಟೋವನ್ನು ತೆಗೆಯಿರಿ ಅಥವಾ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    hi: "पौधे की फोटो लें या अपलोड करें",
    ml: "ചെടിയുടെ ഫോട്ടോ എടുക്കുക അല്ലെങ്കിൽ അപ്‌ലോഡ് ചെയ്യുക"
  },
  supported_formats: {
    en: "Supported formats: JPG, PNG (Max 10MB)",
    te: "మద్దతు ఉన్న ఫార్మాట్‌లు: JPG, PNG (గరిష్టం 10MB)",
    kn: "ಬೆಂಬಲಿತ ಸ್ವರೂಪಗಳು: JPG, PNG (ಗರಿಷ್ಠ 10MB)",
    hi: "समर्थित प्रारूप: JPG, PNG (अधिकतम 10MB)",
    ml: "പിന്തുണയ്‌ക്കുന്ന ഫോർമാറ്റുകൾ: JPG, PNG (പരമാവധി 10MB)"
  },
  take_photo: {
    en: "Take Photo",
    te: "ఫోటో తీయండి",
    kn: "ಫೋಟೋ ತೆಗೆಯಿರಿ",
    hi: "फोटो लें",
    ml: "ഫോട്ടോ എടുക്കുക"
  },
  upload_from_gallery: {
    en: "Upload from Gallery",
    te: "గ్యాలరీ నుండి అప్‌లోడ్ చేయండి",
    kn: "ಗ್ಯಾಲರಿಯಿಂದ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    hi: "गैलरी से अपलोड करें",
    ml: "ഗാലറിയിൽ നിന്ന് അപ്‌ലോഡ് ചെയ്യുക"
  },
  analyzing: {
    en: "Analyzing...",
    te: "విశ్లేషిస్తోంది...",
    kn: "ವಿಶ್ಲೇಷಿಸುತ್ತಿದೆ...",
    hi: "विश्लेषण कर रहा है...",
    ml: "വിശകലനം ചെയ്യുന്നു..."
  },
  analyze_plant: {
    en: "Analyze Plant",
    te: "మొక్కను విశ్లేషించండి",
    kn: "ಸಸ್ಯವನ್ನು ವಿಶ್ಲೇಷಿಸಿ",
    hi: "पौधे का विश्लेषण करें",
    ml: "ചെടി വിശകലനം ചെയ്യുക"
  },
  disease_detected: {
    en: "Disease Detected",
    te: "వ్యాధి గుర్తించబడింది",
    kn: "ರೋಗ ಪತ್ತೆಯಾಗಿದೆ",
    hi: "रोग का पता चला",
    ml: "രോഗം കണ്ടെത്തി"
  },
  plant_healthy: {
    en: "Plant is Healthy",
    te: "మొక్క ఆరోగ్యంగా ఉంది",
    kn: "ಸಸ್ಯವು ಆರೋಗ್ಯಕರವಾಗಿದೆ",
    hi: "पौधा स्वस्थ है",
    ml: "ചെടി ആരോഗ്യകരമാണ്"
  },
  confidence: {
    en: "Confidence",
    te: "నమ్మకం",
    kn: "ವಿಶ್ವಾಸ",
    hi: "विश्वास",
    ml: "വിശ്വാസം"
  },
  treatment: {
    en: "Treatment",
    te: "చికిత్స",
    kn: "ಚಿಕಿತ್ಸೆ",
    hi: "उपचार",
    ml: "ചികിത്സ"
  },
  prevention: {
    en: "Prevention",
    te: "నివారణ",
    kn: "ತಡೆಗಟ್ಟುವಿಕೆ",
    hi: "रोकथाम",
    ml: "തടയൽ"
  },
  safety_note: {
    en: "Safety Note",
    te: "భద్రతా గమనిక",
    kn: "ಸುರಕ್ಷತಾ ಟಿಪ್ಪಣಿ",
    hi: "सुरक्षा नोट",
    ml: "സുരക്ഷാ കുറിപ്പ്"
  },
  safety_warning: {
    en: "Always wear protective gear when applying chemicals. Follow label instructions carefully.",
    te: "రసాయనాలను వర్తింపజేసేటప్పుడు ఎల్లప్పుడూ రక్షణ పరికరాలను ధరించండి. లేబుల్ సూచనలను జాగ్రత్తగా అనుసరించండి.",
    kn: "ರಾಸಾಯನಿಕಗಳನ್ನು ಅನ್ವಯಿಸುವಾಗ ಯಾವಾಗಲೂ ರಕ್ಷಣಾ ಉಪಕರಣಗಳನ್ನು ಧರಿಸಿ. ಲೇಬಲ್ ಸೂಚನೆಗಳನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಅನುಸರಿಸಿ.",
    hi: "रसायनों का प्रयोग करते समय हमेशा सुरक्षा उपकरण पहनें। लेबल निर्देशों का सावधानीपूर्वक पालन करें।",
    ml: "രാസവസ്തുക്കൾ പ്രയോഗിക്കുമ്പോൾ എപ്പോഴും സുരക്ഷാ ഉപകരണങ്ങൾ ധരിക്കുക. ലേബൽ നിർദ്ദേശങ്ങൾ ശ്രദ്ധാപൂർവ്വം പാലിക്കുക."
  },

  // Crop Advisory
  todays_agricultural_conditions: {
    en: "Today's Agricultural Conditions",
    te: "నేటి వ్యవసాయ పరిస్థితులు",
    kn: "ಇಂದಿನ ಕೃಷಿ ಪರಿಸ್ಥಿತಿಗಳು",
    hi: "आज की कृषि स्थितियां",
    ml: "ഇന്നത്തെ കാർഷിക സാഹചര്യങ്ങൾ"
  },
  weather: {
    en: "Weather",
    te: "వాతావరణం",
    kn: "ಹವಾಮಾನ",
    hi: "मौसम",
    ml: "കാലാവസ്ഥ"
  },
  perfect_for_irrigation: {
    en: "Perfect for irrigation",
    te: "నీటిపారుదలకు అనువైనది",
    kn: "ನೀರಾವರಿಗೆ ಪರಿಪೂರ್ಣ",
    hi: "सिंचाई के लिए उपयुक्त",
    ml: "ജലസേചനത്തിന് അനുയോജ്യം"
  },
  soil_moisture: {
    en: "Soil Moisture",
    te: "మట్టి తేమ",
    kn: "ಮಣ್ಣಿನ ತೇವಾಂಶ",
    hi: "मिट्टी की नमी",
    ml: "മണ്ണിലെ ഈർപ്പം"
  },
  good: {
    en: "Good",
    te: "మంచిది",
    kn: "ಒಳ್ಳೆಯದು",
    hi: "अच्छा",
    ml: "നല്ലത്"
  },
  next_watering_tomorrow: {
    en: "Next watering: Tomorrow",
    te: "తదుపరి నీరు: రేపు",
    kn: "ಮುಂದಿನ ನೀರು: ನಾಳೆ",
    hi: "अगली सिंचाई: कल",
    ml: "അടുത്ത നനയ്ക്കൽ: നാളെ"
  },
  pest_alert: {
    en: "Pest Alert",
    te: "కీటకాల హెచ్చరిక",
    kn: "ಕೀಟ ಎಚ್ಚರಿಕೆ",
    hi: "कीट चेतावनी",
    ml: "കീടനാശിനി മുന്നറിയിപ്പ്"
  },
  low_risk: {
    en: "Low Risk",
    te: "తక్కువ ప్రమాదం",
    kn: "ಕಡಿಮೆ ಅಪಾಯ",
    hi: "कम जोखिम",
    ml: "കുറഞ്ഞ അപകടം"
  },
  monitor_regularly: {
    en: "Monitor regularly",
    te: "క్రమం తప్పకుండా పర్యవేക్షించండి",
    kn: "ನಿಯಮಿತವಾಗಿ ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡಿ",
    hi: "नियमित रूप से निगरानी करें",
    ml: "പതിവായി നിരീക്ഷിക്കുക"
  },
  your_crop_recommendations: {
    en: "Your Crop Recommendations",
    te: "మీ పంట సిఫార్సులు",
    kn: "ನಿಮ್ಮ ಬೆಳೆ ಶಿಫಾರಸುಗಳು",
    hi: "आपकी फसल सिफारिशें",
    ml: "നിങ്ങളുടെ വിള ശുപാർശകൾ"
  },
  todays_actions: {
    en: "Today's Actions",
    te: "నేటి చర్యలు",
    kn: "ಇಂದಿನ ಕ್ರಿಯೆಗಳು",
    hi: "आज की कार्रवाई",
    ml: "ഇന്നത്തെ പ്രവർത്തനങ്ങൾ"
  },
  recommendations: {
    en: "Recommendations",
    te: "సిఫార్సులు",
    kn: "ಶಿಫಾರಸುಗಳು",
    hi: "सिफारिशें",
    ml: "ശുപാർശകൾ"
  },
  warnings: {
    en: "Warnings",
    te: "హెచ్చరికలు",
    kn: "ಎಚ್ಚರಿಕೆಗಳು",
    hi: "चेतावनी",
    ml: "മുന്നറിയിപ്പുകൾ"
  },
  market_intelligence: {
    en: "Market Intelligence",
    te: "మార్కెట్ ఇంటెలిజెన్స్",
    kn: "ಮಾರುಕಟ್ಟೆ ಗುಪ್ತಚರ",
    hi: "बाजार खुफिया",
    ml: "മാർക്കറ്റ് ഇന്റലിജൻസ്"
  },
  todays_prices: {
    en: "Today's Prices",
    te: "నేటి ధరలు",
    kn: "ಇಂದಿನ ಬೆಲೆಗಳು",
    hi: "आज की कीमतें",
    ml: "ഇന്നത്തെ വിലകൾ"
  },
  last_updated: {
    en: "Last updated",
    te: "చివరిసారి నవీకరించబడింది",
    kn: "ಕೊನೆಯ ಬಾರಿ ನವೀಕರಿಸಲಾಗಿದೆ",
    hi: "अंतिम बार अपडेट किया गया",
    ml: "അവസാനം അപ്ഡേറ്റ് ചെയ്തത്"
  },
  best_selling_markets: {
    en: "Best Selling Markets",
    te: "అత్యుత్తమ అమ్మకాల మార్కెట్లు",
    kn: "ಅತ್ಯುತ್ತಮ ಮಾರಾಟದ ಮಾರುಕಟ್ಟೆಗಳು",
    hi: "सबसे अच्छे बिकने वाले बाजार",
    ml: "ഏറ്റവും കൂടുതൽ വിൽപ്പനയുള്ള മാർക്കറ്റുകൾ"
  },
  loading_weather_data: {
    en: "Loading weather data...",
    te: "వాతావరణ డేటా లోడ్ అవుతోంది...",
    kn: "ಹವಾಮಾನ ಡೇಟಾ ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
    hi: "मौसम डेटा लोड हो रहा है...",
    ml: "കാലാവസ്ഥ ഡാറ്റ ലോഡ് ചെയ്യുന്നു..."
  },
  loading_market_data: {
    en: "Loading market data...",
    te: "మార్కెట్ డేటా లోడ్ అవుతోంది...",
    kn: "ಮಾರುಕಟ್ಟೆ ಡೇಟಾ ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
    hi: "बाजार डेटा लोड हो रहा है...",
    ml: "മാർക്കറ്റ് ഡാറ്റ ലോഡ് ചെയ്യുന്നു..."
  },

  // Financial Guidance
  financial_dashboard: {
    en: "Financial Dashboard",
    te: "ఫైనాన్షియల్ డాష్‌బోర్డ్",
    kn: "ಹಣಕಾಸು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    hi: "वित्तीय डैशबोर्ड",
    ml: "ധനകാര്യ ഡാഷ്ബോർഡ്"
  },
  expected_income: {
    en: "Expected Income",
    te: "ఆశించిన ఆదాయం",
    kn: "ನಿರೀಕ್ಷಿತ ಆದಾಯ",
    hi: "अपेক्षित आय",
    ml: "പ്രതീക്ഷിക്കുന്ന വരുമാനം"
  },
  this_season_estimate: {
    en: "This season (estimate)",
    te: "ఈ సీజన్ (అంచనా)",
    kn: "ಈ ಋತುವಿನಲ್ಲಿ (ಅಂದಾಜು)",
    hi: "इस सीजन (अनुमान)",
    ml: "ഈ സീസൺ (കണക്കാക്കിയത്)"
  },
  investment: {
    en: "Investment",
    te: "పెట్టుబడి",
    kn: "ಹೂಡಿಕೆ",
    hi: "निवेश",
    ml: "നിക്ഷേപം"
  },
  total_costs_so_far: {
    en: "Total costs so far",
    te: "ఇప్పటివరకు మొత്తం ఖర్చులు",
    kn: "ಇಲ್ಲಿಯವರೆಗೆ ಒಟ್ಟು ವೆಚ್ಚಗಳು",
    hi: "अब तक कुल लागत",
    ml: "ഇതുവരെയുള്ള മൊത്തം ചെലവുകൾ"
  },
  profit_margin: {
    en: "Profit Margin",
    te: "లాభ మార్జిన్",
    kn: "ಲಾಭದ ಅಂತರ",
    hi: "लाभ मार्जिन",
    ml: "ലാഭ മാർജിൻ"
  },
  projected_roi: {
    en: "Projected ROI",
    te: "అంచనా వేసిన ROI",
    kn: "ನಿರೀಕ್ಷಿತ ROI",
    hi: "अनुमानित ROI",
    ml: "പ്രതീക്ഷിക്കുന്ന ROI"
  },
  expense_breakdown: {
    en: "Expense Breakdown",
    te: "ఖర్చుల వివరణ",
    kn: "ವೆಚ್ಚದ ವಿವರಣೆ",
    hi: "व्यय विवरण",
    ml: "ചെലവ് വിവരണം"
  },
  loans_credit: {
    en: "Loans & Credit",
    te: "రుణాలు & క్రెడిట్",
    kn: "ಸಾಲಗಳು ಮತ್ತು ಸಾಲ",
    hi: "ऋण और क्रेडिट",
    ml: "വായ്പകളും ക്രെഡിറ്റും"
  },
  insurance: {
    en: "Insurance",
    te: "బీమా",
    kn: "ವಿಮೆ",
    hi: "बीमा",
    ml: "ഇൻഷുറൻസ്"
  },
  credit_loan_options: {
    en: "Credit & Loan Options",
    te: "క్రెడిట్ & లోన్ ఎంపికలు",
    kn: "ಸಾಲ ಮತ್ತು ಸಾಲದ ಆಯ್ಕೆಗಳು",
    hi: "क्रेडिट और ऋण विकल्प",
    ml: "ക്രെഡിറ്റും വായ്പാ ഓപ്ഷനുകളും"
  },
  recommended: {
    en: "Recommended",
    te: "సిఫార్సు చేయబడింది",
    kn: "ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ",
    hi: "अनुशंसित",
    ml: "ശുപാർശ ചെയ്യുന്നു"
  },
  interest_rate: {
    en: "Interest Rate",
    te: "వడ్డీ రేటు",
    kn: "ಬಡ್ಡಿ ದರ",
    hi: "ब्याज दर",
    ml: "പലിശ നിരക്ക്"
  },
  loan_limit: {
    en: "Loan Limit",
    te: "లోన్ పరిమితి",
    kn: "ಸಾಲದ ಮಿತಿ",
    hi: "ऋण सीमा",
    ml: "വായ്പാ പരിധി"
  },
  tenure: {
    en: "Tenure",
    te: "గడువు",
    kn: "ಅವಧಿ",
    hi: "अवधि",
    ml: "കാലാവധി"
  },
  processing_fee: {
    en: "Processing Fee",
    te: "ప్రాసెసింగ్ ఫీజు",
    kn: "ಪ್ರಕ್ರಿಯೆ ಶುಲ್ಕ",
    hi: "प्रसंस्करण शुल्क",
    ml: "പ്രോസസ്സിംഗ് ഫീസ്"
  },
  collateral: {
    en: "Collateral",
    te: "జామీను",
    kn: "ಮುರವು",
    hi: "जमानत",
    ml: "ജാമ്യം"
  },
  purpose: {
    en: "Purpose",
    te: "ప్రయోజనం",
    kn: "ಉದ್ದೇಶ",
    hi: "उद्देश्य",
    ml: "ലക്ഷ്യം"
  },
  apply_now: {
    en: "Apply Now",
    te: "ఇప్పుడే దరఖాస్తు చేయండి",
    kn: "ಈಗ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
    hi: "अभी आवेदन करें",
    ml: "ഇപ്പോൾ അപേക്ഷിക്കുക"
  },
  learn_more: {
    en: "Learn More",
    te: "మరింత తెలుసుకోండి",
    kn: "ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ",
    hi: "और जानें",
    ml: "കൂടുതൽ അറിയുക"
  },
  crop_insurance: {
    en: "Crop Insurance",
    te: "పంట బీమా",
    kn: "ಬೆಳೆ ವಿಮೆ",
    hi: "फसल बीमा",
    ml: "വിള ഇൻഷുറൻസ്"
  },
  premium: {
    en: "Premium",
    te: "ప్రీమియం",
    kn: "ಪ್ರೀಮಿಯಂ",
    hi: "प्रीमियम",
    ml: "പ്രീമിയം"
  },
  coverage: {
    en: "Coverage",
    te: "కవరేజ్",
    kn: "ಕವರೇಜ್",
    hi: "कवरेज",
    ml: "കവറേജ്"
  },
  sum_insured: {
    en: "Sum Insured",
    te: "బీమా మొత్తం",
    kn: "ವಿಮೆ ಮೊತ್ತ",
    hi: "बीमा राशि",
    ml: "ഇൻഷുറൻസ് തുക"
  },
  claim_settlement: {
    en: "Claim Settlement",
    te: "క్లెయిమ్ సెటిల్‌మెంట్",
    kn: "ಹಕ್ಕು ಇತ್ಯರ್ಥ",
    hi: "दावा निपटान",
    ml: "ക്ലെയിം സെറ്റിൽമെന്റ്"
  },
  key_features: {
    en: "Key Features",
    te: "ముఖ్య లక్షణాలు",
    kn: "ಮುಖ್ಯ ವೈಶಿಷ್ಟ್ಯಗಳು",
    hi: "मुख्य विशेषताएं",
    ml: "പ്രധാന സവിശേഷതകൾ"
  },
  enroll_now: {
    en: "Enroll Now",
    te: "ఇప్పుడే నమోదు చేయండి",
    kn: "ಈಗ ನೋಂದಾಯಿಸಿಕೊಳ್ಳಿ",
    hi: "अभी नामांकन करें",
    ml: "ഇപ്പോൾ എൻറോൾ ചെയ്യുക"
  },
  get_quote: {
    en: "Get Quote",
    te: "కోట్ పొందండి",
    kn: "ಉದ್ಧರಣ ಪಡೆಯಿರಿ",
    hi: "उद्धरण प्राप्त करें",
    ml: "ക്വോട്ട് നേടുക"
  },
  financial_tips: {
    en: "Financial Tips",
    te: "ఆర్థిక చిట్కాలు",
    kn: "ಹಣಕಾಸು ಸಲಹೆಗಳು",
    hi: "वित्तीय सुझाव",
    ml: "സാമ്പത്തിക നുറുങ്ങുകൾ"
  },

  // Voice Assistant
  voice_assistant: {
    en: "Voice Assistant",
    te: "వాయిస్ అసిస్టెంట్",
    kn: "ಧ್ವನಿ ಸಹಾಯಕ",
    hi: "आवाज सहायक",
    ml: "വോയിസ് അസിസ്റ്റന്റ്"
  },
  listening_speak_now: {
    en: "Listening... Speak now",
    te: "వింటోంది... ఇప్పుడు మాట్లాడండి",
    kn: "ಕೇಳುತ್ತಿದೆ... ಈಗ ಮಾತನಾಡಿ",
    hi: "सुन रहा है... अब बोलें",
    ml: "കേൾക്കുന്നു... ഇപ്പോൾ സംസാരിക്കുക"
  },
  language: {
    en: "Language",
    te: "భాష",
    kn: "ಭಾಷೆ",
    hi: "भाषा",
    ml: "ഭാഷ"
  },
  tap_to_speak: {
    en: "Tap to speak",
    te: "మాట్లాడటానికి నొక్కండి",
    kn: "ಮಾತನಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
    hi: "बोलने के लिए टैप करें",
    ml: "സംസാരിക്കാൻ ടാപ്പ് ചെയ്യുക"
  },
  you_said: {
    en: "You said",
    te: "మీరు చెప్పారు",
    kn: "ನೀವು ಹೇಳಿದ್ದೀರಿ",
    hi: "आपने कहा",
    ml: "നിങ്ങൾ പറഞ്ഞു"
  },
  clear: {
    en: "Clear",
    te: "క్లియర్",
    kn: "ಸ್ಪಷ್ಟ",
    hi: "साफ़",
    ml: "ക്ലിയർ"
  },
  stop_listening: {
    en: "Stop Listening",
    te: "వినడం ఆపండి",
    kn: "ಕೇಳುವುದನ್ನು ನಿಲ್ಲಿಸಿ",
    hi: "सुनना बंद करें",
    ml: "കേൾക്കുന്നത് നിർത്തുക"
  },
  start_listening: {
    en: "Start Listening",
    te: "వినడం ప్రారంభించండి",
    kn: "ಕೇಳಲು ಪ್ರಾರಂಭಿಸಿ",
    hi: "सुनना शुरू करें",
    ml: "കേൾക്കാൻ തുടങ്ങുക"
  }
};
