'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { Place, PlaceKind } from '@/lib/places'

type Language = 'en' | 'hi' | 'ta' | 'mr' | 'kn' | 'te' | 'bn' | 'gu' | 'ml' | 'pa' | 'or' | 'as'

const languages: { code: Language; label: string }[] = [
  { code: 'en', label: 'English' }, { code: 'hi', label: 'हिन्दी' }, { code: 'ta', label: 'தமிழ்' },
  { code: 'mr', label: 'मराठी' }, { code: 'kn', label: 'ಕನ್ನಡ' }, { code: 'te', label: 'తెలుగు' },
  { code: 'bn', label: 'বাংলা' }, { code: 'gu', label: 'ગુજરાતી' }, { code: 'ml', label: 'മലയാളം' },
  { code: 'pa', label: 'ਪੰਜਾਬੀ' }, { code: 'or', label: 'ଓଡ଼ିଆ' }, { code: 'as', label: 'অসমীয়া' },
]

const copy: Record<Language, {
  explore: string; title: Record<PlaceKind, string>; intro: Record<PlaceKind, string>; curated: string; heading: string;
  note: string; details: string; more: string; less: string; language: string; launch: string
}> = {
  en: { explore: 'Explore', title: { popular: 'Places worth travelling for.', devotional: 'Journeys of faith and meaning.', international: 'A world of remarkable journeys.' }, intro: { popular: 'Discover coastlines, mountains, heritage cities, islands, and slower escapes across India.', devotional: 'Plan respectful devotional journeys around tradition, temple visits, local guidance, and family comfort.', international: 'Explore iconic cities, islands, culture, food, and unforgettable experiences around the world.' }, curated: 'curated places', heading: 'Find your next journey.', note: 'Full itinerary planning and booking will become available when MyTripRaja™ launches.', details: 'View full details', more: 'View more places', less: 'Show fewer places', language: 'Language', launch: 'Get launch updates' },
  hi: { explore: 'खोजें', title: { popular: 'यात्रा के योग्य खूबसूरत स्थान।', devotional: 'आस्था और अर्थ की यात्राएँ।', international: 'दुनिया भर की यादगार यात्राएँ।' }, intro: { popular: 'भारत के समुद्र तट, पहाड़, विरासत शहर और द्वीप खोजें।', devotional: 'परंपरा, मंदिर दर्शन और परिवार की सुविधा के साथ श्रद्धापूर्ण यात्रा की योजना बनाएँ।', international: 'दुनिया के प्रसिद्ध शहर, द्वीप, संस्कृति और भोजन खोजें।' }, curated: 'चुने हुए स्थान', heading: 'अपनी अगली यात्रा चुनें।', note: 'MyTripRaja™ लॉन्च होने पर पूरी यात्रा योजना और बुकिंग उपलब्ध होगी।', details: 'पूरी जानकारी देखें', more: 'और स्थान देखें', less: 'कम स्थान दिखाएँ', language: 'भाषा', launch: 'लॉन्च अपडेट पाएँ' },
  ta: { explore: 'ஆராயுங்கள்', title: { popular: 'பயணிக்க வேண்டிய அழகிய இடங்கள்.', devotional: 'பக்தியும் அர்த்தமும் நிறைந்த பயணங்கள்.', international: 'உலகம் முழுவதும் மறக்கமுடியாத பயணங்கள்.' }, intro: { popular: 'இந்தியாவின் கடற்கரைகள், மலைகள், பாரம்பரிய நகரங்கள் மற்றும் தீவுகளை கண்டறியுங்கள்.', devotional: 'மரபு, கோவில் தரிசனம், உள்ளூர் வழிகாட்டல் மற்றும் குடும்ப வசதியுடன் பக்திப் பயணத்தை திட்டமிடுங்கள்.', international: 'உலகின் புகழ்பெற்ற நகரங்கள், தீவுகள், கலாசாரம் மற்றும் உணவை அனுபவியுங்கள்.' }, curated: 'தேர்ந்தெடுத்த இடங்கள்', heading: 'உங்கள் அடுத்த பயணத்தை தேர்ந்தெடுங்கள்.', note: 'MyTripRaja™ அறிமுகத்திற்குப் பிறகு முழு திட்டமிடல் மற்றும் முன்பதிவு கிடைக்கும்.', details: 'முழு விவரங்கள்', more: 'மேலும் இடங்கள்', less: 'குறைவாக காட்டு', language: 'மொழி', launch: 'அறிமுக தகவல்கள்' },
  mr: { explore: 'शोधा', title: { popular: 'प्रवासासाठी खास ठिकाणे.', devotional: 'श्रद्धा आणि अर्थपूर्ण यात्रा.', international: 'जगभरातील अविस्मरणीय प्रवास.' }, intro: { popular: 'भारतातील समुद्रकिनारे, पर्वत, वारसा शहरे आणि बेटे शोधा.', devotional: 'परंपरा, मंदिर दर्शन आणि कुटुंबाच्या सोयीने भक्तियात्रा आखा.', international: 'जगातील प्रसिद्ध शहरे, बेटे, संस्कृती आणि खाद्य अनुभव शोधा.' }, curated: 'निवडक ठिकाणे', heading: 'तुमचा पुढचा प्रवास निवडा.', note: 'MyTripRaja™ सुरू झाल्यावर संपूर्ण नियोजन आणि बुकिंग उपलब्ध होईल.', details: 'संपूर्ण माहिती', more: 'आणखी ठिकाणे', less: 'कमी दाखवा', language: 'भाषा', launch: 'लॉन्च अपडेट्स' },
  kn: { explore: 'ಅನ್ವೇಷಿಸಿ', title: { popular: 'ಪ್ರಯಾಣಿಸಲೇಬೇಕಾದ ಸ್ಥಳಗಳು.', devotional: 'ಭಕ್ತಿ ಮತ್ತು ಅರ್ಥದ ಯಾತ್ರೆಗಳು.', international: 'ಜಗತ್ತಿನ ಸ್ಮರಣೀಯ ಪ್ರಯಾಣಗಳು.' }, intro: { popular: 'ಭಾರತದ ಕಡಲತೀರ, ಪರ್ವತ, ಪಾರಂಪರಿಕ ನಗರ ಮತ್ತು ದ್ವೀಪಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.', devotional: 'ಸಂಪ್ರದಾಯ, ದೇವಾಲಯ ದರ್ಶನ ಮತ್ತು ಕುಟುಂಬ ಸೌಕರ್ಯದೊಂದಿಗೆ ಯಾತ್ರೆ ಯೋಜಿಸಿ.', international: 'ಜಗತ್ತಿನ ಪ್ರಸಿದ್ಧ ನಗರ, ದ್ವೀಪ, ಸಂಸ್ಕೃತಿ ಮತ್ತು ಆಹಾರವನ್ನು ಅನ್ವೇಷಿಸಿ.' }, curated: 'ಆಯ್ದ ಸ್ಥಳಗಳು', heading: 'ನಿಮ್ಮ ಮುಂದಿನ ಪ್ರಯಾಣ ಆರಿಸಿ.', note: 'MyTripRaja™ ಬಿಡುಗಡೆಯ ನಂತರ ಪೂರ್ಣ ಯೋಜನೆ ಮತ್ತು ಬುಕಿಂಗ್ ಲಭ್ಯ.', details: 'ಪೂರ್ಣ ವಿವರಗಳು', more: 'ಇನ್ನಷ್ಟು ಸ್ಥಳಗಳು', less: 'ಕಡಿಮೆ ತೋರಿಸಿ', language: 'ಭಾಷೆ', launch: 'ಬಿಡುಗಡೆ ಮಾಹಿತಿ' },
  te: { explore: 'అన్వేషించండి', title: { popular: 'ప్రయాణించదగిన అందమైన ప్రదేశాలు.', devotional: 'భక్తి మరియు అర్థవంతమైన యాత్రలు.', international: 'ప్రపంచవ్యాప్తంగా మరపురాని ప్రయాణాలు.' }, intro: { popular: 'భారత తీరాలు, పర్వతాలు, వారసత్వ నగరాలు మరియు దీవులను చూడండి.', devotional: 'సంప్రదాయం, ఆలయ దర్శనం మరియు కుటుంబ సౌకర్యంతో యాత్రను ప్లాన్ చేయండి.', international: 'ప్రపంచ ప్రసిద్ధ నగరాలు, దీవులు, సంస్కృతి మరియు ఆహారాన్ని ఆస్వాదించండి.' }, curated: 'ఎంపిక చేసిన ప్రదేశాలు', heading: 'మీ తదుపరి ప్రయాణాన్ని ఎంచుకోండి.', note: 'MyTripRaja™ ప్రారంభం తరువాత పూర్తి ప్లానింగ్ మరియు బుకింగ్ అందుబాటులో ఉంటుంది.', details: 'పూర్తి వివరాలు', more: 'మరిన్ని ప్రదేశాలు', less: 'తక్కువ చూపించు', language: 'భాష', launch: 'ప్రారంభ సమాచారం' },
  bn: { explore: 'অন্বেষণ করুন', title: { popular: 'ভ্রমণের মতো সুন্দর স্থান।', devotional: 'বিশ্বাস ও অর্থের যাত্রা।', international: 'বিশ্বজুড়ে স্মরণীয় ভ্রমণ।' }, intro: { popular: 'ভারতের সমুদ্রতট, পাহাড়, ঐতিহ্যের শহর ও দ্বীপ আবিষ্কার করুন।', devotional: 'ঐতিহ্য, মন্দির দর্শন ও পরিবারের আরামের সঙ্গে তীর্থযাত্রা পরিকল্পনা করুন।', international: 'বিশ্বের বিখ্যাত শহর, দ্বীপ, সংস্কৃতি ও খাবার আবিষ্কার করুন।' }, curated: 'নির্বাচিত স্থান', heading: 'আপনার পরবর্তী যাত্রা বেছে নিন।', note: 'MyTripRaja™ চালু হলে সম্পূর্ণ পরিকল্পনা ও বুকিং পাওয়া যাবে।', details: 'সম্পূর্ণ বিবরণ', more: 'আরও স্থান দেখুন', less: 'কম দেখান', language: 'ভাষা', launch: 'লঞ্চ আপডেট' },
  gu: { explore: 'શોધો', title: { popular: 'પ્રવાસ કરવા જેવા સુંદર સ્થળો.', devotional: 'શ્રદ્ધા અને અર્થની યાત્રાઓ.', international: 'વિશ્વભરની યાદગાર યાત્રાઓ.' }, intro: { popular: 'ભારતના દરિયાકિનારા, પર્વતો, વારસાના શહેરો અને ટાપુઓ શોધો.', devotional: 'પરંપરા, મંદિર દર્શન અને પરિવારની સુવિધા સાથે યાત્રા યોજો.', international: 'વિશ્વના જાણીતા શહેરો, ટાપુઓ, સંસ્કૃતિ અને ભોજન શોધો.' }, curated: 'પસંદ કરેલા સ્થળો', heading: 'તમારી આગામી યાત્રા પસંદ કરો.', note: 'MyTripRaja™ લોન્ચ પછી સંપૂર્ણ આયોજન અને બુકિંગ મળશે.', details: 'સંપૂર્ણ વિગતો', more: 'વધુ સ્થળો', less: 'ઓછું બતાવો', language: 'ભાષા', launch: 'લોન્ચ અપડેટ' },
  ml: { explore: 'കണ്ടെത്തൂ', title: { popular: 'യാത്ര ചെയ്യേണ്ട മനോഹര ഇടങ്ങൾ.', devotional: 'വിശ്വാസത്തിന്റെയും അർത്ഥത്തിന്റെയും യാത്രകൾ.', international: 'ലോകമെമ്പാടുമുള്ള അവിസ്മരണീയ യാത്രകൾ.' }, intro: { popular: 'ഇന്ത്യയുടെ തീരങ്ങൾ, മലകൾ, പൈതൃക നഗരങ്ങൾ, ദ്വീപുകൾ എന്നിവ കണ്ടെത്തൂ.', devotional: 'പാരമ്പര്യം, ക്ഷേത്രദർശനം, കുടുംബ സൗകര്യം എന്നിവയോടെ തീർത്ഥയാത്ര ആസൂത്രണം ചെയ്യൂ.', international: 'ലോകത്തിലെ പ്രശസ്ത നഗരങ്ങൾ, ദ്വീപുകൾ, സംസ്കാരം, ഭക്ഷണം എന്നിവ കണ്ടെത്തൂ.' }, curated: 'തിരഞ്ഞെടുത്ത ഇടങ്ങൾ', heading: 'അടുത്ത യാത്ര തിരഞ്ഞെടുക്കൂ.', note: 'MyTripRaja™ ആരംഭിച്ച ശേഷം പൂർണ്ണ പ്ലാനിങ്ങും ബുക്കിങ്ങും ലഭിക്കും.', details: 'മുഴുവൻ വിവരങ്ങൾ', more: 'കൂടുതൽ ഇടങ്ങൾ', less: 'കുറച്ച് കാണിക്കുക', language: 'ഭാഷ', launch: 'ലോഞ്ച് വിവരങ്ങൾ' },
  pa: { explore: 'ਖੋਜੋ', title: { popular: 'ਯਾਤਰਾ ਲਈ ਖਾਸ ਥਾਵਾਂ।', devotional: 'ਸ਼ਰਧਾ ਅਤੇ ਅਰਥ ਦੀਆਂ ਯਾਤਰਾਵਾਂ।', international: 'ਦੁਨੀਆ ਭਰ ਦੀਆਂ ਯਾਦਗਾਰ ਯਾਤਰਾਵਾਂ।' }, intro: { popular: 'ਭਾਰਤ ਦੇ ਸਮੁੰਦਰੀ ਤਟ, ਪਹਾੜ, ਵਿਰਾਸਤੀ ਸ਼ਹਿਰ ਅਤੇ ਟਾਪੂ ਖੋਜੋ।', devotional: 'ਰਿਵਾਜ, ਮੰਦਰ ਦਰਸ਼ਨ ਅਤੇ ਪਰਿਵਾਰਕ ਸਹੂਲਤ ਨਾਲ ਯਾਤਰਾ ਬਣਾਓ।', international: 'ਦੁਨੀਆ ਦੇ ਮਸ਼ਹੂਰ ਸ਼ਹਿਰ, ਟਾਪੂ, ਸੱਭਿਆਚਾਰ ਅਤੇ ਖਾਣਾ ਖੋਜੋ।' }, curated: 'ਚੁਣੀਆਂ ਥਾਵਾਂ', heading: 'ਆਪਣੀ ਅਗਲੀ ਯਾਤਰਾ ਚੁਣੋ।', note: 'MyTripRaja™ ਲਾਂਚ ਤੋਂ ਬਾਅਦ ਪੂਰੀ ਯੋਜਨਾ ਅਤੇ ਬੁਕਿੰਗ ਮਿਲੇਗੀ।', details: 'ਪੂਰੀ ਜਾਣਕਾਰੀ', more: 'ਹੋਰ ਥਾਵਾਂ', less: 'ਘੱਟ ਦਿਖਾਓ', language: 'ਭਾਸ਼ਾ', launch: 'ਲਾਂਚ ਅਪਡੇਟ' },
  or: { explore: 'ଅନ୍ୱେଷଣ କରନ୍ତୁ', title: { popular: 'ଭ୍ରମଣ ଯୋଗ୍ୟ ସୁନ୍ଦର ସ୍ଥାନ।', devotional: 'ଭକ୍ତି ଓ ଅର୍ଥର ଯାତ୍ରା।', international: 'ବିଶ୍ୱର ସ୍ମରଣୀୟ ଯାତ୍ରା।' }, intro: { popular: 'ଭାରତର ସମୁଦ୍ରତଟ, ପର୍ବତ, ଐତିହ୍ୟ ସହର ଓ ଦ୍ୱୀପ ଦେଖନ୍ତୁ।', devotional: 'ପରମ୍ପରା, ମନ୍ଦିର ଦର୍ଶନ ଓ ପରିବାର ସୁବିଧା ସହ ଯାତ୍ରା କରନ୍ତୁ।', international: 'ବିଶ୍ୱର ପ୍ରସିଦ୍ଧ ସହର, ଦ୍ୱୀପ, ସଂସ୍କୃତି ଓ ଖାଦ୍ୟ ଦେଖନ୍ତୁ।' }, curated: 'ବଛା ସ୍ଥାନ', heading: 'ଆପଣଙ୍କ ପରବର୍ତ୍ତୀ ଯାତ୍ରା ବାଛନ୍ତୁ।', note: 'MyTripRaja™ ଲଞ୍ଚ ପରେ ସମ୍ପୂର୍ଣ୍ଣ ଯୋଜନା ଓ ବୁକିଂ ମିଳିବ।', details: 'ସମ୍ପୂର୍ଣ୍ଣ ବିବରଣୀ', more: 'ଅଧିକ ସ୍ଥାନ', less: 'କମ୍ ଦେଖାନ୍ତୁ', language: 'ଭାଷା', launch: 'ଲଞ୍ଚ ଅପଡେଟ୍' },
  as: { explore: 'অন্বেষণ কৰক', title: { popular: 'ভ্ৰমণ কৰিবলগীয়া সুন্দৰ ঠাই।', devotional: 'বিশ্বাস আৰু অৰ্থৰ যাত্ৰা।', international: 'বিশ্বজুৰি স্মৰণীয় যাত্ৰা।' }, intro: { popular: 'ভাৰতৰ সাগৰৰ পাৰ, পাহাৰ, ঐতিহ্য চহৰ আৰু দ্বীপ চাওক।', devotional: 'পৰম্পৰা, মন্দিৰ দৰ্শন আৰু পৰিয়ালৰ সুবিধাৰে যাত্ৰা পৰিকল্পনা কৰক।', international: 'বিশ্বৰ প্ৰসিদ্ধ চহৰ, দ্বীপ, সংস্কৃতি আৰু খাদ্য চাওক।' }, curated: 'নিৰ্বাচিত ঠাই', heading: 'আপোনাৰ পৰৱৰ্তী যাত্ৰা বাছক।', note: 'MyTripRaja™ মুকলিৰ পিছত সম্পূৰ্ণ পৰিকল্পনা আৰু বুকিং উপলব্ধ হ’ব।', details: 'সম্পূৰ্ণ বিৱৰণ', more: 'আৰু ঠাই চাওক', less: 'কম দেখুৱাওক', language: 'ভাষা', launch: 'মুকলি আপডেট' },
}

const detailLabels: Record<Language, [string, string, string, string]> = {
  en: ['Best time to visit', 'Special annual date', 'Visiting time', 'MyTripRaja guide'],
  hi: ['यात्रा का सर्वोत्तम समय', 'विशेष वार्षिक तिथि', 'दर्शन का समय', 'MyTripRaja मार्गदर्शिका'],
  ta: ['செல்ல சிறந்த காலம்', 'சிறப்பு ஆண்டு நிகழ்வு', 'பார்வை நேரம்', 'MyTripRaja வழிகாட்டி'],
  mr: ['भेट देण्याची उत्तम वेळ', 'विशेष वार्षिक तारीख', 'भेटीची वेळ', 'MyTripRaja मार्गदर्शक'],
  kn: ['ಭೇಟಿಗೆ ಉತ್ತಮ ಸಮಯ', 'ವಿಶೇಷ ವಾರ್ಷಿಕ ದಿನ', 'ಭೇಟಿ ಸಮಯ', 'MyTripRaja ಮಾರ್ಗದರ್ಶಿ'],
  te: ['సందర్శనకు ఉత్తమ సమయం', 'ప్రత్యేక వార్షిక తేదీ', 'సందర్శన సమయం', 'MyTripRaja మార్గదర్శి'],
  bn: ['ভ্রমণের সেরা সময়', 'বিশেষ বার্ষিক তারিখ', 'দর্শনের সময়', 'MyTripRaja গাইড'],
  gu: ['મુલાકાતનો શ્રેષ્ઠ સમય', 'ખાસ વાર્ષિક તારીખ', 'મુલાકાતનો સમય', 'MyTripRaja માર્ગદર્શિકા'],
  ml: ['സന്ദർശിക്കാൻ മികച്ച സമയം', 'പ്രത്യേക വാർഷിക തീയതി', 'സന്ദർശന സമയം', 'MyTripRaja ഗൈഡ്'],
  pa: ['ਜਾਣ ਦਾ ਸਭ ਤੋਂ ਵਧੀਆ ਸਮਾਂ', 'ਖਾਸ ਸਾਲਾਨਾ ਤਾਰੀਖ', 'ਮੁਲਾਕਾਤ ਦਾ ਸਮਾਂ', 'MyTripRaja ਗਾਈਡ'],
  or: ['ଭ୍ରମଣର ଉତ୍ତମ ସମୟ', 'ବିଶେଷ ବାର୍ଷିକ ତାରିଖ', 'ଦର୍ଶନ ସମୟ', 'MyTripRaja ଗାଇଡ୍'],
  as: ['ভ্ৰমণৰ উত্তম সময়', 'বিশেষ বাৰ্ষিক তাৰিখ', 'দৰ্শনৰ সময়', 'MyTripRaja গাইড'],
}

function LanguageSelect({ value, onChange }: { value: Language; onChange: (value: Language) => void }) {
  return (
    <label className="language-picker">
      <span>{copy[value].language}</span>
      <select value={value} onChange={(event) => onChange(event.target.value as Language)} aria-label="Choose language">
        {languages.map((language) => <option value={language.code} key={language.code}>{language.label}</option>)}
      </select>
    </label>
  )
}

export function PlaceCollection({ kind, places }: { kind: PlaceKind; places: Place[] }) {
  const [language, setLanguage] = useState<Language>('en')
  const [expanded, setExpanded] = useState(false)
  const text = copy[language]
  const shownPlaces = expanded ? places : places.slice(0, 12)

  return (
    <main className={`collection-main collection-${kind}`} lang={language}>
      <header className="collection-hero">
        <div className="collection-orbit"/><div className="collection-orbit orbit-two"/>
        <div className="container">
          <div className="collection-tools"><div className="eyebrow light">{text.explore}</div><LanguageSelect value={language} onChange={setLanguage}/></div>
          <h1>{text.title[kind]}</h1>
          <p>{text.intro[kind]}</p>
          <div className="collection-tags">{(kind === 'devotional' ? ['Temple routes', 'Family planning', 'Local guidance', 'Safety first'] : kind === 'international' ? ['Cities', 'Islands', 'Culture', 'Food'] : ['Beaches', 'Mountains', 'Heritage', 'Nature']).map((tag) => <span key={tag}>{tag}</span>)}</div>
        </div>
      </header>
      <section className="container collection-section">
        <div className="collection-heading"><div><span>{String(places.length).padStart(2, '0')} {text.curated}</span><h2>{text.heading}</h2></div><p>{text.note}</p></div>
        <div className="collection-grid">
          {shownPlaces.map((place, index) => (
            <article className="collection-card" key={place.slug}>
              <div className={`collection-image ${place.imageClass}`}><span>{String(index + 1).padStart(2, '0')}</span></div>
              <div className="collection-card-copy"><small>{place.region}</small><h3>{place.city}</h3><b>{place.name}</b><p>{language === 'en' ? place.description : text.intro[kind]}</p><Link href={`/${kind === 'popular' ? 'destinations' : kind}/${place.slug}`}>{text.details} <span>→</span></Link></div>
            </article>
          ))}
        </div>
        <button className="view-more-button" type="button" onClick={() => setExpanded(!expanded)}>{expanded ? text.less : `${text.more} (${places.length - 12})`} <span>{expanded ? '↑' : '↓'}</span></button>
        <div className="collection-cta"><span>R</span><div><small>YOUR NEXT STORY STARTS HERE</small><h2>{text.note}</h2></div><Link className="button button-primary" href="/#launch">{text.launch} →</Link></div>
      </section>
    </main>
  )
}

export function PlaceDetail({ place }: { place: Place }) {
  const [language, setLanguage] = useState<Language>('en')
  const text = copy[language]
  const basePath = place.kind === 'popular' ? 'destinations' : place.kind
  const localOverview = language === 'en' ? place.description : `${place.city} — ${text.intro[place.kind]}`
  const [bestLabel, specialLabel, hoursLabel, guideLabel] = detailLabels[language]

  return (
    <main className={`place-detail collection-${place.kind}`} lang={language}>
      <section className="place-detail-hero">
        <div className={`place-detail-image ${place.imageClass}`}/>
        <div className="place-detail-shade"/>
        <div className="container place-detail-content">
          <div className="collection-tools"><Link href={`/${basePath}`} className="detail-back">← {text.explore}</Link><LanguageSelect value={language} onChange={setLanguage}/></div>
          <small>{place.region}</small><h1>{place.city}</h1><p>{place.name}</p>
        </div>
      </section>
      <section className="container detail-body">
        <article className="detail-overview"><div className="eyebrow">{guideLabel}</div><h2>{place.name}</h2><p>{localOverview}</p><div className="detail-highlights">{place.highlights.map((item) => <span key={item}>✓ {item}</span>)}</div></article>
        <aside className="detail-planner">
          <div><small>{bestLabel}</small><b>{place.bestTime}</b></div>
          <div><small>{specialLabel}</small><b>{place.annualHighlight}</b></div>
          <div><small>{hoursLabel}</small><b>{place.visitingHours}</b></div>
          <Link className="button button-primary" href="/#launch">{text.launch} →</Link>
        </aside>
      </section>
    </main>
  )
}
