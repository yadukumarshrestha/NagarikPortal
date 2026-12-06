// Romanized Nepali to Devanagari Unicode transliterator
// Tailored for Nepali names, surnames, provinces, districts, municipalities & general words.

const NEPALI_LEXICON = {
  // Common first / middle names
  ram: "राम",
  shyam: "श्याम",
  hari: "हरि",
  krishna: "कृष्ण",
  bishnu: "विष्णु",
  vishnu: "विष्णु",
  shiva: "शिव",
  ganesh: "गणेश",
  laxmi: "लक्ष्मी",
  lakshmi: "लक्ष्मी",
  saraswati: "सरस्वती",
  parbati: "पार्वती",
  parvati: "पार्वती",
  sita: "सीता",
  gita: "गीता",
  rita: "रीता",
  anita: "अनिता",
  sunita: "सुनीता",
  sabita: "सविता",
  kabita: "कविता",
  sarita: "सरिता",
  babita: "बबिता",
  prakash: "प्रकाश",
  pradip: "प्रदीप",
  pradeep: "प्रदीप",
  deepak: "दीपक",
  dipak: "दिपक",
  bikash: "विकास",
  vikas: "विकास",
  binod: "विनोद",
  manoj: "मनोज",
  saroj: "सरोज",
  suman: "सुमन",
  kiran: "किरण",
  nabin: "नविन",
  navin: "नविन",
  roshan: "रोशन",
  ashish: "आशिष",
  aashish: "आशिष",
  sujan: "सुजन",
  niraj: "नीरज",
  neeraj: "नीरज",
  sagar: "सागर",
  bibek: "विवेक",
  vivek: "विवेक",
  bahadur: "बहादुर",
  kumar: "कुमार",
  kumari: "कुमारी",
  prasad: "प्रसाद",
  narayan: "नारायण",
  devi: "देवी",
  maya: "माया",
  laxman: "लक्ष्मण",
  bharat: "भरत",
  rajan: "राजन",
  rajesh: "राजेश",
  ramesh: "रमेश",
  suresh: "सुरेश",
  mahesh: "महेश",
  naresh: "नरेश",
  dinesh: "दिनेश",
  lokendra: "लोकेन्द्र",
  rajendra: "राजेन्द्र",
  surendra: "सुरेन्द्र",
  mahendra: "महेन्द्र",
  devendra: "देवेन्द्र",
  narendra: "नरेन्द्र",
  birendra: "वीरेन्द्र",
  upendra: "उपेन्द्र",
  yadu: "यदु",
  santosh: "सन्तोष",
  arjun: "अर्जुन",
  kamal: "कमल",
  bimal: "विमल",
  nirmal: "निर्मल",
  pushpa: "पुष्प",
  pratik: "प्रतीक",
  prateek: "प्रतीक",
  sandip: "सन्दीप",
  sandeep: "सन्दीप",
  manish: "मनिष",
  bishal: "विशाल",
  vishal: "विशाल",
  anil: "अनिल",
  sunil: "सुनिल",
  kapil: "कपिल",
  basanta: "बसन्त",
  hemanta: "हेमन्त",
  dipendra: "दिपेन्द्र",
  rabindra: "रविन्द्र",
  chandra: "चन्द्र",
  indra: "इन्द्र",
  subash: "सुवास",
  subas: "सुवास",
  bikram: "विक्रम",
  prem: "प्रेम",
  govinda: "गोविन्द",
  gobinda: "गोविन्द",
  madhav: "माधव",
  keshav: "केशव",
  damodar: "दामोदर",
  janak: "जनक",
  tilak: "तिलक",
  bhim: "भीम",
  tek: "टेक",
  dil: "दिल",
  bir: "वीर",
  man: "मान",
  lal: "लाल",
  raj: "राज",
  ratna: "रत्न",
  jit: "जीत",
  singh: "सिंह",

  // Common Nepali surnames
  thapa: "थापा",
  shrestha: "श्रेष्ठ",
  adhikari: "अधिकारी",
  karki: "कार्की",
  khadka: "खड्का",
  gurung: "गुरुङ",
  magar: "मगर",
  tamang: "तामाङ",
  rai: "राई",
  limbu: "लिम्बु",
  lama: "लामा",
  sherpa: "शेर्पा",
  bhattarai: "भट्टराई",
  bhatta: "भट्ट",
  sharma: "शर्मा",
  paudel: "पौडेल",
  poudel: "पौडेल",
  neupane: "न्यौपाने",
  subedi: "सुबेदी",
  bhandari: "भण्डारी",
  maharjan: "महर्जन",
  shakya: "शाक्य",
  bajracharya: "बज्राचार्य",
  tuladhar: "तुलाधर",
  manandhar: "मानन्धर",
  pradhan: "प्रधान",
  basnet: "बस्नेत",
  ghimire: "घिमिरे",
  koirala: "कोइराला",
  dahal: "दहाल",
  yadav: "यादव",
  thakur: "ठाकुर",
  chaudhary: "चौधरी",
  tharu: "थारु",
  chhetri: "क्षेत्री",
  kshetri: "क्षेत्री",
  khatri: "खत्री",
  kunwar: "कुँवर",
  rana: "राना",
  bista: "बिष्ट",
  bohora: "बोहोरा",
  bohara: "बोहोरा",
  joshi: "जोशी",
  pant: "पन्त",
  panta: "पन्त",
  acharya: "आचार्य",
  pokharel: "पोखरेल",
  pokhrel: "पोखरेल",
  regmi: "रेग्मी",
  rijal: "रिजाल",
  sigdel: "सिग्देल",
  timilsina: "तिमिल्सिना",
  timalsina: "तिम्सिना",
  kafle: "काफ्ले",
  pandey: "पाण्डे",
  pande: "पाण्डे",
  tiwari: "तिवारी",
  upadhyaya: "उपाध्याय",
  oli: "ओली",
  deuba: "देउवा",
  kc: "के.सी.",
  gc: "जी.सी.",
  bc: "बी.सी.",
  rayamajhi: "रायमाझी",
  mahato: "महतो",
  mandal: "मण्डल",
  sah: "साह",
  shah: "शाह",
  shahi: "शाही",
  malla: "मल्ल",
  hamal: "हमाल",
  rawat: "रावत",
  budha: "बुढा",
  pun: "पुन",
  gharti: "घर्ती",
  roka: "रोका",
  khadgi: "खड्गी",
  tandukar: "तण्डुकार",
  suwal: "सुवाल",
  dangol: "डंगोल",
  balami: "बलामी",
  duwal: "दुवाल",
  parajuli: "पराजुली",
  baral: "बराल",
  gautam: "गौतम",
  chapagain: "चापागाईँ",
  luitel: "लुइँटेल",
  niraula: "निरौला",
  mainali: "मैनाली",
  khanal: "खनाल",
  upreti: "उप्रेती",
  wagle: "वाग्ले",
  pandit: "पण्डित",
  sapkota: "सापकोटा",
  devkota: "देवकोटा",
  baskota: "बास्कोटा",
  humagain: "हुमागाईँ",
  baniya: "बानियाँ",
  silwal: "सिलवाल",
  pudasaini: "पुडासैनी",
  thapaliya: "थपलिया",
  lamichhane: "लामिछाने",
  dhungana: "ढुंगाना",
  dhakal: "ढकाल",
  shiwakoti: "शिवाकोटी",
  kattel: "कट्टेल",

  // Provinces, Districts & Major Cities/Addresses
  nepal: "नेपाल",
  koshi: "कोशी",
  madhesh: "मधेश",
  bagmati: "बागमती",
  gandaki: "गण्डकी",
  lumbini: "लुम्बिनी",
  karnali: "कर्णाली",
  sudurpashchim: "सुदूरपश्चिम",
  kathmandu: "काठमाडौँ",
  lalitpur: "ललितपुर",
  bhaktapur: "भक्तपुर",
  kavre: "काभ्रे",
  kavrepalanchok: "काभ्रेपलाञ्चोक",
  sindhupalchok: "सिन्धुपाल्चोक",
  nuwakot: "नुवाकोट",
  rasuwa: "रसुवा",
  dhading: "धादिङ",
  makwanpur: "मकवानपुर",
  chitwan: "चितवन",
  dolakha: "दोलखा",
  ramechhap: "रामेछाप",
  sindhuli: "सिन्धुली",
  jhapa: "झापा",
  morang: "मोरङ",
  sunsari: "सुनसरी",
  ilam: "इलाम",
  panchthar: "पाँचथर",
  taplejung: "ताप्लेजुङ",
  dhankuta: "धनकुटा",
  terhathum: "तेह्रथुम",
  bhojpur: "भोजपुर",
  sankhuwasabha: "संखुवासभा",
  solukhumbu: "सोलुखुम्बु",
  okhaldhunga: "ओखलढुंगा",
  khotang: "खोटाङ",
  udayapur: "उदयपुर",
  saptari: "सप्तरी",
  siraha: "सिराहा",
  dhanusha: "धनुषा",
  mahottari: "महोत्तरी",
  sarlahi: "सर्लाही",
  rautahat: "रौतहट",
  bara: "बारा",
  parsa: "पर्सा",
  gorkha: "गोरखा",
  lamjung: "लमजुङ",
  tanahun: "तनहुँ",
  syangja: "स्याङ्जा",
  kaski: "कास्की",
  manang: "मनाङ",
  mustang: "मुस्ताङ",
  myagdi: "म्याग्दी",
  parbat: "पर्वत",
  baglung: "बागलुङ",
  nawalpur: "नवलपुर",
  nawalparasi: "नवलपरासी",
  palpa: "पाल्पा",
  gulmi: "गुल्मी",
  arghakhanchi: "अर्घाखाँची",
  rupandehi: "रुपन्देही",
  kapilvastu: "कपिलवस्तु",
  dang: "दाङ",
  pyuthan: "प्यूठान",
  rolpa: "रोल्पा",
  rukum: "रुकुम",
  salyan: "सल्यान",
  surkhet: "सुर्खेत",
  dailekh: "दैलेख",
  jajarkot: "जाजरकोट",
  dolpa: "डोल्पा",
  jumla: "जुम्ला",
  kalikot: "कालिकोट",
  mugu: "मुगु",
  humla: "हुम्ला",
  banke: "बाँके",
  bardiya: "बर्दिया",
  kailali: "कैलाली",
  kanchanpur: "कञ्चनपुर",
  bajura: "बाजुरा",
  bajhang: "बझाङ",
  achham: "अछाम",
  doti: "डोटी",
  dadeldhura: "डडेल्धुरा",
  baitadi: "बैतडी",
  darchula: "दार्चुला",
  pokhara: "पोखरा",
  biratnagar: "विराटनगर",
  birgunj: "वीरगञ्ज",
  janakpur: "जनकपुर",
  hetauda: "हेटौँडा",
  bharatpur: "भरतपुर",
  butwal: "बुटवल",
  dharan: "धरान",
  itahari: "इटहरी",
  damak: "दमक",
  nepalgunj: "नेपालगञ्ज",
  dhangadhi: "धनगढी",
  mahendranagar: "महेन्द्रनगर",
  banepa: "बनेपा",
  dhulikhel: "धुलिखेल",
  panauti: "पनौती",
  kirtipur: "कीर्तिपुर",
  madhyapur: "मध्यपुर",
  thimi: "थिमि",
  patan: "पाटन",
  chabahil: "चाबहिल",
  koteshwor: "कोटेश्वर",
  kalanki: "कलंकी",
  gongabu: "गोङ्गबु",
  maharajgunj: "महाराजगञ्ज",
  balaju: "बालाजु",
  baneshwor: "बानेश्वर",
  tole: "टोल",
  gaun: "गाउँ",
  nagar: "नगर",
  nagarpalika: "नगरपालिका",
  gaupalika: "गाउँपालिका",
  mahanagarpalika: "महानगरपालिका",
  upamahanagarpalika: "उपमहानगरपालिका",
  pradesh: "प्रदेश",
  jilla: "जिल्ला",
  ward: "वडा",
};

const CONSONANTS = [
  ["ksh", "क्ष"],
  ["chh", "छ"],
  ["gy", "ज्ञ"],
  ["tr", "त्र"],
  ["kh", "ख"],
  ["gh", "घ"],
  ["ng", "ङ"],
  ["ch", "च"],
  ["jh", "झ"],
  ["ny", "ञ"],
  ["Th", "ठ"],
  ["Dh", "ढ"],
  ["th", "थ"],
  ["dh", "ध"],
  ["ph", "फ"],
  ["bh", "भ"],
  ["sh", "श"],
  ["Sh", "ष"],
  ["k", "क"],
  ["g", "ग"],
  ["c", "च"],
  ["j", "ज"],
  ["T", "ट"],
  ["D", "ड"],
  ["N", "ण"],
  ["t", "त"],
  ["d", "द"],
  ["n", "न"],
  ["p", "प"],
  ["f", "फ"],
  ["b", "ब"],
  ["m", "म"],
  ["y", "य"],
  ["r", "र"],
  ["l", "ल"],
  ["w", "व"],
  ["v", "व"],
  ["s", "स"],
  ["h", "ह"],
  ["z", "ज"],
  ["x", "क्स"],
  ["q", "क"],
];

const INDEPENDENT_VOWELS = [
  ["aa", "आ"],
  ["ee", "ई"],
  ["ii", "ई"],
  ["oo", "ऊ"],
  ["uu", "ऊ"],
  ["ai", "ऐ"],
  ["au", "औ"],
  ["ou", "औ"],
  ["ri", "ऋ"],
  ["a", "अ"],
  ["i", "इ"],
  ["u", "उ"],
  ["e", "ए"],
  ["o", "ओ"],
];

const MATRAS = [
  ["aa", "ा"],
  ["ee", "ी"],
  ["ii", "ी"],
  ["oo", "ू"],
  ["uu", "ू"],
  ["ai", "ै"],
  ["au", "ौ"],
  ["ou", "ौ"],
  ["ri", "ृ"],
  ["i", "ि"],
  ["u", "ु"],
  ["e", "े"],
  ["o", "ो"],
  ["a", ""],
];

const DIGITS_MAP = {
  "0": "०",
  "1": "१",
  "2": "२",
  "3": "३",
  "4": "४",
  "5": "५",
  "6": "६",
  "7": "७",
  "8": "८",
  "9": "९",
};

function matchToken(str, pos, list) {
  for (const [roman, dev] of list) {
    if (str.startsWith(roman, pos)) {
      return [roman, dev];
    }
  }
  return null;
}

function transliteratePhoneticWord(rawWord) {
  if (!rawWord) return "";
  // Preserve non-ASCII (already Devanagari) characters as-is
  if (/[^\x00-\x7F]/.test(rawWord)) {
    return rawWord;
  }

  const lower = rawWord.toLowerCase();
  if (NEPALI_LEXICON[lower]) {
    return NEPALI_LEXICON[lower];
  }

  // Case-sensitive matching only for T, D, N, Sh, Th, Dh; lowercase rest
  let src = "";
  for (let i = 0; i < rawWord.length; i += 1) {
    const ch = rawWord[i];
    if (ch === "T" || ch === "D" || ch === "N") {
      src += ch;
    } else if (ch === "S" && rawWord[i + 1] === "h") {
      src += "S";
    } else {
      src += ch.toLowerCase();
    }
  }

  let out = "";
  let i = 0;

  while (i < src.length) {
    const ch = src[i];

    if (DIGITS_MAP[ch]) {
      out += DIGITS_MAP[ch];
      i += 1;
      continue;
    }

    if (!/[a-zA-Z]/.test(ch)) {
      out += ch;
      i += 1;
      continue;
    }

    const cons = matchToken(src, i, CONSONANTS);
    if (cons) {
      const [cRoman, cDev] = cons;
      i += cRoman.length;

      // Check vowel after consonant
      const matra = matchToken(src, i, MATRAS);
      if (matra) {
        const [vRoman, vDev] = matra;
        const isWordEndSingleA = vRoman === "a" && i + 1 === src.length && cRoman.length <= 2;
        out += cDev + (isWordEndSingleA ? "ा" : vDev);
        i += vRoman.length;
      } else {
        // Consonant followed by another consonant -> halanta
        const nextCons = matchToken(src, i, CONSONANTS);
        if (nextCons) {
          out += `${cDev}्`;
        } else {
          out += cDev;
        }
      }
      continue;
    }

    const vowel = matchToken(src, i, INDEPENDENT_VOWELS);
    if (vowel) {
      const [vRoman, vDev] = vowel;
      out += vDev;
      i += vRoman.length;
      continue;
    }

    out += ch;
    i += 1;
  }

  return out;
}

/**
 * Transliterates a multi-word Romanized Nepali string into Devanagari Unicode,
 * preserving spaces and any already-Nepali characters.
 */
export function romanToNepali(input) {
  if (!input) return "";
  return input
    .split(/(\s+)/)
    .map((part) => {
      if (!part || /^\s+$/.test(part)) return part;
      // Only convert parts that contain ASCII letters
      if (!/[a-zA-Z]/.test(part)) return part;
      return transliteratePhoneticWord(part);
    })
    .join("");
}

export function hasAsciiLetters(str) {
  return /[a-zA-Z]/.test(str || "");
}
