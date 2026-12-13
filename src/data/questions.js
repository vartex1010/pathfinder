// PathFinder - Test questions (English + Marathi) and scoring
// Part 1: Interest (RIASEC) -> 12 questions (2 per type), rating 1 to 5
// Part 2: Aptitude -> 4 MCQs (1 per skill)

export const ratingLabels = {
  en: ["Strongly dislike", "Dislike", "Neutral", "Like", "Strongly like"],
  mr: ["अजिबात आवडत नाही", "आवडत नाही", "सामान्य", "आवडते", "खूप आवडते"],
};

// ---------- PART 1: INTEREST ----------
export const interestQuestions = [
  { id: "i1", type: "R", en: "Repairing machines or fixing things with my hands", mr: "यंत्रे दुरुस्त करणे किंवा हाताने वस्तू ठीक करणे" },
  { id: "i4", type: "I", en: "Finding out why and how things work", mr: "गोष्टी कशा आणि का चालतात हे शोधणे" },
  { id: "i7", type: "A", en: "Drawing, designing or making creative things", mr: "चित्र काढणे, डिझाइन करणे किंवा सर्जनशील गोष्टी बनवणे" },
  { id: "i10", type: "S", en: "Helping people solve their problems", mr: "लोकांच्या अडचणी सोडवायला मदत करणे" },
  { id: "i13", type: "E", en: "Leading a group or a team", mr: "एखाद्या गटाचे किंवा टीमचे नेतृत्व करणे" },
  { id: "i16", type: "C", en: "Keeping records, files and data neat and organised", mr: "नोंदी, फाईल्स आणि डेटा व्यवस्थित ठेवणे" },
  { id: "i2", type: "R", en: "Working outdoors with tools, plants or vehicles", mr: "साधने, झाडे किंवा वाहनांसोबत बाहेर काम करणे" },
  { id: "i5", type: "I", en: "Solving puzzles and tricky problems", mr: "कोडी आणि अवघड समस्या सोडवणे" },
  { id: "i8", type: "A", en: "Writing stories or poems, or making videos", mr: "कथा, कविता लिहिणे किंवा व्हिडिओ बनवणे" },
  { id: "i11", type: "S", en: "Teaching or explaining things to others", mr: "इतरांना शिकवणे किंवा समजावून सांगणे" },
  { id: "i14", type: "E", en: "Starting my own business or selling ideas", mr: "स्वतःचा व्यवसाय सुरू करणे किंवा कल्पना विकणे" },
  { id: "i17", type: "C", en: "Working with numbers, accounts and budgets", mr: "आकडे, हिशोब आणि बजेटसोबत काम करणे" },
];

// ---------- PART 2: APTITUDE ----------
// answer = index (0-3) of the correct option
export const aptitudeQuestions = [
  {
    id: "a1", skill: "logical",
    en: "Find the next number: 2, 6, 12, 20, 30, ?",
    mr: "पुढची संख्या शोधा: 2, 6, 12, 20, 30, ?",
    options: { en: ["40", "42", "44", "36"], mr: ["40", "42", "44", "36"] },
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
    id: "a14", skill: "verbal",
    en: "Doctor : Hospital :: Teacher : ?",
    mr: "डॉक्टर : रुग्णालय :: शिक्षक : ?",
    options: { en: ["Market", "School", "Court", "Farm"], mr: ["बाजार", "शाळा", "न्यायालय", "शेत"] },
    answer: 1,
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
];

// ---------- SCORING ----------
// interestAnswers: { i1: 4, i4: 5, ... }   (rating 1-5)
// aptitudeAnswers: { a1: 1, a9: 1, ... }   (selected option index 0-3)
// Returns: { R, I, A, S, E, C, logical, numerical, verbal, technical } each 0-100
export function calculateScores(interestAnswers, aptitudeAnswers) {
  const scores = {
    R: 0, I: 0, A: 0, S: 0, E: 0, C: 0,
    logical: 0, numerical: 0, verbal: 0, technical: 0,
  };
  const count = { ...scores }; // how many questions per dimension

  // Interest: each question max rating 5
  for (const q of interestQuestions) {
    scores[q.type] += interestAnswers[q.id] ?? 0;
    count[q.type] += 1;
  }
  for (const t of ["R", "I", "A", "S", "E", "C"]) {
    scores[t] = count[t] ? Math.round((scores[t] / (5 * count[t])) * 100) : 0;
  }

  // Aptitude: share of correct answers per skill
  for (const q of aptitudeQuestions) {
    if (aptitudeAnswers[q.id] === q.answer) scores[q.skill] += 1;
    count[q.skill] += 1;
  }
  for (const s of ["logical", "numerical", "verbal", "technical"]) {
    scores[s] = count[s] ? Math.round((scores[s] / count[s]) * 100) : 0;
  }

  return scores;
}
