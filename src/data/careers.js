// PathFinder - Career data
// Keys: R I A S E C = interest types (RIASEC)
//       logical, numerical, verbal, technical = aptitude skills
// Weight scale: 1 (little important) to 3 (very important)

export const careers = [
  {
    id: "software-engineer",
    name: "Software Engineer / Developer",
    field: "IT & Technology",
    weights: { I: 3, R: 1, C: 1, logical: 3, numerical: 2, technical: 3 },
  },
  {
    id: "data-analyst",
    name: "Data Analyst / Data Scientist",
    field: "IT & Technology",
    weights: { I: 3, C: 2, logical: 3, numerical: 3, technical: 2 },
  },
  {
    id: "mechanical-engineer",
    name: "Mechanical / Civil Engineer",
    field: "Engineering",
    weights: { R: 3, I: 2, logical: 2, numerical: 3, technical: 3 },
  },
  {
    id: "doctor",
    name: "Doctor / Medical Professional",
    field: "Medical & Health",
    weights: { I: 3, S: 3, logical: 2, verbal: 2, numerical: 1 },
  },
  {
    id: "teacher",
    name: "Teacher / Professor",
    field: "Education",
    weights: { S: 3, A: 1, verbal: 3, logical: 1 },
  },
  {
    id: "ca-accountant",
    name: "CA / Accountant",
    field: "Commerce & Finance",
    weights: { C: 3, E: 1, numerical: 3, logical: 2, verbal: 1 },
  },
  {
    id: "business-manager",
    name: "Business / Entrepreneur / Manager",
    field: "Business",
    weights: { E: 3, S: 2, verbal: 3, logical: 2, numerical: 1 },
  },
  {
    id: "designer",
    name: "Graphic / UI-UX / Fashion Designer",
    field: "Arts & Design",
    weights: { A: 3, I: 1, E: 1, verbal: 1, technical: 2 },
  },
  {
    id: "lawyer",
    name: "Lawyer / Civil Services (IAS, MPSC)",
    field: "Law & Government",
    weights: { E: 2, S: 2, I: 1, verbal: 3, logical: 3 },
  },
  {
    id: "defence",
    name: "Defence / Police / Armed Forces",
    field: "Defence & Security",
    weights: { R: 3, E: 2, S: 1, logical: 1, technical: 1 },
  },
  {
    id: "agriculture",
    name: "Agriculture / Agri-Business",
    field: "Agriculture",
    weights: { R: 3, I: 2, E: 1, technical: 2, numerical: 1 },
  },
  {
    id: "journalist",
    name: "Journalist / Content Creator / Writer",
    field: "Media & Communication",
    weights: { A: 3, S: 1, E: 1, verbal: 3, logical: 1 },
  },
];

// Matching logic: returns 0-100 % match for one career
export function matchScore(userScores, career) {
  let total = 0;
  let maxTotal = 0;
  for (const key in career.weights) {
    total += (userScores[key] ?? 0) * career.weights[key];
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
