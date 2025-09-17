window.I18N = (function(){
  const locales = {
    en: 'English', hi: 'हिन्दी', bn: 'বাংলা', ta: 'தமிழ்', te: 'తెలుగు', ml: 'മലയാളം', kn: 'ಕನ್ನಡ', mr: 'मराठी', gu: 'ગુજરાતી', pa: 'ਪੰਜਾਬੀ', ur: 'اردو'
  };
  const dict = {
    en: {
      hero_title: 'Smart Tourist Safety & Incident Response',
      hero_sub: 'AI geofencing, blockchain ID, predictive alerts — safer journeys, smarter cities.',
      cta_id: 'Get Digital ID', cta_app: 'Open Tourist App', features_title: 'Why Guardian Trail'
    },
    hi: { hero_title: 'स्मार्ट पर्यटक सुरक्षा और घटना प्रतिक्रिया', hero_sub: 'एआई जियो-फेंसिंग, ब्लॉकचेन आईडी, प्रेडिक्टिव अलर्ट — सुरक्षित यात्रा।', cta_id:'डिजिटल आईडी', cta_app:'टूरिस्ट ऐप', features_title:'गार्डियन ट्रेल क्यों' },
    bn: { hero_title: 'স্মার্ট পর্যটক নিরাপত্তা ও ইনসিডেন্ট রেসপন্স', hero_sub: 'এআই জিওফেন্সিং, ব্লকচেইন আইডি, পূর্বাভাস সতর্কতা।', cta_id:'ডিজিটাল আইডি', cta_app:'ট্যুরিস্ট অ্যাপ', features_title:'গার্ডিয়ান ট্রেইল কেন' },
    ta: { hero_title: 'ஸ்மார்ட் சுற்றுலா பாதுகாப்பு', hero_sub:'AI, ப்ளாக்செயின் அடையாளம், கணிப்பூட்சிகள்', cta_id:'டிஜிட்டல் ஐடி', cta_app:'ஆப்', features_title:'ஏன் Guardian Trail' },
    te: { hero_title: 'స్మార్ట్ టూరిస్ట్ సేఫ్టీ', hero_sub:'ఏఐ జియో-ఫెన్సింగ్, బ్లాక్‌చైన్ ఐడి', cta_id:'డిజిటల్ ఐడి', cta_app:'యాప్', features_title:'ఎందుకు గార్డియన్ ట్రైల్' },
    ml: { hero_title:'സ്മാർട്ട് ടൂറിസ്റ്റ് സുരക്ഷ', hero_sub:'എഐ, ബ്ലോക്ക്ചെയിൻ ഐഡി, അലേർട്ടുകൾ', cta_id:'ഡിജിറ്റൽ ഐഡി', cta_app:'ആപ്പ്', features_title:'ഗാർഡിയൻ ട്രെയിൽ എന്തിന്' },
    kn: { hero_title:'ಸ್ಮಾರ್ಟ್ ಪ್ರವಾಸಿ ಭದ್ರತೆ', hero_sub:'ಎಐ ಜಿಯೋಫೆನ್ಸಿಂಗ್, ಬ್ಲಾಕ್‌ಚೈನ್ ಐಡಿ', cta_id:'ಡಿಜಿಟಲ್ ಐಡಿ', cta_app:'ಆಪ್', features_title:'ಯಾಕೆ ಗಾರ್ಡಿಯನ್ ಟ್ರೇಲ್' },
    mr: { hero_title:'स्मार्ट पर्यटक सुरक्षा', hero_sub:'AI जियोफेन्सिंग, ब्लॉकचेन आयडी', cta_id:'डिजिटल आयडी', cta_app:'अ‍ॅप', features_title:'गार्डियन ट्रेल का' },
    gu: { hero_title:'સ્માર્ટ પર્યટક સુરક્ષા', hero_sub:'AI, બ્લોકચેન ID, એલર્ટ', cta_id:'ડિજિટલ ID', cta_app:'એપ', features_title:'શા માટે Guardian Trail' },
    pa: { hero_title:'ਸਮਾਰਟ ਸੈਲਾਨੀ ਸੁਰੱਖਿਆ', hero_sub:'AI ਜਿਓ-ਫੈਂਸਿੰਗ, ਬਲਾਕਚੇਨ ID', cta_id:'ਡਿਜਿਟਲ ID', cta_app:'ਐਪ', features_title:'ਗਾਰਡੀਅਨ ਟ੍ਰੇਲ ਕਿਉਂ' },
    ur: { hero_title:'سمارٹ سیاحتی تحفظ', hero_sub:'AI جیو فینسنگ، بلاک چین شناخت', cta_id:'ڈیجیٹل آئی ڈی', cta_app:'ایپ', features_title:'گارڈین ٹریل کیوں' }
  };

  let current = localStorage.getItem('gt_lang') || 'en';
  function apply(){
    document.querySelectorAll('[data-i18n]').forEach(el=>{
      const k = el.getAttribute('data-i18n');
      el.textContent = (dict[current] && dict[current][k]) || dict.en[k] || el.textContent;
    })
  }
  function set(lang){ current = lang; localStorage.setItem('gt_lang', lang); apply(); }
  window.addEventListener('DOMContentLoaded', apply);
  return { locales, dict, current, set };
})();