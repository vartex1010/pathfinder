import { useState } from "react";
import {
  interestQuestions,
  aptitudeQuestions,
  ratingLabels,
  calculateScores,
} from "./data/questions";
import { getTopCareers, careers } from "./data/careers";
import { careerDetails } from "./data/careerDetails";

// ---------- Text (English + Marathi) ----------
const ui = {
  en: {
    part1: "Part 1 of 2 · Your Interests",
    part2: "Part 2 of 2 · Your Skills",
    rateHint: "How much would you enjoy this?",
    counter: (i, n) => `Question ${i} of ${n}`,
    back: "← Back",
    exit: "Exit test",
    resultTitle: "Your Results",
    resultSub: "Your top career matches",
    match: "match",
    profileTitle: "Your Profile",
    retake: "Retake test",
    home: "Home",
    viewDetails: "View details →",
    download: "Download result (PDF)",
    printTitle: "PathFinder · Career Guidance Result",
    printHint: "In the print window, choose \"Save as PDF\" as the printer.",
    backResults: "← Back to results",
    aboutTitle: "About this career",
    skillsTitle: "Key skills",
    roadmapTitle: "Your roadmap",
    examsTitle: "Exams & entry",
    salaryTitle: "Approx. starting salary",
    disclaimer:
      "Salary figures are rough estimates. Exams and rules can change, so please confirm on the official websites.",
    reason: (a, b) =>
      `Why: You are strong in ${a.name} (${a.value}%) and ${b.name} (${b.value}%).`,
  },
  mr: {
    part1: "भाग 1 / 2 · तुमच्या आवडी",
    part2: "भाग 2 / 2 · तुमची कौशल्ये",
    rateHint: "हे करायला तुम्हाला किती आवडेल?",
    counter: (i, n) => `प्रश्न ${i} / ${n}`,
    back: "← मागे",
    exit: "टेस्ट सोडा",
    resultTitle: "तुमचा निकाल",
    resultSub: "तुमचे टॉप करिअर मॅच",
    match: "मॅच",
    profileTitle: "तुमची प्रोफाइल",
    retake: "टेस्ट पुन्हा द्या",
    home: "होम",
    viewDetails: "सविस्तर माहिती →",
    download: "निकाल डाउनलोड करा (PDF)",
    printTitle: "PathFinder · करिअर मार्गदर्शन निकाल",
    printHint: "प्रिंट विंडोमध्ये प्रिंटर म्हणून \"Save as PDF\" निवडा.",
    backResults: "← निकालाकडे परत",
    aboutTitle: "या करिअरबद्दल",
    skillsTitle: "महत्त्वाची कौशल्ये",
    roadmapTitle: "तुमचा रोडमॅप",
    examsTitle: "परीक्षा आणि प्रवेश",
    salaryTitle: "सुरुवातीचा अंदाजे पगार",
    disclaimer:
      "पगाराचे आकडे अंदाजे आहेत. परीक्षा आणि नियम बदलू शकतात, म्हणून अधिकृत वेबसाइटवर खात्री करा.",
    reason: (a, b) =>
      `कारण: ${a.name} (${a.value}%) आणि ${b.name} (${b.value}%) मध्ये तुम्ही मजबूत आहात.`,
  },
};

const dimNames = {
  en: {
    R: "Hands-on (Realistic)",
    I: "Investigative",
    A: "Artistic",
    S: "Social",
    E: "Enterprising",
    C: "Organised",
    logical: "Logical",
    numerical: "Numerical",
    verbal: "Verbal",
    technical: "Technical",
  },
  mr: {
    R: "प्रत्यक्ष कृती",
    I: "संशोधक वृत्ती",
    A: "कलात्मक",
    S: "सामाजिक",
    E: "उद्यमशील",
    C: "व्यवस्थित",
    logical: "तर्कशक्ती",
    numerical: "गणित",
    verbal: "भाषा",
    technical: "तांत्रिक",
  },
};

// All 38 questions in one list: interest first, then aptitude
const allQuestions = [
  ...interestQuestions.map((q) => ({ ...q, kind: "interest" })),
  ...aptitudeQuestions.map((q) => ({ ...q, kind: "aptitude" })),
];

// ---------- TEST PAGE ----------
export function Test({ lang, onFinish, onExit }) {
  const t = ui[lang];
  const total = allQuestions.length;

  const [index, setIndex] = useState(0);
  const [interestAnswers, setInterestAnswers] = useState({});
  const [aptitudeAnswers, setAptitudeAnswers] = useState({});

  const q = allQuestions[index];
  const progress = Math.round((index / total) * 100);
  const selected =
    q.kind === "interest" ? interestAnswers[q.id] : aptitudeAnswers[q.id];

  const answer = (value) => {
    const newInterest =
      q.kind === "interest" ? { ...interestAnswers, [q.id]: value } : interestAnswers;
    const newAptitude =
      q.kind === "aptitude" ? { ...aptitudeAnswers, [q.id]: value } : aptitudeAnswers;

    setInterestAnswers(newInterest);
    setAptitudeAnswers(newAptitude);

    if (index === total - 1) {
      onFinish(calculateScores(newInterest, newAptitude));
    } else {
      setIndex(index + 1);
    }
  };

  return (
    <div className="test-wrap">
      <div className="test-top">
        <span className="part-label">
          {q.kind === "interest" ? t.part1 : t.part2}
        </span>
        <span>{t.counter(index + 1, total)}</span>
      </div>

      <div className="progress">
        <div className="progress-bar" style={{ width: progress + "%" }} />
      </div>

      <div className="q-card">
        {q.kind === "interest" ? (
          <>
            <p className="q-hint">{t.rateHint}</p>
            <h2 className="q-text">{q[lang]}</h2>
            <div className="rating-row">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  className={"rating-btn" + (selected === n ? " selected" : "")}
                  onClick={() => answer(n)}
                >
                  <span className="num">{n}</span>
                  <span className="lbl">{ratingLabels[lang][n - 1]}</span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <h2 className="q-text">{q[lang]}</h2>
            <div className="options">
              {q.options[lang].map((opt, i) => (
                <button
                  key={i}
                  className={"option-btn" + (selected === i ? " selected" : "")}
                  onClick={() => answer(i)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="nav-row">
        <button
          className="btn-secondary"
          disabled={index === 0}
          onClick={() => setIndex(index - 1)}
        >
          {t.back}
        </button>
        <button className="btn-secondary" onClick={onExit}>
          {t.exit}
        </button>
      </div>
    </div>
  );
}

// ---------- RESULT PAGE ----------
export function Result({ lang, scores, onRetake, onHome, onViewCareer }) {
  const t = ui[lang];
  const top = getTopCareers(scores, 3);
  const medals = ["🥇", "🥈", "🥉"];

  // Explain a match: the 2 dimensions where this student scores best for this career
  const reasonFor = (career) => {
    const keys = Object.keys(career.weights)
      .sort((a, b) => scores[b] * career.weights[b] - scores[a] * career.weights[a])
      .slice(0, 2);
    const [a, b] = keys.map((k) => ({ name: dimNames[lang][k], value: scores[k] }));
    return t.reason(a, b);
  };

  return (
    <div className="result-wrap">
      <div className="print-only">
        {t.printTitle} · {new Date().toLocaleDateString()}
      </div>
      <div className="result-head">
        <h2>
          <span className="gradient-text">{t.resultTitle}</span> 🎉
        </h2>
        <p>{t.resultSub}</p>
      </div>

      {top.map((c, i) => (
        <div key={c.id} className={"career-card" + (i === 0 ? " first" : "")}>
          <div className="career-top">
            <div>
              <h3 className="career-name">
                {medals[i]} {lang === "mr" ? c.nameMr : c.name}
              </h3>
              <span className="career-field">{lang === "mr" ? c.fieldMr : c.field}</span>
            </div>
            <div className="career-percent gradient-text">
              {c.match}% <small style={{ fontSize: "0.9rem" }}>{t.match}</small>
            </div>
          </div>
          <div className="match-bar">
            <div className="match-fill" style={{ width: c.match + "%" }} />
          </div>
          <p className="career-reason">{reasonFor(c)}</p>
          <button className="detail-btn" onClick={() => onViewCareer(c.id)}>
            {t.viewDetails}
          </button>
        </div>
      ))}

      <div className="profile-box">
        <h3>{t.profileTitle}</h3>
        {Object.keys(dimNames.en).map((k) => (
          <div className="score-row" key={k}>
            <span>{dimNames[lang][k]}</span>
            <div className="match-bar">
              <div className="match-fill" style={{ width: scores[k] + "%" }} />
            </div>
            <span className="score-value">{scores[k]}%</span>
          </div>
        ))}
      </div>

      <div className="result-actions">
        <button className="cta" onClick={() => window.print()}>
          📄 {t.download}
        </button>
        <button className="btn-secondary big" onClick={onRetake}>
          {t.retake}
        </button>
        <button className="btn-secondary big" onClick={onHome}>
          {t.home}
        </button>
      </div>
      <p className="disclaimer">{t.printHint}</p>
    </div>
  );
}

// ---------- CAREER DETAIL PAGE ----------
export function CareerDetail({ lang, careerId, onBack }) {
  const t = ui[lang];
  const career = careers.find((c) => c.id === careerId);
  const d = careerDetails[careerId];
  if (!career || !d) return null;

  return (
    <div className="detail-wrap">
      <button className="btn-secondary" onClick={onBack}>
        {t.backResults}
      </button>

      <div className="detail-head">
        <span className="career-field">{lang === "mr" ? career.fieldMr : career.field}</span>
        <h2>
          <span className="gradient-text">{lang === "mr" ? career.nameMr : career.name}</span>
        </h2>
      </div>

      <div className="detail-box">
        <h3>{t.aboutTitle}</h3>
        <p>{d.about[lang]}</p>
      </div>

      <div className="detail-box">
        <h3>{t.skillsTitle}</h3>
        <div className="chips">
          {d.skills[lang].map((s) => (
            <span className="chip" key={s}>{s}</span>
          ))}
        </div>
      </div>

      <div className="detail-box">
        <h3>{t.roadmapTitle}</h3>
        <div className="timeline">
          {d.roadmap[lang].map((step, i) => (
            <div className="timeline-item" key={i}>
              <div className="timeline-num">{i + 1}</div>
              <p>{step}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="detail-box">
        <h3>{t.examsTitle}</h3>
        <div className="chips">
          {d.exams[lang].map((e) => (
            <span className="chip chip-exam" key={e}>{e}</span>
          ))}
        </div>
      </div>

      <div className="detail-box">
        <h3>{t.salaryTitle}</h3>
        <p className="salary-text">{d.salary[lang]}</p>
      </div>

      <p className="disclaimer">{t.disclaimer}</p>

      <div className="result-actions">
        <button className="btn-secondary" onClick={onBack}>
          {t.backResults}
        </button>
      </div>
    </div>
  );
}
