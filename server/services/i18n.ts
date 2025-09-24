export interface TranslationData {
  [key: string]: {
    [language: string]: string;
  };
}

export const translations: TranslationData = {
  welcome_message: {
    en: "Hello! I'm your Digital Krishi Officer. How can I help you today?",
    te: "నమస్కారం! నేను మీ డిజిటల్ కృషి అధికారి. ఈరోజు మీకు ఎలా సహాయం చేయగలను?",
    kn: "ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಕೃಷಿ ಅಧಿಕಾರಿ. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
    hi: "नमस्ते! मैं आपका डिजिटल कृषि अधिकारी हूं। आज मैं आपकी कैसे सहायता कर सकता हूं?",
    ml: "നമസ്കാരം! ഞാൻ നിങ്ങളുടെ ഡിജിറ്റൽ കൃഷി ഓഫീസറാണ്. ഇന്ന് എങ്ങനെ സഹായിക്കാം?"
  },
  disease_detected: {
    en: "Disease detected",
    te: "వ్యాధి గుర్తించబడింది",
    kn: "ರೋಗ ಪತ್ತೆಯಾಗಿದೆ",
    hi: "रोग का पता चला",
    ml: "രോഗം കണ്ടെത്തി"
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
  crop_advisory: {
    en: "Crop Advisory",
    te: "పంట సలహా",
    kn: "ಬೆಳೆ ಸಲಹೆ",
    hi: "फसल सलाह",
    ml: "വിള ഉപദേശം"
  },
  financial_guidance: {
    en: "Financial Guidance",
    te: "ఆర్థిక మార్గదర్శకత్వం",
    kn: "ಆರ್ಥಿಕ ಮಾರ್ಗದರ್ಶನ",
    hi: "वित्तीय मार्गदर्शन",
    ml: "സാമ്പത്തിക മാർഗ്ഗദർശനം"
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
    hi: "बाजार मूल्य",
    ml: "മാർക്കറ്റ് വിലകൾ"
  }
};

export function translate(key: string, language: string = "en"): string {
  return translations[key]?.[language] || translations[key]?.["en"] || key;
}

export function getAvailableLanguages(): Array<{code: string, name: string, nativeName: string}> {
  return [
    { code: "en", name: "English", nativeName: "English" },
    { code: "te", name: "Telugu", nativeName: "తెలుగు" },
    { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ" },
    { code: "hi", name: "Hindi", nativeName: "हिंदी" },
    { code: "ml", name: "Malayalam", nativeName: "മലയാളം" }
  ];
}

export function detectLanguage(text: string): string {
  // Simple language detection based on script
  const teluguPattern = /[\u0C00-\u0C7F]/;
  const kannadaPattern = /[\u0C80-\u0CFF]/;
  const hindiPattern = /[\u0900-\u097F]/;
  const malayalamPattern = /[\u0D00-\u0D7F]/;

  if (teluguPattern.test(text)) return "te";
  if (kannadaPattern.test(text)) return "kn";
  if (hindiPattern.test(text)) return "hi";
  if (malayalamPattern.test(text)) return "ml";
  
  return "en"; // Default to English
}
