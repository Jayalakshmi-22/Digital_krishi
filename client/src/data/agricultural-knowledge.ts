export interface CropInfo {
  name: string;
  scientificName: string;
  category: 'cereal' | 'vegetable' | 'fruit' | 'legume' | 'spice' | 'cash-crop';
  seasons: string[];
  growthDuration: number; // days
  waterRequirement: 'low' | 'medium' | 'high';
  soilType: string[];
  climate: string[];
  commonDiseases: string[];
  commonPests: string[];
  fertilizers: {
    organic: string[];
    chemical: string[];
  };
  harvestingTips: string[];
  marketSeasons: string[];
}

export interface WeatherPattern {
  season: string;
  temperature: { min: number; max: number };
  rainfall: { min: number; max: number }; // mm
  humidity: { min: number; max: number }; // percentage
  suitableCrops: string[];
  activities: string[];
  warnings: string[];
}

export interface GovernmentScheme {
  name: string;
  nameLocal: {
    te: string;
    kn: string;
    hi: string;
    ml: string;
  };
  category: 'subsidy' | 'loan' | 'insurance' | 'training' | 'equipment' | 'marketing';
  description: string;
  eligibility: string[];
  benefits: string[];
  applicationProcess: string[];
  documents: string[];
  contactInfo: string;
  lastUpdated: string;
}

export interface PestDiseaseInfo {
  name: string;
  nameLocal: {
    te: string;
    kn: string;
    hi: string;
    ml: string;
  };
  type: 'pest' | 'disease' | 'deficiency';
  affectedCrops: string[];
  symptoms: string[];
  causes: string[];
  organicTreatment: string[];
  chemicalTreatment: string[];
  prevention: string[];
  severity: 'low' | 'medium' | 'high';
  seasonalRisk: {
    kharif: 'low' | 'medium' | 'high';
    rabi: 'low' | 'medium' | 'high';
    summer: 'low' | 'medium' | 'high';
  };
}

export interface FinancialAdvice {
  category: 'budgeting' | 'investment' | 'insurance' | 'loans' | 'savings' | 'marketing';
  title: string;
  description: string;
  tips: string[];
  resources: string[];
  calculations?: {
    formula: string;
    example: string;
  };
}

// Agricultural Knowledge Base
export const crops: CropInfo[] = [
  {
    name: "Rice",
    scientificName: "Oryza sativa",
    category: "cereal",
    seasons: ["Kharif", "Rabi"],
    growthDuration: 120,
    waterRequirement: "high",
    soilType: ["Clay", "Clay loam", "Alluvial"],
    climate: ["Tropical", "Subtropical"],
    commonDiseases: ["Blast", "Brown spot", "Sheath blight", "Bacterial leaf blight"],
    commonPests: ["Brown plant hopper", "Stem borer", "Rice leaf folder", "Gall midge"],
    fertilizers: {
      organic: ["Farm yard manure", "Compost", "Green manure", "Bio-fertilizers"],
      chemical: ["Urea", "DAP", "Potash", "Zinc sulfate"]
    },
    harvestingTips: [
      "Harvest when 80-85% grains turn golden",
      "Cut early morning when moisture is high",
      "Dry immediately after harvesting",
      "Thresh within 24-48 hours"
    ],
    marketSeasons: ["October-December", "April-June"]
  },
  {
    name: "Tomato",
    scientificName: "Solanum lycopersicum",
    category: "vegetable",
    seasons: ["Kharif", "Rabi", "Summer"],
    growthDuration: 90,
    waterRequirement: "medium",
    soilType: ["Well-drained loamy", "Sandy loam", "Red soil"],
    climate: ["Tropical", "Subtropical", "Temperate"],
    commonDiseases: ["Early blight", "Late blight", "Fusarium wilt", "Mosaic virus"],
    commonPests: ["Fruit borer", "Aphids", "Whitefly", "Thrips"],
    fertilizers: {
      organic: ["Vermicompost", "Neem cake", "Bone meal", "Seaweed extract"],
      chemical: ["NPK 19:19:19", "Calcium nitrate", "Potassium sulfate", "Micronutrients"]
    },
    harvestingTips: [
      "Harvest when fruits are firm and fully colored",
      "Pick in early morning or late evening",
      "Handle gently to avoid bruising",
      "Sort by size and ripeness"
    ],
    marketSeasons: ["November-February", "June-August"]
  },
  {
    name: "Wheat",
    scientificName: "Triticum aestivum",
    category: "cereal",
    seasons: ["Rabi"],
    growthDuration: 150,
    waterRequirement: "medium",
    soilType: ["Loamy", "Clay loam", "Black cotton"],
    climate: ["Temperate", "Subtropical"],
    commonDiseases: ["Rust", "Smut", "Bunt", "Powdery mildew"],
    commonPests: ["Aphids", "Termites", "Shoot fly", "Army worm"],
    fertilizers: {
      organic: ["Farmyard manure", "Compost", "Mustard cake", "Bone meal"],
      chemical: ["Urea", "DAP", "Muriate of potash", "Zinc sulfate"]
    },
    harvestingTips: [
      "Harvest when grains are hard and golden",
      "Cut during dry weather",
      "Bundle and dry in field for 2-3 days",
      "Thresh when moisture is 12-14%"
    ],
    marketSeasons: ["April-June"]
  }
];

export const weatherPatterns: WeatherPattern[] = [
  {
    season: "Kharif (Monsoon)",
    temperature: { min: 25, max: 35 },
    rainfall: { min: 750, max: 1500 },
    humidity: { min: 70, max: 90 },
    suitableCrops: ["Rice", "Cotton", "Sugarcane", "Maize", "Jowar", "Bajra"],
    activities: [
      "Land preparation and plowing",
      "Sowing of kharif crops",
      "Weed management",
      "Pest and disease monitoring",
      "Drainage management"
    ],
    warnings: [
      "Watch for waterlogging in low-lying areas",
      "Monitor for fungal diseases due to high humidity",
      "Ensure proper drainage systems",
      "Be prepared for cyclonic weather"
    ]
  },
  {
    season: "Rabi (Winter)",
    temperature: { min: 10, max: 25 },
    rainfall: { min: 100, max: 300 },
    humidity: { min: 50, max: 70 },
    suitableCrops: ["Wheat", "Barley", "Gram", "Pea", "Mustard", "Potato"],
    activities: [
      "Sowing of rabi crops",
      "Irrigation management",
      "Fertilizer application",
      "Pest control",
      "Harvesting of kharif crops"
    ],
    warnings: [
      "Protect crops from frost damage",
      "Ensure adequate irrigation",
      "Watch for aphid infestations",
      "Monitor for rust diseases in wheat"
    ]
  },
  {
    season: "Summer (Zaid)",
    temperature: { min: 30, max: 45 },
    rainfall: { min: 0, max: 100 },
    humidity: { min: 30, max: 60 },
    suitableCrops: ["Watermelon", "Muskmelon", "Cucumber", "Fodder crops"],
    activities: [
      "Frequent irrigation",
      "Mulching to conserve moisture",
      "Shade management",
      "Heat stress prevention",
      "Harvesting of rabi crops"
    ],
    warnings: [
      "Prevent heat stress in crops",
      "Conserve water through efficient irrigation",
      "Watch for spider mites and thrips",
      "Protect workers from heat stroke"
    ]
  }
];

export const governmentSchemes: GovernmentScheme[] = [
  {
    name: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    nameLocal: {
      te: "ప్రధాన మంత్రి ఫసల్ బీమా యోజన",
      kn: "ಪ್ರಧಾನ ಮಂತ್ರಿ ಫಸಲ್ ಬೀಮಾ ಯೋಜನೆ",
      hi: "प्रधान मंत्री फसल बीमा योजना",
      ml: "പ്രധാനമന്ത്രി ഫസൽ ബീമാ യോജന"
    },
    category: "insurance",
    description: "Crop insurance scheme providing financial support to farmers in case of crop loss due to natural calamities",
    eligibility: [
      "All farmers including sharecroppers and tenant farmers",
      "Farmers growing notified crops in notified areas",
      "Loanee and non-loanee farmers"
    ],
    benefits: [
      "Premium rates: 2% for Kharif, 1.5% for Rabi crops",
      "Coverage for yield losses due to natural calamities",
      "Post-harvest losses coverage",
      "Prevented sowing/planting risk coverage"
    ],
    applicationProcess: [
      "Visit nearest bank branch or CSC center",
      "Fill application form with required documents",
      "Pay premium amount",
      "Get policy certificate",
      "Report crop loss within 72 hours if any"
    ],
    documents: [
      "Aadhaar card",
      "Land ownership documents",
      "Bank account details",
      "Sowing certificate",
      "Identity proof"
    ],
    contactInfo: "Toll-free: 14447, Website: pmfby.gov.in",
    lastUpdated: "2024-01-15"
  },
  {
    name: "Kisan Credit Card (KCC)",
    nameLocal: {
      te: "కిసాన్ క్రెడిట్ కార్డ్",
      kn: "ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್",
      hi: "किसान क्रेडिट कार्ड",
      ml: "കിസാൻ ക്രെഡിറ്റ് കാർഡ്"
    },
    category: "loan",
    description: "Credit facility for farmers to meet their short-term credit requirements for cultivation and other needs",
    eligibility: [
      "All farmers - individual/joint borrowers",
      "Tenant farmers, oral lessees, sharecroppers",
      "Self Help Group members",
      "Joint Liability Group members"
    ],
    benefits: [
      "Interest rate: 7% per annum",
      "No processing fee and no collateral up to Rs. 1.60 lakh",
      "Revolving credit facility",
      "Built-in crop insurance"
    ],
    applicationProcess: [
      "Visit nearest bank branch",
      "Submit application with required documents",
      "Bank verification and assessment",
      "Sanction and card issuance",
      "Activate card and start using"
    ],
    documents: [
      "Application form",
      "Identity proof (Aadhaar/Voter ID)",
      "Address proof",
      "Land documents",
      "Bank account statement"
    ],
    contactInfo: "Contact nearest bank branch or call bank helpline",
    lastUpdated: "2024-02-01"
  }
];

export const pestDiseaseDatabase: PestDiseaseInfo[] = [
  {
    name: "Blast",
    nameLocal: {
      te: "బ్లాస్ట్ వ్యాధి",
      kn: "ಬ್ಲಾಸ್ಟ್ ರೋಗ",
      hi: "ब्लास्ट रोग",
      ml: "ബ്ലാസ്റ്റ് രോഗം"
    },
    type: "disease",
    affectedCrops: ["Rice"],
    symptoms: [
      "Small brown spots on leaves",
      "Diamond-shaped lesions with gray centers",
      "Neck blast causing panicle breakage",
      "Stunted growth and reduced yield"
    ],
    causes: [
      "Fungal infection by Magnaporthe oryzae",
      "High humidity and temperature",
      "Excess nitrogen fertilization",
      "Poor air circulation"
    ],
    organicTreatment: [
      "Neem oil spray (3-5 ml/liter)",
      "Trichoderma application",
      "Copper sulfate solution",
      "Proper field sanitation"
    ],
    chemicalTreatment: [
      "Tricyclazole 75% WP (0.6g/liter)",
      "Carbendazim 50% WP (1g/liter)",
      "Propiconazole 25% EC (1ml/liter)",
      "Azoxystrobin 23% SC (1ml/liter)"
    ],
    prevention: [
      "Use resistant varieties",
      "Balanced fertilization",
      "Proper water management",
      "Crop rotation",
      "Remove infected plant debris"
    ],
    severity: "high",
    seasonalRisk: {
      kharif: "high",
      rabi: "medium",
      summer: "low"
    }
  },
  {
    name: "Early Blight",
    nameLocal: {
      te: "ఎర్లీ బ్లైట్",
      kn: "ಅರ್ಲಿ ಬ್ಲೈಟ್",
      hi: "अर्ली ब्लाइट",
      ml: "എർളി ബ്ലൈറ്റ്"
    },
    type: "disease",
    affectedCrops: ["Tomato", "Potato", "Brinjal"],
    symptoms: [
      "Dark brown circular spots with concentric rings",
      "Yellow halo around spots",
      "Premature leaf drop",
      "Fruit rot with dark lesions"
    ],
    causes: [
      "Fungal infection by Alternaria solani",
      "Warm humid weather",
      "Plant stress and poor nutrition",
      "Overhead irrigation"
    ],
    organicTreatment: [
      "Baking soda spray (1 tsp/liter)",
      "Copper fungicide",
      "Neem oil application",
      "Compost tea spray"
    ],
    chemicalTreatment: [
      "Mancozeb 75% WP (2g/liter)",
      "Chlorothalonil 75% WP (2g/liter)",
      "Difenoconazole 25% EC (1ml/liter)",
      "Copper oxychloride 50% WP (3g/liter)"
    ],
    prevention: [
      "Drip irrigation instead of overhead",
      "Proper spacing for air circulation",
      "Crop rotation",
      "Remove infected plant parts",
      "Use disease-free seeds"
    ],
    severity: "medium",
    seasonalRisk: {
      kharif: "high",
      rabi: "medium",
      summer: "low"
    }
  }
];

export const financialAdvice: FinancialAdvice[] = [
  {
    category: "budgeting",
    title: "Farm Budget Planning",
    description: "Create a comprehensive budget for your farming operations to track income and expenses effectively.",
    tips: [
      "List all expected income sources (crops, livestock, subsidies)",
      "Calculate fixed costs (land, equipment, insurance)",
      "Estimate variable costs (seeds, fertilizers, labor)",
      "Keep 10-15% buffer for unexpected expenses",
      "Review and adjust budget quarterly"
    ],
    resources: [
      "Government agricultural websites",
      "Local extension officers",
      "Farm management software",
      "Agricultural universities"
    ],
    calculations: {
      formula: "Net Farm Income = Gross Income - Total Expenses",
      example: "If gross income is ₹5,00,000 and total expenses are ₹3,00,000, net income = ₹2,00,000"
    }
  },
  {
    category: "investment",
    title: "Smart Farm Investments",
    description: "Guidelines for making profitable investments in farm equipment, technology, and infrastructure.",
    tips: [
      "Calculate Return on Investment (ROI) before major purchases",
      "Consider leasing vs buying for expensive equipment",
      "Invest in water conservation technologies",
      "Upgrade to high-yield crop varieties",
      "Diversify income sources"
    ],
    resources: [
      "Agricultural equipment dealers",
      "Technology demonstration centers",
      "Financial advisors specializing in agriculture",
      "Government subsidy schemes"
    ],
    calculations: {
      formula: "ROI = (Gain from Investment - Cost of Investment) / Cost of Investment × 100",
      example: "If a ₹1,00,000 equipment increases profit by ₹30,000/year, ROI = 30%"
    }
  },
  {
    category: "marketing",
    title: "Market Strategy",
    description: "Develop effective strategies to get better prices for your agricultural produce.",
    tips: [
      "Study market price trends before planting",
      "Consider contract farming for assured prices",
      "Use direct selling to eliminate middlemen",
      "Add value to your produce through processing",
      "Build relationships with local retailers"
    ],
    resources: [
      "Market intelligence websites",
      "Farmer Producer Organizations (FPOs)",
      "Online selling platforms",
      "Local market committees"
    ]
  }
];

// Utility functions for knowledge retrieval
export function getCropInfo(cropName: string): CropInfo | undefined {
  return crops.find(crop => 
    crop.name.toLowerCase() === cropName.toLowerCase()
  );
}

export function getCropsByseason(season: string): CropInfo[] {
  return crops.filter(crop => 
    crop.seasons.some(s => s.toLowerCase() === season.toLowerCase())
  );
}

export function getPestDiseaseInfo(name: string): PestDiseaseInfo | undefined {
  return pestDiseaseDatabase.find(item => 
    item.name.toLowerCase().includes(name.toLowerCase())
  );
}

export function getSchemesByCategory(category: string): GovernmentScheme[] {
  return governmentSchemes.filter(scheme => 
    scheme.category === category
  );
}

export function getSeasonalRecommendations(season: string): WeatherPattern | undefined {
  return weatherPatterns.find(pattern => 
    pattern.season.toLowerCase().includes(season.toLowerCase())
  );
}

export function searchKnowledgeBase(query: string): any[] {
  const results: any[] = [];
  const searchTerm = query.toLowerCase();

  // Search crops
  const matchingCrops = crops.filter(crop => 
    crop.name.toLowerCase().includes(searchTerm) ||
    crop.commonDiseases.some(disease => disease.toLowerCase().includes(searchTerm)) ||
    crop.commonPests.some(pest => pest.toLowerCase().includes(searchTerm))
  );

  // Search pest/disease info
  const matchingPestDisease = pestDiseaseDatabase.filter(item =>
    item.name.toLowerCase().includes(searchTerm) ||
    item.affectedCrops.some(crop => crop.toLowerCase().includes(searchTerm))
  );

  // Search government schemes
  const matchingSchemes = governmentSchemes.filter(scheme =>
    scheme.name.toLowerCase().includes(searchTerm) ||
    scheme.description.toLowerCase().includes(searchTerm)
  );

  results.push(...matchingCrops.map(item => ({ type: 'crop', data: item })));
  results.push(...matchingPestDisease.map(item => ({ type: 'pest_disease', data: item })));
  results.push(...matchingSchemes.map(item => ({ type: 'scheme', data: item })));

  return results;
}
