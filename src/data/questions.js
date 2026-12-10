// PathFinder - Test questions (English + Marathi) and scoring
// Part 1: Interest (RIASEC) -> 18 questions, rating 1 to 5
// Part 2: Aptitude -> 20 MCQs, 4 skills x 5 questions

export const ratingLabels = {
  en: ["Strongly dislike", "Dislike", "Neutral", "Like", "Strongly like"],
  mr: ["अजिबात आवडत नाही", "आवडत नाही", "सामान्य", "आवडते", "खूप आवडते"],
};

// ---------- PART 1: INTEREST ----------
export const interestQuestions = [
  // R - Realistic
  { id: "i1", type: "R", en: "Repairing machines or fixing things with my hands", mr: "यंत्रे दुरुस्त करणे किंवा हाताने वस्तू ठीक करणे" },
  { id: "i2", type: "R", en: "Working outdoors with tools, plants or vehicles", mr: "साधने, झाडे किंवा वाहनांसोबत बाहेर काम करणे" },
  { id: "i3", type: "R", en: "Building something real, like a model or furniture", mr: "मॉडेल किंवा फर्निचरसारखी एखादी वस्तू स्वतः बनवणे" },

  // I - Investigative
  { id: "i4", type: "I", en: "Finding out why and how things work", mr: "गोष्टी कशा आणि का चालतात हे शोधणे" },
  { id: "i5", type: "I", en: "Solving puzzles and tricky problems", mr: "कोडी आणि अवघड समस्या सोडवणे" },
  { id: "i6", type: "I", en: "Reading about science, research or new discoveries", mr: "विज्ञान, संशोधन किंवा नवीन शोधांबद्दल वाचणे" },

  // A - Artistic
  { id: "i7", type: "A", en: "Drawing, designing or making creative things", mr: "चित्र काढणे, डिझाइन करणे किंवा सर्जनशील गोष्टी बनवणे" },
  { id: "i8", type: "A", en: "Writing stories or poems, or making videos", mr: "कथा, कविता लिहिणे किंवा व्हिडिओ बनवणे" },
  { id: "i9", type: "A", en: "Coming up with new and original ideas", mr: "नवीन आणि वेगळ्या कल्पना सुचवणे" },

  // S - Social
  { id: "i10", type: "S", en: "Helping people solve their problems", mr: "लोकांच्या अडचणी सोडवायला मदत करणे" },
  { id: "i11", type: "S", en: "Teaching or explaining things to others", mr: "इतरांना शिकवणे किंवा समजावून सांगणे" },
  { id: "i12", type: "S", en: "Working in a team to help the community", mr: "समाजासाठी टीममध्ये काम करणे" },

  // E - Enterprising
  { id: "i13", type: "E", en: "Leading a group or a team", mr: "एखाद्या गटाचे किंवा टीमचे नेतृत्व करणे" },
  { id: "i14", type: "E", en: "Starting my own business or selling ideas", mr: "स्वतःचा व्यवसाय सुरू करणे किंवा कल्पना विकणे" },
  { id: "i15", type: "E", en: "Convincing people and negotiating", mr: "लोकांना पटवून देणे आणि वाटाघाटी करणे" },

  // C - Conventional
  { id: "i16", type: "C", en: "Keeping records, files and data neat and organised", mr: "नोंदी, फाईल्स आणि डेटा व्यवस्थित ठेवणे" },
  { id: "i17", type: "C", en: "Working with numbers, accounts and budgets", mr: "आकडे, हिशोब आणि बजेटसोबत काम करणे" },
  { id: "i18", type: "C", en: "Following clear steps and rules to finish a task", mr: "स्पष्ट पायऱ्या आणि नियम पाळून काम पूर्ण करणे" },
];

// ---------- PART 2: APTITUDE ----------
// answer = index (0-3) of the correct option
export const aptitudeQuestions = [
  // ----- Logical -----
  {
    id: "a1", skill: "logical",
    en: "Find the next number: 2, 6, 12, 20, 30, ?",
    mr: "पुढची संख्या शोधा: 2, 6, 12, 20, 30, ?",
    options: { en: ["40", "42", "44", "36"], mr: ["40", "42", "44", "36"] },
    answer: 1,
  },
  {
    id: "a2", skill: "logical",
    en: "If A is greater than B, and B is greater than C, which is true?",
    mr: "जर A हा B पेक्षा मोठा आणि B हा C पेक्षा मोठा असेल, तर कोणते विधान बरोबर आहे?",
    options: {
      en: ["C is greater than A", "A is greater than C", "A is equal to C", "Cannot say"],
      mr: ["C हा A पेक्षा मोठा", "A हा C पेक्षा मोठा", "A आणि C समान", "सांगता येत नाही"],
    },
    answer: 1,
  },
  {
    id: "a3", skill: "logical",
    en: "Which one is the odd one out?",
    mr: "वेगळा पर्याय कोणता?",
    options: {
      en: ["Apple", "Mango", "Potato", "Banana"],
      mr: ["सफरचंद", "आंबा", "बटाटा", "केळे"],
    },
    answer: 2,
  },
  {
    id: "a4", skill: "logical",
    en: "Find the next letter: A, C, E, G, ?",
    mr: "पुढचे अक्षर शोधा: A, C, E, G, ?",
    options: { en: ["H", "I", "J", "K"], mr: ["H", "I", "J", "K"] },
    answer: 1,
  },
  {
    id: "a5", skill: "logical",
    en: "Ravi walks 5 km east and then 5 km back west. How far is he from the start?",
    mr: "रवी 5 किमी पूर्वेला चालतो आणि मग 5 किमी पश्चिमेला परत येतो. तो सुरुवातीपासून किती दूर आहे?",
    options: { en: ["10 km", "5 km", "0 km", "2.5 km"], mr: ["10 किमी", "5 किमी", "0 किमी", "2.5 किमी"] },
    answer: 2,
  },

  // ----- Numerical -----
  {
    id: "a6", skill: "numerical",
    en: "What is 15% of 200?",
    mr: "200 चे 15% किती?",
    options: { en: ["20", "25", "30", "35"], mr: ["20", "25", "30", "35"] },
    answer: 2,
  },
  {
    id: "a7", skill: "numerical",
    en: "A bus runs at 60 km/h. How far does it go in 3 hours?",
    mr: "एक बस 60 किमी/तास वेगाने धावते. ती 3 तासांत किती अंतर जाईल?",
    options: { en: ["120 km", "160 km", "180 km", "200 km"], mr: ["120 किमी", "160 किमी", "180 किमी", "200 किमी"] },
    answer: 2,
  },
  {
    id: "a8", skill: "numerical",
    en: "5 pens cost Rs. 50. What is the cost of 8 pens?",
    mr: "5 पेनची किंमत ₹50 आहे. 8 पेनची किंमत किती?",
    options: { en: ["Rs. 70", "Rs. 80", "Rs. 90", "Rs. 100"], mr: ["₹70", "₹80", "₹90", "₹100"] },
    answer: 1,
  },
  {
    id: "a9", skill: "numerical",
    en: "A shirt costs Rs. 800. After a 10% discount, what is the price?",
    mr: "एका शर्टची किंमत ₹800 आहे. 10% सवलतीनंतर किंमत किती?",
    options: { en: ["Rs. 700", "Rs. 720", "Rs. 740", "Rs. 760"], mr: ["₹700", "₹720", "₹740", "₹760"] },
    answer: 1,
  },
  {
    id: "a10", skill: "numerical",
    en: "What is the average of 10, 20, 30, 40, 50?",
    mr: "10, 20, 30, 40, 50 यांची सरासरी किती?",
    options: { en: ["25", "30", "35", "40"], mr: ["25", "30", "35", "40"] },
    answer: 1,
  },

  // ----- Verbal -----
  {
    id: "a11", skill: "verbal",
    en: "Choose the synonym (same meaning) of 'Rapid'.",
    mr: "'Rapid' या शब्दाचा समानार्थी शब्द निवडा.",
    options: { en: ["Slow", "Quick", "Weak", "Heavy"], mr: ["Slow", "Quick", "Weak", "Heavy"] },
    answer: 1,
  },
  {
    id: "a12", skill: "verbal",
    en: "Choose the antonym (opposite) of 'Ancient'.",
    mr: "'Ancient' या शब्दाचा विरुद्धार्थी शब्द निवडा.",
    options: { en: ["Old", "Modern", "Huge", "Dull"], mr: ["Old", "Modern", "Huge", "Dull"] },
    answer: 1,
  },
  {
    id: "a13", skill: "verbal",
    en: "Fill in the blank: She ___ to school every day.",
    mr: "रिकाम्या जागी योग्य शब्द: She ___ to school every day.",
    options: { en: ["go", "goes", "going", "gone"], mr: ["go", "goes", "going", "gone"] },
    answer: 1,
  },
  {
    id: "a14", skill: "verbal",
    en: "Doctor : Hospital :: Teacher : ?",
    mr: "डॉक्टर : रुग्णालय :: शिक्षक : ?",
    options: { en: ["Market", "School", "Court", "Farm"], mr: ["बाजार", "शाळा", "न्यायालय", "शेत"] },
    answer: 1,
  },
  {
    id: "a15", skill: "verbal",
    en: "What does 'Honest' mean?",
    mr: "'Honest' चा अर्थ काय?",
    options: {
      en: ["Truthful", "Lazy", "Angry", "Rich"],
      mr: ["प्रामाणिक (Truthful)", "आळशी (Lazy)", "रागीट (Angry)", "श्रीमंत (Rich)"],
    },
    answer: 0,
  },

  // ----- Technical -----
  {
    id: "a16", skill: "technical",
    en: "Which of these is an input device?",
    mr: "यापैकी इनपुट डिव्हाइस कोणते?",
    options: {
      en: ["Monitor", "Printer", "Keyboard", "Speaker"],
      mr: ["मॉनिटर", "प्रिंटर", "कीबोर्ड", "स्पीकर"],
    },
    answer: 2,
  },
  {
    id: "a17", skill: "technical",
    en: "Which part is called the 'brain' of the computer?",
    mr: "संगणकाचा 'मेंदू' कोणत्या भागाला म्हणतात?",
    options: { en: ["CPU", "Mouse", "RAM stick", "Cable"], mr: ["CPU", "माउस", "RAM स्टिक", "केबल"] },
    answer: 0,
  },
  {
    id: "a18", skill: "technical",
    en: "What are gears mainly used for?",
    mr: "गिअर्स (गियर) प्रामुख्याने कशासाठी वापरतात?",
    options: {
      en: ["Storing water", "Transmitting motion and power", "Producing light", "Measuring heat"],
      mr: ["पाणी साठवण्यासाठी", "गती आणि शक्ती पोहोचवण्यासाठी", "प्रकाश निर्माण करण्यासाठी", "उष्णता मोजण्यासाठी"],
    },
    answer: 1,
  },
  {
    id: "a19", skill: "technical",
    en: "Which device protects a circuit from electrical overload?",
    mr: "विजेच्या ओव्हरलोडपासून सर्किटचे संरक्षण कोणते करते?",
    options: { en: ["Fuse", "Bulb", "Switch", "Wire"], mr: ["फ्यूज", "बल्ब", "स्विच", "वायर"] },
    answer: 0,
  },
  {
    id: "a20", skill: "technical",
    en: "What does 'WWW' stand for?",
    mr: "'WWW' चा फुल फॉर्म काय?",
    options: {
      en: ["World Wide Web", "Web World Wide", "Wide World Web", "World Web Wide"],
      mr: ["World Wide Web", "Web World Wide", "Wide World Web", "World Web Wide"],
    },
    answer: 0,
  },
];

// ---------- SCORING ----------
// interestAnswers: { i1: 4, i2: 5, ... }   (rating 1-5)
// aptitudeAnswers: { a1: 1, a2: 1, ... }   (selected option index 0-3)
// Returns: { R, I, A, S, E, C, logical, numerical, verbal, technical } each 0-100
export function calculateScores(interestAnswers, aptitudeAnswers) {
  const scores = {
    R: 0, I: 0, A: 0, S: 0, E: 0, C: 0,
    logical: 0, numerical: 0, verbal: 0, technical: 0,
  };

  // Interest: 3 questions per type, max rating 5 -> max total 15
  for (const q of interestQuestions) {
    scores[q.type] += interestAnswers[q.id] ?? 0;
  }
  for (const t of ["R", "I", "A", "S", "E", "C"]) {
    scores[t] = Math.round((scores[t] / 15) * 100);
  }

  // Aptitude: 5 questions per skill
  for (const q of aptitudeQuestions) {
    if (aptitudeAnswers[q.id] === q.answer) scores[q.skill] += 1;
  }
  for (const s of ["logical", "numerical", "verbal", "technical"]) {
    scores[s] = Math.round((scores[s] / 5) * 100);
  }

  return scores;
}
