import LOCALES from '../locales';

/**
 * Resolves a dot-notation key (e.g. 'diagnosis.diseases.Apple Scab') from a given locale dictionary
 */
export function getNestedValue(dict, path) {
  if (!dict || !path) return undefined;
  const parts = path.split('.');
  let current = dict;
  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = current[part];
    } else {
      return undefined;
    }
  }
  return current;
}

/**
 * Returns localized scan details while strictly preserving numerical confidence,
 * original image, timestamps, farmer notes, and underlying disease class identifier.
 */
export function getLocalizedScan(scan, lang = 'en', t) {
  if (!scan) return null;

  const diseaseClass = scan.predictedClass || 'Healthy Leaf';
  const diseaseLocales = LOCALES[lang]?.translations?.diagnosis?.diseases || LOCALES.en.translations.diagnosis.diseases;
  const diseaseInfo = diseaseLocales[diseaseClass] || LOCALES.en.translations.diagnosis.diseases[diseaseClass] || {};

  return {
    ...scan,
    // Stable class identifier preserved
    rawClass: scan.predictedClass,
    // Localized display name
    localizedName: diseaseInfo.localName || diseaseInfo.name || scan.predictedClass,
    localizedScientific: diseaseInfo.scientific || scan.scientificName,
    // Localized advisory arrays / paragraphs
    localizedSymptoms: diseaseInfo.symptoms && diseaseInfo.symptoms.length > 0 ? diseaseInfo.symptoms : (scan.symptoms || []),
    localizedOrganicRemedy: diseaseInfo.organicRemedy || scan.organicRemedy,
    localizedChemicalRemedy: diseaseInfo.chemicalRemedy || scan.chemicalRemedy,
    localizedPreventiveMeasures: diseaseInfo.preventiveMeasures && diseaseInfo.preventiveMeasures.length > 0 ? diseaseInfo.preventiveMeasures : (scan.preventiveMeasures || []),
    localizedRiskFactors: diseaseInfo.riskFactors || scan.riskFactors,
    // Disclaimer
    localizedDisclaimer: t ? t('diagnosis.disclaimerText') : LOCALES[lang]?.translations?.diagnosis?.disclaimerText || scan.disclaimer,
    // Severities
    localizedSeverity: t ? (
      scan.severity === 'Severe' ? t('diagnosis.severitySevere') :
      scan.severity === 'Moderate' ? t('diagnosis.severityModerate') :
      scan.severity === 'None' ? t('diagnosis.severityNone') :
      scan.severity === 'Low' ? t('diagnosis.severityLow') : scan.severity
    ) : scan.severity
  };
}

/**
 * Returns localized weather information while keeping numerical measurements unchanged.
 */
export function getLocalizedWeather(weather, lang = 'en', t) {
  if (!weather) return null;

  // Condition translations map
  const conditionKeyMap = {
    'Partly Cloudy with Scattered Showers': 'Partly Cloudy with Scattered Showers',
    'Pleasant & Mild Breeze': 'Pleasant & Mild Breeze',
    'Sunny Intervals': 'Sunny Intervals',
    'Clear Sky': 'Clear Sky',
    'Scattered Showers': 'Scattered Showers',
    'Partly Cloudy': 'Partly Cloudy',
    'Sunny & Clear': 'Sunny & Clear',
    'Sunny': 'Sunny',
    'Clear': 'Clear',
    'Cloudy': 'Cloudy',
    'Breezy': 'Breezy',
  };

  const condText = weather.condition || '';
  
  // Scab Risk localized text
  const scabRiskText = weather.scabRisk || 'Low';
  let localizedRisk = scabRiskText;
  let localizedRiskReason = weather.scabRiskReason;
  let localizedAdvisory = weather.actionAdvisory;

  if (lang === 'hi') {
    if (scabRiskText.toLowerCase().includes('high')) {
      localizedRisk = 'उच्च जोखिम (High Risk)';
      localizedRiskReason = '82% सापेक्ष आर्द्रता और 18°C तापमान Venturia inaequalis के संक्रमण के लिए अनुकूल है।';
      localizedAdvisory = 'सक्रिय बारिश के दौरान छिड़काव से बचें; बारिश के 48 घंटे बाद पत्तियों पर प्राथमिक स्कैब घावों का निरीक्षण करें।';
    } else if (scabRiskText.toLowerCase().includes('moderate')) {
      localizedRisk = 'मध्यम जोखिम (Moderate Risk)';
      localizedRiskReason = 'सूखा मौसम बीजाणु अंकुरण को कम करता है। निवारक छिड़काव के लिए आदर्श समय।';
      localizedAdvisory = 'विकासशील फल ब्लॉकों में पर्ण कैल्शियम या बोरॉन स्प्रे के लिए उपयुक्त परिस्थितियां।';
    } else {
      localizedRisk = 'कम जोखिम (Low Risk)';
      localizedRiskReason = 'धूप और शुष्क मौसम कवक के फैलाव को रोकता है।';
      localizedAdvisory = 'मानक सिंचाई अंतराल अनुशंसित है। युवा पौधों में मिट्टी की नमी की जांच करें।';
    }
  } else if (lang === 'ur') {
    if (scabRiskText.toLowerCase().includes('high')) {
      localizedRisk = 'شدید خطرہ (High Risk)';
      localizedRiskReason = '82% ہوا میں نمی اور 18°C درجہ حرارت فنگس کے حملے کے لیے سازگار حالات بناتے ہیں۔';
      localizedAdvisory = 'بارش کے دوران اسپرے نہ کریں۔ بارش کے 48 گھنٹے بعد پتوں پر داغوں کا معائنہ کریں۔';
    } else if (scabRiskText.toLowerCase().includes('moderate')) {
      localizedRisk = 'معتدل خطرہ (Moderate Risk)';
      localizedRiskReason = 'خشک موسم فنگس کے پھیلاؤ کو کم کرتا ہے۔ حفاظتی اسپرے کے لیے بہترین وقت۔';
      localizedAdvisory = 'سیب کے باغات میں کیلشیم یا بوران اسپرے کے لیے سازگار موسم۔';
    } else {
      localizedRisk = 'کم خطرہ (Low Risk)';
      localizedRiskReason = 'دھوپ اور خشک موسم بیماری کے پھیلاؤ کو روکتا ہے۔';
      localizedAdvisory = 'معمول کی آبپاشی جاری رکھیں۔ چھوٹے پودوں میں مٹی کی نمی کا جائزہ لیں۔';
    }
  } else if (lang === 'ks') {
    if (scabRiskText.toLowerCase().includes('high')) {
      localizedRisk = 'بوٚڈ خطرہٕ (High Risk)';
      localizedRiskReason = '82% ہوا منٛز نمی تہٕ 18°C درجہٕ حرارت چھُ بَم چُوٗنٛٹ داغ پھٔہلنس خٲطرٕ سازگار۔';
      localizedAdvisory = 'رۄد پؠنہٕ وزِ دوا ترٛٲوِو نہٕ؛ رۄد بند گژھنہٕ پتہٕ 48 گھنٹن منٛز پَنن پؠٹھ نظر تھٲوِو۔';
    } else if (scabRiskText.toLowerCase().includes('moderate')) {
      localizedRisk = 'درمیٲنی خطرہٕ (Moderate Risk)';
      localizedRiskReason = 'ہُشک موسم چھُ فنگسُک زور کم کَران۔ حفاظتی سپرے خٲطرٕ اصل وقت۔';
      localizedAdvisory = 'باگس منٛز کیلشیم یا بوران سپرے کرنہٕ خٲطرٕ موزوں موسم۔';
    } else {
      localizedRisk = 'کم خطرہٕ (Low Risk)';
      localizedRiskReason = 'تاب تہٕ ہُشک موسم چھُ فنگس بچاوان۔';
      localizedAdvisory = 'معمولُک آب ترٛٲوِو۔ کُلؠن ہٕندِ موٗلؠن منٛز مٹی ہٕنٛز نمی وِچھِو۔';
    }
  }

  return {
    ...weather,
    localizedRisk,
    localizedRiskReason,
    localizedAdvisory,
  };
}

/**
 * Returns localized Mandi and Variety names while preserving numerical prices.
 */
const varietyTranslations = {
  'Kashmiri Delicious (Red Delicious)': {
    hi: 'कश्मीरी डिलीशियस (रेड डिलीशियस)',
    ur: 'کشمیری ڈیلیشس (ریڈ ڈیلیشس)',
    ks: 'کٲشُر ڈیلیشس (Red Delicious)'
  },
  'Kashmiri Delicious': {
    hi: 'कश्मीरी डिलीशियस',
    ur: 'کشمیری ڈیلیشس',
    ks: 'کٲشُر ڈیلیشس'
  },
  'Royal Delicious': {
    hi: 'रॉयल डिलीशियस',
    ur: 'رائل ڈیلیشس',
    ks: 'رائل ڈیلیشس'
  },
  'Maharaji (White Dotted Red)': {
    hi: 'महाराजी (सफेद चित्तीदार लाल)',
    ur: 'مہاراجی (سفید بندکی والا سرخ)',
    ks: 'مہارٲجی ژوٗنٛٹ'
  },
  'Maharaji': {
    hi: 'महाराजी',
    ur: 'مہاراجی',
    ks: 'مہارٲجی'
  },
  'Kullu Delicious (Early Harvest)': {
    hi: 'कुल्लू डिलीशियस (अगेती फसल)',
    ur: 'کلو ڈیلیشس (ابتدائی فصل)',
    ks: 'کُلو ڈیلیشس'
  },
  'Kullu Delicious': {
    hi: 'कुल्लू डिलीशियस',
    ur: 'کلو ڈیلیشس',
    ks: 'کُلو ڈیلیشس'
  },
  'American Trel (Aromatic Cooking)': {
    hi: 'अमेरिकन ट्रेल (खुशबूदार सेब)',
    ur: 'امریکن ٹریل (خوشبودار سیب)',
    ks: 'امریکن ٹریل'
  },
  'American Trel': {
    hi: 'अमेरिकन ट्रेल',
    ur: 'امریکن ٹریل',
    ks: 'امریکن ٹریل'
  },
  'Gala (High Density)': {
    hi: 'गाला (हाई डेंसिटी)',
    ur: 'گالا (ہائی ڈینسٹی)',
    ks: 'گالا (ہائی ڈینسٹی)'
  },
  'Gala': {
    hi: 'गाला',
    ur: 'گالا',
    ks: 'گالا'
  }
};

const mandiTranslations = {
  'Sopore Fruit Mandi': {
    hi: 'सोपोर फल मंडी (एशिया की दूसरी सबसे बड़ी)',
    ur: 'سوپور پھل منڈی',
    ks: 'سوپور فروٹ منڈی'
  },
  'Sopore': {
    hi: 'सोपोर मंडी',
    ur: 'سوپور منڈی',
    ks: 'سوپور منڈی'
  },
  'Shopian Fruit Mandi': {
    hi: 'शोपियां फल मंडी (उच्च ऊंचाई सेब बेल्ट)',
    ur: 'شوپیاں پھل منڈی',
    ks: 'شوپیاں فروٹ منڈی'
  },
  'Shopian': {
    hi: 'शोपियां मंडी',
    ur: 'شوپیاں منڈی',
    ks: 'شوپیاں منڈی'
  },
  'Parimpora Mandi (Srinagar)': {
    hi: 'पारिमपोरा मंडी (श्रीनगर सेंट्रल)',
    ur: 'پرمپورہ منڈی (سرینگر)',
    ks: 'پرمپورٕ منڈی (سرینگر)'
  },
  'Parimpora': {
    hi: 'पारिमपोरा मंडी',
    ur: 'پرمپورہ منڈی',
    ks: 'پرمپورٕ منڈی'
  },
  'Narwal Mandi (Jammu)': {
    hi: 'नरवाल मंडी (जम्मू)',
    ur: 'نروال منڈی (جموں)',
    ks: 'نروال منڈی (جموں)'
  },
  'Narwal': {
    hi: 'नरवाल मंडी',
    ur: 'نروال منڈی',
    ks: 'نروال منڈی'
  },
  'Azadpur Mandi (Delhi)': {
    hi: 'आजादपुर मंडी (दिल्ली)',
    ur: 'آزاد پور منڈی (دہلی)',
    ks: 'آزاد پور منڈی (دہلی)'
  },
  'Azadpur': {
    hi: 'आजादपुर मंडी',
    ur: 'آزاد پور منڈی',
    ks: 'آزاد پور منڈی'
  },
  'Kulgam Fruit Market': {
    hi: 'कुलगाम फल मंडी',
    ur: 'کلگام پھل منڈی',
    ks: 'کُلگام منڈی'
  },
  'Baramulla Sub-Mandi': {
    hi: 'बारामूला उप-मंडी',
    ur: 'بارہمولہ سب منڈی',
    ks: 'بارہمولہ منڈی'
  }
};

export function getLocalizedVariety(variety, lang = 'en') {
  if (!variety || lang === 'en') return variety;
  return varietyTranslations[variety]?.[lang] || variety;
}

export function getLocalizedMandi(mandi, lang = 'en') {
  if (!mandi || lang === 'en') return mandi;
  return mandiTranslations[mandi]?.[lang] || mandi;
}

/**
 * Returns localized Mandi and Variety names while preserving numerical prices.
 */
export function getLocalizedMarketItem(item, lang = 'en') {
  if (!item) return null;

  const localizedVariety = getLocalizedVariety(item.variety, lang);
  const localizedMandi = getLocalizedMandi(item.mandi, lang);

  return {
    ...item,
    localizedVariety,
    localizedMandi,
  };
}
