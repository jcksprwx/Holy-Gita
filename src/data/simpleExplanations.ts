import type { SimpleExplanation, VerseData } from '../types/gita';

type VerseGuideMap = Record<string, { en: SimpleExplanation; hi?: SimpleExplanation }>;

export const EDITORIAL_GUIDES: VerseGuideMap = {
  'BG1.1': {
    en: {
      language: 'en',
      isEditorialGuide: true,
      whatKrishnaSays: 'Here, King Dhritarashtra opens the Gita by asking his charioteer-minister Sanjaya what happened on the sacred field of Kurukshetra.',
      meaning: 'Before Krishna speaks a single word, the scene is set: two branches of one family stand poised for conflict, torn between duty, ambition, and attachment.',
      whyItMatters: 'Notice the word "Dharmakshetra" (field of duty/righteousness). Every human life has moments where we must face difficult moral choices rather than avoid them.',
      everydayApplication: 'When facing a tough decision at work or home, pause to recognize the "field" you are standing on—what are your values vs. your biases?',
      practicalExample: 'Before a difficult family or team conversation, ask yourself: "Am I acting out of fairness (dharma) or only protecting my own side (mamakah)?"',
      keyTakeaway: 'Clarity begins when we honestly observe the conflict within and around us.',
    },
    hi: {
      language: 'hi',
      isEditorialGuide: true,
      whatKrishnaSays: 'यहाँ राजा धृतराष्ट्र अपने मंत्री संजय से पूछते हैं कि धर्मक्षेत्र कुरुक्षेत्र में युद्ध के लिए एकत्र हुए मेरे और पांडु के पुत्रों ने क्या किया।',
      meaning: 'गीता के उपदेश से पहले यह श्लोक उस मानसिक और नैतिक स्थिति को दर्शाता है जहाँ कर्तव्य और मोह आमने-सामने खड़े हैं।',
      whyItMatters: 'धृतराष्ट्र का प्रश्न "मेरे और पांडु के पुत्र" उनके पक्षपात को दिखाता है, जबकि कुरुक्षेत्र को "धर्मक्षेत्र" कहा गया है।',
      everydayApplication: 'जब जीवन में कठिन निर्णय लेना हो, तो यह देखें कि आप केवल अपने स्वार्थ से सोच रहे हैं या सही और न्याय के दृष्टिकोण से।',
      practicalExample: 'किसी विवाद में निर्णय लेते समय खुद से पूछें: "क्या यह कदम निष्पक्ष और सही है, या केवल मेरे अपने पक्ष को बचाने के लिए है?"',
      keyTakeaway: 'सही निर्णय की शुरुआत निष्पक्ष होकर स्थिति को देखने से होती है।',
    },
  },
  'BG2.20': {
    en: {
      language: 'en',
      isEditorialGuide: true,
      whatKrishnaSays: 'Krishna explains that the true Self (Atman) is never born, never dies, and cannot be destroyed when the physical body ends.',
      meaning: 'Your deepest awareness is timeless and steady—it is not reduced to your temporary roles, age, or physical changes.',
      whyItMatters: 'Much of our deepest anxiety comes from thinking we are fragile and temporary. Remembering our deeper steadiness brings quiet courage.',
      everydayApplication: 'When external circumstances, job titles, or seasons change, remember that your core worth and awareness remain intact.',
      practicalExample: 'If a project fails or a phase of life ends, remind yourself: "This role changed, not who I fundamentally am."',
      keyTakeaway: 'What is most real in you is untouched by temporary loss.',
    },
    hi: {
      language: 'hi',
      isEditorialGuide: true,
      whatKrishnaSays: 'श्रीकृष्ण कहते हैं कि आत्मा न कभी जन्म लेती है और न कभी मरती है; शरीर के नष्ट होने पर भी वह नष्ट नहीं होती।',
      meaning: 'हमारा वास्तविक स्वरूप शाश्वत और अविनाशी है, वह केवल बाहरी शरीर या बदलती परिस्थितियों तक सीमित नहीं है।',
      whyItMatters: 'जीवन के बड़े बदलावों या हानि का डर तब कम होता है जब हम अपने भीतर के स्थायी तत्व को समझते हैं।',
      everydayApplication: 'पद, उम्र या परिस्थिति बदलने पर घबराएं नहीं—आपका मूल अस्तित्व उन बदलावों से बड़ा है।',
      practicalExample: 'किसी असफलता या बदलाव के समय खुद को याद दिलाएं: "परिस्थिति बदली है, मेरा वास्तविक मूल्य नहीं।"',
      keyTakeaway: 'भीतर का सत्य समय और बाहरी हानि से परे अटल रहता है।',
    },
  },
  'BG2.22': {
    en: {
      language: 'en',
      isEditorialGuide: true,
      whatKrishnaSays: 'Just as a person puts on new clothes after discarding worn-out ones, the soul moves on to a new body when the old one is spent.',
      meaning: 'Change and transition are natural parts of existence, not an abrupt end of consciousness.',
      whyItMatters: 'This gentle metaphor helps soften grief and fear around aging, change, and mortality.',
      everydayApplication: 'Meet life transitions—graduations, career shifts, or letting go of old chapters—with grace rather than clinging.',
      practicalExample: 'When leaving a familiar workplace or city, view it as outgrowing an old coat rather than losing yourself.',
      keyTakeaway: 'Transition is a natural renewal, not an erasure of who you are.',
    },
    hi: {
      language: 'hi',
      isEditorialGuide: true,
      whatKrishnaSays: 'जैसे मनुष्य पुराने वस्त्र त्यागकर नए वस्त्र धारण करता है, वैसे ही आत्मा पुराने शरीर को छोड़कर नया शरीर ग्रहण करती है।',
      meaning: 'परिवर्तन प्रकृति का स्वाभाविक नियम है; शरीर एक वस्त्र की तरह है, आत्मा यात्री है।',
      whyItMatters: 'यह सरल उदाहरण मृत्यु और बड़े परिवर्तनों से जुड़े भय और शोक को शांत करता है।',
      everydayApplication: 'जीवन के पुराने अध्यायों को पकड़कर न बैठें, बल्कि नए बदलावों को सहजता से स्वीकार करें।',
      practicalExample: 'नौकरी या शहर बदलते समय इसे एक पुराने वस्त्र को बदलने जैसा सहज परिवर्तन मानें।',
      keyTakeaway: 'परिवर्तन अंत नहीं, बल्कि आगे बढ़ने की स्वाभाविक प्रक्रिया है।',
    },
  },
  'BG2.47': {
    en: {
      language: 'en',
      isEditorialGuide: true,
      whatKrishnaSays: 'Krishna tells Arjuna: focus 100% on doing your duty sincerely, without becoming obsessed with or entitled to the outcomes—and never use detachment as an excuse to be lazy.',
      meaning: 'Effort is in your hands; results depend on countless factors beyond your sole control. Give your best without letting anxiety over rewards paralyze you.',
      whyItMatters: 'Obsessing over results creates stress, fear of failure, and burnout. Letting go of outcome-obsession actually improves focus and performance.',
      everydayApplication: 'In exams, careers, or creative work, pour your energy into preparation and craftsmanship today, rather than worrying about applause or metrics.',
      practicalExample: 'Before an important presentation or interview, focus completely on preparing clearly and helping the audience—then release the worry about whether you get the offer.',
      keyTakeaway: 'Give your finest effort; release the obsession with the scoreboard.',
    },
    hi: {
      language: 'hi',
      isEditorialGuide: true,
      whatKrishnaSays: 'श्रीकृष्ण कहते हैं: तुम्हारा अधिकार केवल कर्म करने पर है, उसके फल पर नहीं; न तो फल की चिंता में उलझो और न ही अकर्मण्य बनो।',
      meaning: 'अपना काम पूरी ईमानदारी और एकाग्रता से करो, लेकिन परिणाम को लेकर अत्यधिक चिंता मत करो—और काम से जी भी मत चुराओ।',
      whyItMatters: 'जब हम हर समय परिणाम की चिंता करते हैं, तो तनाव बढ़ता है और काम की गुणवत्ता घटती है।',
      everydayApplication: 'पढ़ाई, नौकरी या किसी भी जिम्मेदारी में आज के प्रयास पर ध्यान दें, न कि कल के नतीजे की घबराहट पर।',
      practicalExample: 'परीक्षा या इंटरव्यू से पहले पूरी तैयारी करें, और फिर परिणाम की चिंता छोड़कर शांत मन से अपना सर्वश्रेष्ठ दें।',
      keyTakeaway: 'सच्चा ध्यान कर्म की श्रेष्ठता पर होना चाहिए, फल के तनाव पर नहीं।',
    },
  },
  'BG2.48': {
    en: {
      language: 'en',
      isEditorialGuide: true,
      whatKrishnaSays: 'Perform your duties steadfast in Yoga, letting go of selfish attachment, and remain balanced in both success and failure. This evenness of mind is Yoga.',
      meaning: 'Yoga is not just stretching—it is emotional steadiness (Samatva) while fully engaged in life.',
      whyItMatters: 'If praise makes us arrogant and criticism crushes us, our peace belongs to others. Equanimity keeps us grounded.',
      everydayApplication: 'Celebrate wins with humility and learn from setbacks without self-hatred.',
      practicalExample: 'If a launch goes brilliantly or flops, take a deep breath, note what you learned, and keep your inner balance steady.',
      keyTakeaway: 'Equanimity in success and failure is the true mark of Yoga.',
    },
    hi: {
      language: 'hi',
      isEditorialGuide: true,
      whatKrishnaSays: 'आसक्ति त्यागकर, सफलता और असफलता में समान भाव रखते हुए अपना कर्म करो—मन की यही समता योग कहलाती है।',
      meaning: 'योग केवल आसन नहीं है, बल्कि जीवन के उतार-चढ़ाव में मन को संतुलित रखने की कला है।',
      whyItMatters: 'जीत में अहंकार और हार में निराशा हमें भटकाती है; समभाव हमें स्थिर रखता है।',
      everydayApplication: 'प्रशंसा मिलने पर विनम्र रहें और असफलता मिलने पर हिम्मत न हारें।',
      practicalExample: 'काम में सफलता या विफलता दोनों स्थितियों में शांत रहकर अगले कदम पर ध्यान दें।',
      keyTakeaway: 'सुख-दुःख और सफलता-विफलता में मन का संतुलन ही सच्चा योग है।',
    },
  },
  'BG2.62': {
    en: {
      language: 'en',
      isEditorialGuide: true,
      whatKrishnaSays: 'Krishna maps the psychology of desire: constantly dwelling on something creates attachment; attachment turns into intense craving; and blocked craving erupts as anger.',
      meaning: 'Anger rarely appears out of nowhere—it usually begins as an unexamined obsession or expectation.',
      whyItMatters: 'By noticing where our attention lingers, we can interrupt frustration long before it turns into destructive anger.',
      everydayApplication: 'Pay attention to what you mentally replay over and over. Step back before a small annoyance becomes a grudge.',
      practicalExample: 'When someone delays replying or disagrees with you, notice the expectation first instead of letting it spiral into irritation.',
      keyTakeaway: 'Guard your attention early, and anger loses its fuel.',
    },
  },
  'BG2.63': {
    en: {
      language: 'en',
      isEditorialGuide: true,
      whatKrishnaSays: 'From anger comes delusion; delusion clouds memory of our values; clouded memory weakens clear judgment; and losing judgment leads to self-sabotage.',
      meaning: 'In the heat of anger, we forget our principles and say or do things we later regret.',
      whyItMatters: 'This verse is one of the clearest psychological chains ever written—showing why a 10-second pause can save relationships and decisions.',
      everydayApplication: 'Never make an important decision or send a sharp message while angry. Wait until clarity returns.',
      practicalExample: 'When provoked in a meeting or argument, drink a glass of water and wait 10 minutes before responding.',
      keyTakeaway: 'Protect your clarity by pausing before reacting in anger.',
    },
  },
  'BG2.70': {
    en: {
      language: 'en',
      isEditorialGuide: true,
      whatKrishnaSays: 'Just as the ocean remains calm and unbothered even though countless rivers continuously flow into it, a person of steady wisdom remains peaceful even when desires arise.',
      meaning: 'Inner peace does not require escaping to a cave—it means being deep enough inside that passing urges do not flood you.',
      whyItMatters: 'Chasing every impulse leaves us exhausted; becoming ocean-like brings lasting calm.',
      everydayApplication: 'Notice cravings, notifications, and comparisons without feeling forced to act on every single one.',
      practicalExample: 'When bombarded by social media trends or impulse shopping urges, observe them pass like waves without disturbing your peace.',
      keyTakeaway: 'True peace is depth of character, not the absence of stimuli.',
    },
  },
  'BG3.21': {
    en: {
      language: 'en',
      isEditorialGuide: true,
      whatKrishnaSays: 'Whatever a respected leader or role model does, ordinary people imitate; the standards they set become the norm for everyone else.',
      meaning: 'Actions speak infinitely louder than speeches. Every parent, teacher, manager, and citizen shapes culture by how they behave.',
      whyItMatters: 'Responsibility grows with influence. Real leadership is modeling integrity when no one is forcing you to.',
      everydayApplication: 'Be the standard you wish to see in your family, team, or community—whether in punctuality, kindness, or honesty.',
      practicalExample: 'If a team lead stays calm and respectful during a crisis, the entire team mirrors that composure.',
      keyTakeaway: 'People follow your example far more than your advice.',
    },
  },
  'BG4.7': {
    en: {
      language: 'en',
      isEditorialGuide: true,
      whatKrishnaSays: 'Whenever righteousness (dharma) declines and imbalance rises, the Divine manifests to restore harmony.',
      meaning: 'Goodness and moral order are resilient; whenever darkness seems overwhelming, renewal and courage emerge.',
      whyItMatters: 'This verse offers deep hope in difficult times—and reminds us to be active participants in restoring fairness.',
      everydayApplication: 'Do not give in to cynicism when things look broken; stand up for truth and compassion in your own sphere.',
      practicalExample: 'When you witness unfairness in your workplace or neighborhood, speak up constructively rather than assuming nothing can change.',
      keyTakeaway: 'Hope and moral courage always find a way to renew the world.',
    },
  },
  'BG6.5': {
    en: {
      language: 'en',
      isEditorialGuide: true,
      whatKrishnaSays: 'Lift yourself up by your own mind, and never let yourself sink; your mind alone can be your greatest friend—or your worst enemy.',
      meaning: 'External tools help, but your daily self-talk and mental habits ultimately shape your freedom or your bondage.',
      whyItMatters: 'It empowers you: you do not have to wait for others to rescue your mindset. You can train your own mind with patience.',
      everydayApplication: 'Speak to yourself with the encouragement of a wise friend rather than harsh self-criticism.',
      practicalExample: 'When you make a mistake, replace "I am a failure" with "I am learning—what is the next constructive step?"',
      keyTakeaway: 'Be your own steady friend; your mindset is your greatest ally.',
    },
    hi: {
      language: 'hi',
      isEditorialGuide: true,
      whatKrishnaSays: 'मनुष्य को अपने द्वारा अपना उद्धार करना चाहिए, खुद को नीचे नहीं गिराना चाहिए; क्योंकि मन ही अपना मित्र है और मन ही अपना शत्रु।',
      meaning: 'हमारी सोच और आदतें ही हमें आगे बढ़ाती हैं या पीछे खींचती हैं।',
      whyItMatters: 'यह श्लोक आत्म-सशक्तिकरण का संदेश देता है—हम अपने मन को प्रशिक्षित कर सकते हैं।',
      everydayApplication: 'अपने भीतर की नकारात्मक बातचीत को बदलें और खुद के प्रति धैर्य और उत्साह रखें।',
      practicalExample: 'गलती होने पर खुद को कोसने के बजाय पूछें: "मैं इससे क्या सीख सकता हूँ और अगला सही कदम क्या है?"',
      keyTakeaway: 'सकारात्मक और अनुशासित मन आपका सबसे बड़ा मित्र है।',
    },
  },
  'BG6.35': {
    en: {
      language: 'en',
      isEditorialGuide: true,
      whatKrishnaSays: 'Krishna validates Arjuna: yes, the mind is restless and hard to tame—yet through steady practice (Abhyasa) and letting go (Vairagya), it can be mastered.',
      meaning: 'You are not broken because your mind wanders during meditation or work. Mastery is a gradual skill, not an overnight miracle.',
      whyItMatters: 'Many beginners quit meditation because they think a wandering mind means failure. Krishna says patience + practice is the whole secret.',
      everydayApplication: 'Return gently every time you get distracted, without judging yourself.',
      practicalExample: 'In a 5-minute breathing session, if your mind wanders 20 times, simply bring it back 20 times—that is the rep that builds focus.',
      keyTakeaway: 'Consistency and gentle detachment tame even the wildest mind.',
    },
  },
  'BG9.26': {
    en: {
      language: 'en',
      isEditorialGuide: true,
      whatKrishnaSays: 'Whoever offers Me with pure love a leaf, a flower, a fruit, or even water—I gladly accept that offering of a sincere heart.',
      meaning: 'Sincerity and love matter infinitely more than wealth, grandeur, or complex rituals.',
      whyItMatters: 'Spirituality and gratitude are accessible to everyone, regardless of status or resources.',
      everydayApplication: 'Bring genuine care and gratitude into small, everyday gestures.',
      practicalExample: 'A simple, heartfelt "thank you" or sharing a modest meal with kindness carries more grace than an expensive showy gift.',
      keyTakeaway: 'Love and sincerity make the smallest offering sacred.',
    },
  },
  'BG12.13': {
    en: {
      language: 'en',
      isEditorialGuide: true,
      whatKrishnaSays: 'One who bears no ill-will toward any being, who is friendly and compassionate, free from ego and possessiveness, and balanced in joy and sorrow is deeply dear.',
      meaning: 'True spirituality shows up in how kind, forgiving, and grounded we are in everyday relationships.',
      whyItMatters: 'It shifts focus from outward appearance to inner character—empathy, humility, and emotional steadiness.',
      everydayApplication: 'Practice friendliness toward people who differ from you, and let go of holding grudges.',
      practicalExample: 'When someone is rude in traffic or online, choose not to mirror their hostility—respond with calm dignity.',
      keyTakeaway: 'Compassion without malice is the highest spiritual quality.',
    },
  },
  'BG18.66': {
    en: {
      language: 'en',
      isEditorialGuide: true,
      whatKrishnaSays: 'Setting aside all rigid anxieties and over-complicated duties, trust in the Supreme wholeheartedly and do not grieve—you will be freed from sorrow.',
      meaning: 'After 18 chapters of deep philosophy, Krishna’s final reassurance is simple: release paralyzing guilt and fear, and act from trust and love.',
      whyItMatters: 'When overthinking and perfectionism weigh you down, surrender brings immediate lightness and courage.',
      everydayApplication: 'Do your honest part, then trust the larger unfolding of life without carrying crushing guilt.',
      practicalExample: 'At the end of a long day, release the things you could not control and rest in gratitude.',
      keyTakeaway: 'Wholehearted trust dissolves fear and brings inner freedom.',
    },
    hi: {
      language: 'hi',
      isEditorialGuide: true,
      whatKrishnaSays: 'सब प्रकार के व्यर्थ के संदेहों और चिंताओं को छोड़कर, पूर्ण विश्वास के साथ मेरी शरण में आओ; शोक मत करो, मैं तुम्हें समस्त बंधनों से मुक्त कर दूँगा।',
      meaning: 'अठारह अध्यायों के गहन ज्ञान के बाद श्रीकृष्ण का अंतिम संदेश अत्यंत सरल है—भय और अपराधबोध छोड़कर सच्चे समर्पण और विश्वास में जियो।',
      whyItMatters: 'जब अत्यधिक सोच और चिंता मन को थका दे, तब ईश्वर पर विश्वास असीम शांति देता है।',
      everydayApplication: 'अपना ईमानदार प्रयास करें और जो आपके वश में नहीं है, उसे विश्वास के साथ छोड़ दें।',
      practicalExample: 'दिन के अंत में अधूरे परिणामों की चिंता छोड़ें और शांत मन से विश्राम करें।',
      keyTakeaway: 'सच्चा विश्वास और समर्पण हर भय को मिटा देता है।',
    },
  },
};

export function getSimpleExplanation(
  verse: VerseData,
  preferredLang: 'en' | 'hi' = 'en'
): SimpleExplanation {
  const curated = EDITORIAL_GUIDES[verse.id];
  if (curated) {
    if (preferredLang === 'hi' && curated.hi) return curated.hi;
    return curated.en;
  }

  // Fallback structured study guide derived transparently from verified verse data
  const enTrans =
    verse.translations.find((t) => t.language === 'en' && t.author.includes('Sivananda'))?.text ||
    verse.translations.find((t) => t.language === 'en')?.text ||
    '';

  const hiTrans =
    verse.translations.find((t) => t.language === 'hi')?.text || '';

  const wordPreview = verse.word_meanings
    .split(';')
    .slice(0, 4)
    .map((s) => s.trim())
    .filter(Boolean)
    .join('; ');

  if (preferredLang === 'hi' && hiTrans) {
    return {
      language: 'hi',
      isEditorialGuide: true,
      whatKrishnaSays: `अध्याय ${verse.chapter_number}, श्लोक ${verse.verse_number} में यह संवाद जीवन के कर्तव्य और स्पष्टता को दर्शाता है।`,
      meaning: hiTrans,
      whyItMatters: 'यह श्लोक हमें सिखाता है कि कठिन परिस्थितियों में भी विवेक, धैर्य और संतुलन कैसे बनाए रखें।',
      everydayApplication: 'इस श्लोक के मुख्य भाव को आज के अपने व्यवहार और निर्णयों में शांति से उतारने का प्रयास करें।',
      practicalExample: 'किसी चुनौतीपूर्ण क्षण में रुककर इस श्लोक के मूल संदेश को याद करें और शांत प्रतिक्रिया चुनें।',
      keyTakeaway: hiTrans.split('।')[0] + '।',
    };
  }

  const conciseSentence = enTrans.split(/(?<=[.!?])\s+/)[0] || enTrans;

  return {
    language: 'en',
    isEditorialGuide: true,
    whatKrishnaSays: `In Chapter ${verse.chapter_number}, Verse ${verse.verse_number}, the dialogue highlights clarity of thought and purposeful living.`,
    meaning: enTrans || 'Explore the verified translation above alongside the Sanskrit word-by-word breakdown.',
    whyItMatters: wordPreview
      ? `Key Sanskrit terms in this verse (${wordPreview}) anchor its philosophical context.`
      : 'Every verse in the Gita contributes to a cohesive vision of inner balance and ethical action.',
    everydayApplication: 'Reflect on this teaching for a minute today and notice how it applies to a current responsibility or relationship.',
    practicalExample: 'Pause before reacting in a stressful moment today, and bring this verse’s perspective into your response.',
    keyTakeaway: conciseSentence,
  };
}

export function getVerseOfTheDay(): { chapter: number; verse: number } {
  const featured = [
    { chapter: 2, verse: 47 },
    { chapter: 2, verse: 48 },
    { chapter: 2, verse: 20 },
    { chapter: 2, verse: 70 },
    { chapter: 6, verse: 5 },
    { chapter: 6, verse: 35 },
    { chapter: 9, verse: 26 },
    { chapter: 12, verse: 13 },
    { chapter: 18, verse: 66 },
    { chapter: 4, verse: 7 },
    { chapter: 3, verse: 21 },
  ];
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
  );
  return featured[dayOfYear % featured.length];
}
