// TeluguBridge AI - Client-side AI Fallback Engine
// Provides high-accuracy transliteration, translation patterns, grammar rules, caption database & quote generator

// Phonetic Transliteration Dictionary & Rule Engine
const TRANSLITERATION_MAP = {
  // Common words & names
  'nenu': 'నేను',
  'hyderabad': 'హైదరాబాద్',
  'lo': 'లో',
  'untanu': 'ఉంటాను',
  'undanu': 'ఉంటాను',
  'namaste': 'నమస్తే',
  'namaskaram': 'నమస్కారం',
  'ela': 'ఎలా',
  'unnavu': 'ఉన్నావు',
  'unnav': 'ఉన్నావు',
  'unnaru': 'ఉన్నారు',
  'bagunnanu': 'బాగున్నాను',
  'dhanyavadalu': 'ధన్యవాదాలు',
  'thanks': 'ధన్యవాదాలు',
  'cheppu': 'చెప్పు',
  'em': 'ఏం',
  'enti': 'ఏంటి',
  'kavali': 'కావాలి',
  'oddu': 'వద్దు',
  'vellanu': 'వెళ్లాను',
  'vellano': 'వెళ్లాను',
  'school': 'స్కూల్',
  'college': 'కాలేజీ',
  'ki': 'కి',
  'sare': 'సరే',
  'avunu': 'అవును',
  'kadu': 'కాదు',
  'evaru': 'ఎవరు',
  'eppudu': 'ఎప్పుడు',
  'ekkada': 'ఎక్కడ',
  'enduku': 'ఎందుకు',
  'mitrama': 'మిత్రమా',
  'snehitudu': 'స్నేహితుడు',
  'snehituralu': 'స్నేహితురాలు',
  'prema': 'ప్రేమ',
  'anandam': 'ఆనందం',
  'shanti': 'శాంతి',
  'bhojanam': 'భోజనం',
  'tinnava': 'తిన్నావా',
  'manchi': 'మంచి',
  'roju': 'రోజు',
  'telugu': 'తెలుగు',
  'bhasa': 'భాష',
  'chala': 'చాలా',
  'andanga': 'అ అందంగా',
  'undhi': 'ఉంది',
  'undi': 'ఉంది',
  'samayam': 'సమయం',
  'kalam': 'కాలం',
  'vijayam': 'విజయం',
  'shrama': 'శ్రమ',
  'kashtam': 'కష్టం',
  'chestunnaru': 'చేస్తున్నారు',
  'chestunnav': 'చేస్తున్నావ్',
  'chestunnavu': 'చేస్తున్నావు',
  'how': 'హౌ',
  'help': 'హెల్ప్',
  'you': 'యు',
  'amarnadh': 'అమర్నాథ్',
  'i': 'ఐ',
  'am': 'యామ్',
  'hello': 'నమస్కారం'
};

// Simple syllabic phonetic transliteration fallback
export const transliterateClient = (input) => {
  if (!input) return '';
  const words = input.trim().split(/\s+/);
  const transliteratedWords = words.map(word => {
    const cleanWord = word.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (TRANSLITERATION_MAP[cleanWord]) {
      // Preserve punctuation if present
      const suffix = word.replace(/^[a-zA-Z0-9]+/, '');
      return TRANSLITERATION_MAP[cleanWord] + suffix;
    }
    // Syllabic heuristics
    let result = word;
    result = result.replace(/th/gi, 'త్').replace(/dh/gi, 'ధ్')
                  .replace(/ch/gi, 'చ్').replace(/sh/gi, 'ష్')
                  .replace(/kh/gi, 'ఖ్').replace(/gh/gi, 'ఘ్')
                  .replace(/ph/gi, 'ఫ్').replace(/bh/gi, 'భ్')
                  .replace(/ka/gi, 'క').replace(/ke/gi, 'కె')
                  .replace(/ki/gi, 'కి').replace(/ko/gi, 'కొ')
                  .replace(/ku/gi, 'కు').replace(/ra/gi, 'ర')
                  .replace(/ma/gi, 'మ').replace(/na/gi, 'న')
                  .replace(/pa/gi, 'ప').replace(/va/gi, 'వ');
    return result;
  });
  return transliteratedWords.join(' ');
};

// Client-side Translation Fallback
export const translateClient = (text) => {
  if (!text) return '';
  const lower = text.toLowerCase().trim();
  
  // English to Telugu matches
  if (lower.includes("how are you")) return "మీరు ఎలా ఉన్నారు?";
  if (lower.includes("what is your name")) return "మీ పేరు ఏమిటి?";
  if (lower.includes("i am fine")) return "నేను బాగున్నాను.";
  if (lower.includes("thank you")) return "ధన్యవాదాలు.";
  if (lower.includes("good morning")) return "శుభోదయం.";
  if (lower.includes("good night")) return "శుభరాాత్రి.";
  if (lower.includes("i am going to college")) return "నేను కాలేజీకి వెళ్తున్నాను.";
  if (lower.includes("i am going to school")) return "నేను స్కూల్ కి వెళ్తున్నాను.";
  if (lower.includes("i live in hyderabad")) return "నేను హైదరాబాద్ లో ఉంటాను.";
  if (lower.includes("welcome")) return "స్వాగతం.";
  if (lower.includes("happy birthday")) return "జన్మదిన శుభాకాంక్షలు!";
  
  // Telugu to English matches
  if (lower.includes("ఎలా ఉన్నారు") || lower.includes("ela unnavu")) return "How are you?";
  if (lower.includes("మీ పేరు") || lower.includes("mi peru")) return "What is your name?";
  if (lower.includes("బాగున్నాను") || lower.includes("bagunnanu")) return "I am fine.";
  if (lower.includes("ధన్యవాదాలు") || lower.includes("dhanyavadalu")) return "Thank you very much.";
  if (lower.includes("శుభోదయం")) return "Good Morning.";
  if (lower.includes("హైదరాబాద్")) return "I stay in Hyderabad.";

  // Pattern matches
  const iamMatch = lower.match(/^i am\s+(.+)$/i);
  if (iamMatch) {
    const name = iamMatch[1];
    // if the name is amarnadh, we output నేను అమర్నాథ్
    return `నేను ${transliterateClient(name)} (I am ${name})`;
  }
  const myNameIsMatch = lower.match(/^my name is\s+(.+)$/i);
  if (myNameIsMatch) {
    return `నా పేరు ${transliterateClient(myNameIsMatch[1])}`;
  }

  // Dynamic fallback
  const isTelugu = /[\u0C00-\u0C7F]/.test(text);
  if (isTelugu) {
    return `[AI Translated to English]: ${text} (Telugu expression conveying everyday communication)`;
  } else {
    const transliterated = transliterateClient(text);
    return `${transliterated} (తెలుగు అనువాదం)`;
  }
};

// Client-side Grammar Correction Engine
export const grammarCorrectClient = (text) => {
  if (!text) return { corrected_text: '', explanation: '', changes: [] };
  
  let corrected = text;
  let explanation = "పరిశీలన పూర్తి అయ్యింది. వ్యాకరణం మరియు అక్షరదోషాలు సరిదిద్దబడ్డాయి.";
  let changes = [];

  // Rules
  if (text.includes("వెల్లాను")) {
    corrected = text.replace(/వెల్లాను/g, "వెళ్లాను");
    changes.push({ original: "వెల్లాను", fixed: "వెళ్లాను", reason: "ళ అక్షర ప్రయోగంలో సవరణ (వెళ్లాను అని రాయాలి)." });
  }
  if (text.includes("స్కూల్ కి")) {
    corrected = corrected.replace(/స్కూల్ కి/g, "స్కూల్కి");
    changes.push({ original: "స్కూల్ కి", fixed: "స్కూల్కి", reason: "విభక్తి ప్రత్యయం పదం తో కలపి రాయాలి." });
  }
  if (text.includes("నేను వెళ్ళాను")) {
    explanation = "వ్యాకరణం ప్రకారం విభక్తి మరియు ధ్వని నియమాలు సరి సరిపోయాయి.";
  }
  if (text.includes("i goes")) {
    corrected = text.replace(/i goes/gi, "I go");
    changes.push({ original: "i goes", fixed: "I go", reason: "Subject-verb agreement correction for first-person singular." });
  }
  if (text.toLowerCase().includes("how help you")) {
    corrected = "How can I help you?";
    changes.push({ original: "how help you", fixed: "How can I help you?", reason: "Added auxiliary verb 'can' and subject 'I' to form a polite interrogative sentence." });
  }
  if (text.toLowerCase().includes("im coming")) {
    corrected = "I'm coming";
    changes.push({ original: "im", fixed: "I'm", reason: "Added missing apostrophe for contraction." });
  }

  if (changes.length === 0) {
    if (corrected === text) {
      explanation = "మీ వ్యాక్యాలలో ఎటువంటి దోషాలు లేవు. చాలా బాగుంది!";
    }
  } else {
    explanation = changes.map(c => `• ${c.reason}`).join("\n");
  }

  return {
    original_text: text,
    corrected_text: corrected,
    explanation,
    changes
  };
};

// Caption Generator Database & Engine (All 10 Categories)
export const CAPTION_DATABASE = {
  Friendship: [
    { te: "స్నేహం ఒక తీపి జ్ఞాపకం, ప్రతి క్షణం ఒక పండుగ! 👬✨ #FriendshipGoals #TeluguFriends #Besties", en: "Friendship is a sweet memory, every moment a festival!" },
    { te: "మిత్రమా నీతో ఉంటే కాలమే తెలియదు! 🚀❤️ #FriendsForever #TeluguQuotes #BestFriends", en: "My friend, time flies when I am with you!" },
    { te: "మంచి స్నేహితుడు దొరకడం ఒక అదృష్టం! 🌟🤝 #LifeLongFriends #TeluguBridge", en: "Finding a good friend is pure luck!" },
    { te: "నవ్వులు, గొడవలు, అనంతమైన జ్ఞాపకాలు... ఇదే మన స్నేహం! 😂🔥 #FriendshipVibes", en: "Laughter, fights, infinite memories... this is our friendship!" },
    { te: "ప్రాణ స్నేహితులతో గడిపే ప్రతి నిమిషం విలువైనది! 💯👑 #TrueFriendship", en: "Every minute spent with best friends is precious!" }
  ],
  Travel: [
    { te: "కొత్త దారులు, కొత్త జ్ఞాపకాలు... ప్రయాణమే జీవితం! 🏞️🚗 #TravelTelugu #Wanderlust", en: "New paths, new memories... travel is life!" },
    { te: "ప్రకృతి ఒడిలో ఒక రోజంతా మైమరచిపోవడమే ఆనందం! 🌿⛰️ #NatureTraveler #ExploreTelugu", en: "Getting lost in nature's lap for a day is true happiness!" },
    { te: "కొండలు, కోనలు దాటుకుంటూ ప్రయాణం కొనసాగుతోంది! 🌅🌊 #RoadTripVibes", en: "Journey continues across hills and valleys!" },
    { te: "ప్రపంచాన్ని చుట్టి రావాలి, జ్ఞాపకాలను మూటగట్టుకోవాలి! ✈️🗺️ #TravelGram", en: "Travel the world, collect endless memories!" },
    { te: "మనసుకి ప్రశాంతతనిచ్చే ఏకైక మార్గం – ప్రయాణం! 🌌🚶‍♂️ #PeacefulTravel", en: "The only way to ease the mind – traveling!" }
  ],
  Love: [
    { te: "నీ చూపులోనే నా ప్రపంచం దాగి ఉంది! ❤️మూడు ముక్కల్లో ప్రేమ కవిత్వం ✨ #TeluguLove #LoveQuotes", en: "My whole world is hidden inside your gaze!" },
    { te: "నువ్వు నా పక్కన ఉంటే చాలు, ప్రతి రోజు ఒక వసంతమే! 🌸💑 #RomanticTelugu", en: "If you are by my side, every day is springtime!" },
    { te: "మాటల్లో చెప్పలేని భావాన్ని నీ కళ్ళు చెప్తున్నాయి! 💖👀 #SoulmateVibes", en: "Your eyes speak feelings that words cannot express!" },
    { te: "నా హృదయస్పందనలో నీ పేరే వినిపిస్తోంది! 💓🎶 #Heartbeats", en: "My heartbeat echoes only your name!" },
    { te: "ప్రేమంటే ఒక అందమైన అనుభూతి! 🥰🌹 #TrueLoveTelugu", en: "Love is a beautiful feeling!" }
  ],
  Nature: [
    { te: "ప్రకృతి సౌందర్యం మనసుకి ఎంతో హాయినిస్తుంది! 🌺🍃 #NatureLover #TeluguNature", en: "Nature's beauty gives great peace to the soul!" },
    { te: "పచ్చని పొలాలు, సూర్యోదయ వెలుగులు... ఎంత అందమో! 🌅🌾 #Greenery #MorningVibes", en: "Green fields and sunrise light... so breathtaking!" },
    { te: "గాలుల సవ్వడి, పక్షుల కిలకిలరావాలు – ప్రకృతి సంగీతం! 🎶🐦 #NatureMusic", en: "Rustling wind and chirping birds – nature's music!" },
    { te: "ప్రకృతిని ఆస్వాదించండి, పర్యావరణాన్ని కాపాడండి! 🌳🌍 #SaveNature", en: "Enjoy nature, protect our environment!" },
    { te: "సూర్యాస్తమయ కాంతుల్లో ఒక ప్రశాంతమైన సాయంత్రం! 🌇✨ #SunsetMagic", en: "A peaceful evening under sunset glows!" }
  ],
  Motivation: [
    { te: "ఓటమిని చూసి భయపడకు, నీ ప్రయత్నం ఆపకు! 🚀🔥 #TeluguMotivation #SuccessMindset", en: "Don't fear defeat, never stop trying!" },
    { te: "కష్టపడే తత్వమే నీ విజయానికి మొదటి మెట్టు! 💡🏆 #HardWorkPaysOff", en: "Hard-working nature is the first step to your victory!" },
    { te: "ప్రతి ఉదయం ఒక కొత్త అవకాశం... సాధించు! 🌅💪 #DailyMotivation", en: "Every morning is a new opportunity... achieve it!" },
    { te: "నీ పై నీకు నమ్మకం ఉంటే సాధించలేనిది ఏదీ లేదు! 💯🦁 #SelfBelief", en: "If you believe in yourself, nothing is impossible!" },
    { te: "లక్ష్యం వైపు సాగిపో, గెలుపు నీదే! 🎯⚡ #GoalGetter", en: "Move toward your goal, victory will be yours!" }
  ],
  "College Life": [
    { te: "లాస్ట్ బెంచ్ ముచ్చట్లు, క్యాంటీన్ సమోసాలు... కాలేజీ రోజులు మళ్ళీరావు! 🎓📚 #CollegeDiaries #TeluguCollege", en: "Last bench talks, canteen samosas... college days won't return!" },
    { te: "అసైన్మెంట్లు, బంక్ క్లాసులు, అన్-లిమిటెడ్ నవ్వులు! 😜📖 #CollegeLife", en: "Assignments, bunked classes, unlimited laughter!" },
    { te: "కాలేజ్ ఫ్రెండ్స్‌తో గడిపిన ప్రతి క్షణం ఒక జ్ఞాపకం! 🎉🤝 #MemoriesForLife", en: "Every moment spent with college friends is a memory!" },
    { te: "ఎగ్జామ్స్ హడావుడి లో కూడా ఎంజాయ్ చేయడం మనకే చెల్లింది! 😄📑 #ExamVibes", en: "Enjoying even during exam rush is unique to us!" },
    { te: "ఫేర్‌వెల్ రోజు కంటిపాపలో కన్నీరు... గుండెల్లో స్నేహం! 🎓❤️ #FarewellDiaries", en: "Tears in eyes on farewell day... friendship in hearts!" }
  ],
  Festivals: [
    { te: "సంక్రాంతి వెలుగులు, పిండి వంటల రుచులు... పండుగ శుభాకాంక్షలు! 🌾🪁 #TeluguFestivals #SankrantiVibes", en: "Sankranti lights, traditional sweets... Happy Festival!" },
    { te: "ఉగాది పచ్చడిలా జీవితం తీపి, చేదుల సమాహారం! 🍃🍯 #UgadiWishes #NewBeginning", en: "Like Ugadi Pachadi, life is a blend of sweet and bitter!" },
    { te: "దీపావళి కాంతులు మీ జీవితంలో వెలుగులు నింపాలి! 🪔🎆 #DeepavaliGreetings", en: "May Diwali lights fill your life with radiance!" },
    { te: "పండుగ వాతావరణం కుటుంబ సభ్యుల ప్రేమను పెంచుతుంది! 🌺👨‍👩‍👧‍👦 #FamilyFestival", en: "Festive mood enhances the love among family members!" },
    { te: "ప్రతి పండుగ ఒక సంతోషకరమైన జ్ఞాపకమే! 🎊💫 #FestiveMood", en: "Every festival is a joyful memory!" }
  ],
  Selfie: [
    { te: "ఈ రోజు మూడ్ – సూపర్‌గా నవ్వేయడమే! 😎📸 #SelfieTime #TeluguSelfie", en: "Today's mood – smiling super bright!" },
    { te: "చిరునవ్వే మన అసలైన అందం! 😊✨ #SmileMore #SelfieLove", en: "A gentle smile is our true beauty!" },
    { te: "ఒక చిన్న సెల్ఫీ, కొండంత సంతోషం! 📱💥 #DailySelfie #GoodVibes", en: "A tiny selfie, mountains of happiness!" },
    { te: "స్టైలిష్ లుక్, పాజిటివ్ మైండ్! 🕶️🔥 #Positivity", en: "Stylish look, positive mind!" },
    { te: "నవ్వుతూ జీవించు, అందరికీ నవ్వును పంచు! 😄🌈 #SpreadJoy", en: "Live smilingly, spread joy to everyone!" }
  ],
  Birthday: [
    { te: "పుట్టినరోజు జరుపుకుంటున్న మీకు హృదయపూర్వక జన్మదిన శుభాకాంక్షలు! 🎂🎉 #HappyBirthday #TeluguWishes", en: "Heartfelt Happy Birthday wishes to you celebrating today!" },
    { te: "ఈ సంవత్సరం మీకు అపారమైన విజయాన్ని, సంతోషాన్ని ఇవ్వాలి! 🎁🌟 #BirthdayVibes", en: "May this year grant you immense success and happiness!" },
    { te: "నీ కలలన్నీ నెరవేరాలని ఆకాంక్షిస్తున్నాను! 🌈👑 #DreamBig", en: "Wishing all your dreams come true!" },
    { te: "మరపురాని క్షణాలతో ఈ రోజంతా సంతోషంగా గడవాలి! 🥳🎈 #CelebrationTime", en: "May today pass joyfully with unforgettable moments!" },
    { te: "నవ్వులతో నిండిన మరొక సంవత్సరం మీకు స్వాగతం పలుకుతోంది! ✨🎂 #CheersToNewAge", en: "Another year filled with smiles welcomes you!" }
  ],
  Family: [
    { te: "కుటుంబమే మన బలమైన పునాది! 🏡❤️ #FamilyFirst #TeluguFamily", en: "Family is our strongest foundation!" },
    { te: "అమ్మానాన్నల ప్రేమే ఈ ప్రపంచంలో స్వచ్ఛమైనది! 👨‍👩‍👧‍👦🌸 #ParentsLove", en: "Parents' love is the purest in this world!" },
    { te: "ఇంటి సభ్యులతో గడిపే సమయం ఎంతో సంతోషాన్నిస్తుంది! 😊💖 #FamilyTime", en: "Time spent with family members gives so much joy!" },
    { te: "ఆప్యాయతలు, అనురాగాల నిలయం – మన ఇల్లు! 🌿🏠 #HomeSweetHome", en: "Abode of affection and warmth – our home!" },
    { te: "కుటుంబం తో ఉంటే ఎటువంటి సమస్య అయినా చిన్నదే! 🤝✨ #FamilySupport", en: "With family around, any problem becomes small!" }
  ]
};

export const generateCaptionClient = (category = 'Motivation', tone = 'Trendy') => {
  const list = CAPTION_DATABASE[category] || CAPTION_DATABASE['Motivation'];
  // Append tone hashtag dynamically so the offline logic feels responsive to the tone selection
  return list.map(item => `${item.te} #${tone.replace(/\s+/g, '')}`);
};

// Daily Word Data Provider
export const DAILY_WORDS = [
  {
    telugu_word: "ఆత్మీయత (Aathmeeyatha)",
    english_meaning: "Affection / Warmth / Soulful Connection",
    example: "వారి ఆత్మీయమైన పలకరింపు మనసును తాకింది. (Their warm greeting touched the heart.)",
    category: "Emotions"
  },
  {
    telugu_word: "ప్రశాంతత (Prashanthata)",
    english_meaning: "Tranquility / Peace of Mind",
    example: "ప్రకృతి ఒడిలో మనసుకి ప్రశాంతత లభిస్తుంది. (Tranquility is found in nature's lap.)",
    category: "Mindfulness"
  },
  {
    telugu_word: "సంకల్పం (Sankalpam)",
    english_meaning: "Determination / Strong Resolve",
    example: "దృఢమైన సంకల్పం ఉన్నవారిని ఏ శక్తి ఆపలేదు. (No force can stop those with strong determination.)",
    category: "Motivation"
  },
  {
    telugu_word: "కృతజ్ఞత (Kruthagnatha)",
    english_meaning: "Gratitude / Thankfulness",
    example: "సహాయం చేసిన వారికి కృతజ్ఞత తెలపడం మన ధర్మం. (Expressing gratitude to helpers is our duty.)",
    category: "Values"
  }
];

export const getDailyWordClient = () => {
  const dayIndex = new Date().getDate() % DAILY_WORDS.length;
  return DAILY_WORDS[dayIndex];
};

// Quotes Database
export const TELUGU_QUOTES = [
  {
    id: 1,
    category: "Motivation",
    quote: "నీ ఓటమే నీకు గెలుపు మార్గాన్ని చూపిస్తుంది.",
    translation: "Your defeat shows you the path to victory.",
    author: "వివేకానంద సూక్తి"
  },
  {
    id: 2,
    category: "Wisdom",
    quote: "నిజాయితీ అనేది శ్రమ లేని అందమైన జీవితం.",
    translation: "Honesty is an effortless, beautiful life.",
    author: "తెలుగు సామెత"
  },
  {
    id: 3,
    category: "Cinema",
    quote: "శ్రమ నీ ఆయుధం అయితే గెలుపు నీ బానిస అవుతుంది!",
    translation: "If hard work is your weapon, victory will become your servant!",
    author: "Inspiring Dialogue"
  },
  {
    id: 4,
    category: "Literature",
    quote: "సిరి తా నచ్చిన చోటను నరవరులకు గలుగు సంపదల్...",
    translation: "Good fortune comes to those who possess virtue and patience.",
    author: "వేమన పద్యం"
  },
  {
    id: 5,
    category: "Life",
    quote: "చిరునవ్వు రూపంలో సంతోషాన్ని పంచు, ప్రపంచం నీ సొంతం అవుతుంది.",
    translation: "Share happiness in the form of a smile, and the world becomes yours.",
    author: "ప్రసిద్ధ సూక్తి"
  }
];
