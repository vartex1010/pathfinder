// PathFinder - Career data
// Keys: R I A S E C = interest types (RIASEC)
//       logical, numerical, verbal, technical = aptitude skills
// Weight scale: 1 (little important) to 3 (very important)

export const careers = [
  {
    id: "software-engineer",
    name: "Software Engineer / Developer",
    field: "IT & Technology",
    nameMr: "सॉफ्टवेअर इंजिनिअर / डेव्हलपर",
    fieldMr: "आयटी आणि तंत्रज्ञान",
    weights: { I: 3, R: 1, C: 1, logical: 3, numerical: 2, technical: 3 },
  },
  {
    id: "data-analyst",
    name: "Data Analyst / Data Scientist",
    field: "IT & Technology",
    nameMr: "डेटा ॲनालिस्ट / डेटा सायंटिस्ट",
    fieldMr: "आयटी आणि तंत्रज्ञान",
    weights: { I: 3, C: 2, logical: 3, numerical: 3, technical: 2 },
  },
  {
    id: "mechanical-engineer",
    name: "Mechanical / Civil Engineer",
    field: "Engineering",
    nameMr: "मेकॅनिकल / सिव्हिल इंजिनिअर",
    fieldMr: "अभियांत्रिकी",
    weights: { R: 3, I: 2, logical: 2, numerical: 3, technical: 3 },
  },
  {
    id: "doctor",
    name: "Doctor / Medical Professional",
    field: "Medical & Health",
    nameMr: "डॉक्टर / वैद्यकीय व्यावसायिक",
    fieldMr: "वैद्यकीय आणि आरोग्य",
    weights: { I: 3, S: 3, logical: 2, verbal: 2, numerical: 1 },
  },
  {
    id: "teacher",
    name: "Teacher / Professor",
    field: "Education",
    nameMr: "शिक्षक / प्राध्यापक",
    fieldMr: "शिक्षण",
    weights: { S: 3, A: 1, verbal: 3, logical: 1 },
  },
  {
    id: "ca-accountant",
    name: "CA / Accountant",
    field: "Commerce & Finance",
    nameMr: "सीए / अकाउंटंट",
    fieldMr: "वाणिज्य आणि वित्त",
    weights: { C: 3, E: 1, numerical: 3, logical: 2, verbal: 1 },
  },
  {
    id: "business-manager",
    name: "Business / Entrepreneur / Manager",
    field: "Business",
    nameMr: "व्यवसाय / उद्योजक / मॅनेजर",
    fieldMr: "व्यवसाय",
    weights: { E: 3, S: 2, verbal: 3, logical: 2, numerical: 1 },
  },
  {
    id: "designer",
    name: "Graphic / UI-UX / Fashion Designer",
    field: "Arts & Design",
    nameMr: "ग्राफिक / UI-UX / फॅशन डिझायनर",
    fieldMr: "कला आणि डिझाइन",
    weights: { A: 3, I: 1, E: 1, verbal: 1, technical: 2 },
  },
  {
    id: "lawyer",
    name: "Lawyer / Civil Services (IAS, MPSC)",
    field: "Law & Government",
    nameMr: "वकील / नागरी सेवा (IAS, MPSC)",
    fieldMr: "कायदा आणि शासकीय सेवा",
    weights: { E: 2, S: 2, I: 1, verbal: 3, logical: 3 },
  },
  {
    id: "defence",
    name: "Defence / Police / Armed Forces",
    field: "Defence & Security",
    nameMr: "संरक्षण / पोलीस / सशस्त्र दले",
    fieldMr: "संरक्षण आणि सुरक्षा",
    weights: { R: 3, E: 2, S: 1, logical: 1, technical: 1 },
  },
  {
    id: "agriculture",
    name: "Agriculture / Agri-Business",
    field: "Agriculture",
    nameMr: "शेती / कृषी-व्यवसाय",
    fieldMr: "शेती",
    weights: { R: 3, I: 2, E: 1, technical: 2, numerical: 1 },
  },
  {
    id: "journalist",
    name: "Journalist / Content Creator / Writer",
    field: "Media & Communication",
    nameMr: "पत्रकार / कंटेंट क्रिएटर / लेखक",
    fieldMr: "माध्यम आणि संवाद",
    weights: { A: 3, S: 1, E: 1, verbal: 3, logical: 1 },
  },

  {
    id: "nurse-paramedical",
    name: "Nurse / Paramedical Professional",
    field: "Medical & Health",
    nameMr: "नर्स / पॅरामेडिकल व्यावसायिक",
    fieldMr: "वैद्यकीय आणि आरोग्य",
    weights: { S: 3, I: 1, R: 1, verbal: 2, logical: 1, technical: 1 },
  },
  {
    id: "pharmacist",
    name: "Pharmacist",
    field: "Medical & Health",
    nameMr: "फार्मासिस्ट",
    fieldMr: "वैद्यकीय आणि आरोग्य",
    weights: { I: 2, C: 2, S: 1, logical: 2, numerical: 1, technical: 1 },
  },
  {
    id: "electrician-technician",
    name: "Electrician / ITI Technician",
    field: "Skilled Trades",
    nameMr: "इलेक्ट्रिशियन / ITI टेक्निशियन",
    fieldMr: "कौशल्य आधारित व्यवसाय",
    weights: { R: 3, C: 1, technical: 3, logical: 1, numerical: 1 },
  },
  {
    id: "electrical-engineer",
    name: "Electrical / Electronics Engineer",
    field: "Engineering",
    nameMr: "इलेक्ट्रिकल / इलेक्ट्रॉनिक्स इंजिनिअर",
    fieldMr: "अभियांत्रिकी",
    weights: { R: 2, I: 2, logical: 3, numerical: 3, technical: 3 },
  },
  {
    id: "architect",
    name: "Architect",
    field: "Architecture & Design",
    nameMr: "आर्किटेक्ट",
    fieldMr: "आर्किटेक्चर आणि डिझाइन",
    weights: { A: 3, R: 1, I: 1, logical: 2, numerical: 1, technical: 2 },
  },
  {
    id: "hotel-hospitality",
    name: "Hotel Management / Chef / Hospitality",
    field: "Hospitality",
    nameMr: "हॉटेल मॅनेजमेंट / शेफ / आतिथ्य",
    fieldMr: "आतिथ्य सेवा",
    weights: { S: 3, E: 2, A: 1, verbal: 2, logical: 1 },
  },
  {
    id: "banking-finance",
    name: "Banking & Finance Professional",
    field: "Commerce & Finance",
    nameMr: "बँकिंग आणि फायनान्स व्यावसायिक",
    fieldMr: "वाणिज्य आणि वित्त",
    weights: { C: 3, E: 1, numerical: 3, logical: 2, verbal: 1 },
  },
  {
    id: "digital-marketer",
    name: "Digital Marketer / Social Media Expert",
    field: "Media & Marketing",
    nameMr: "डिजिटल मार्केटर / सोशल मीडिया तज्ज्ञ",
    fieldMr: "माध्यम आणि मार्केटिंग",
    weights: { E: 2, A: 2, verbal: 3, technical: 1, logical: 1 },
  },
  {
    id: "psychologist",
    name: "Psychologist / Counsellor",
    field: "Psychology & Counselling",
    nameMr: "मानसशास्त्रज्ञ / समुपदेशक",
    fieldMr: "मानसशास्त्र आणि समुपदेशन",
    weights: { S: 3, I: 2, verbal: 3, logical: 1 },
  },
  {
    id: "scientist",
    name: "Scientist / Researcher",
    field: "Science & Research",
    nameMr: "शास्त्रज्ञ / संशोधक",
    fieldMr: "विज्ञान आणि संशोधन",
    weights: { I: 3, logical: 3, numerical: 2, technical: 1, verbal: 1 },
  },
  {
    id: "social-worker",
    name: "Social Worker / NGO Professional",
    field: "Social Service",
    nameMr: "समाजसेवक / NGO व्यावसायिक",
    fieldMr: "समाजसेवा",
    weights: { S: 3, E: 1, verbal: 2, logical: 1 },
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity / Network Engineer",
    field: "IT & Technology",
    nameMr: "सायबर सिक्युरिटी / नेटवर्क इंजिनिअर",
    fieldMr: "आयटी आणि तंत्रज्ञान",
    weights: { I: 2, R: 1, C: 1, logical: 3, numerical: 1, technical: 3 },
  },
];

// Matching logic: returns 0-100 % match for one career
// Interest scores (R I A S E C) start at 20 (lowest possible rating),
// so we stretch them to a true 0-100 scale before matching.
const INTEREST_KEYS = ["R", "I", "A", "S", "E", "C"];

export function matchScore(userScores, career) {
  let total = 0;
  let maxTotal = 0;
  for (const key in career.weights) {
    let value = userScores[key] ?? 0;
    if (INTEREST_KEYS.includes(key)) {
      value = Math.max(0, ((value - 20) / 80) * 100);
    }
    total += value * career.weights[key];
    maxTotal += 100 * career.weights[key];
  }
  return Math.round((total / maxTotal) * 100);
}

// Returns top N careers sorted by match %
export function getTopCareers(userScores, n = 3) {
  return careers
    .map((c) => ({ ...c, match: matchScore(userScores, c) }))
    .sort((a, b) => b.match - a.match)
    .slice(0, n);
}
