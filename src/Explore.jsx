import { useState } from "react";
import { after10 } from "./data/after10";

const ui = {
  en: {
    title: "Explore fields after 10th",
    subtitle: "Every path open to you after 10th: streams, diplomas, ITI and skill courses.",
    search: "Search a field, course or career (e.g. nursing, coding, farming)",
    none: "No match found. Try another word.",
    back: "← Back",
    backList: "← All fields",
    duration: "Duration",
    eligibility: "Eligibility",
    study: "What you study",
    suits: "Best for",
    after: "What next",
    careers: "Career options",
    exams: "Exams and entry",
    view: "View details →",
    cta: "Not sure which one? Take the career test",
    disclaimer: "Admission rules and exams can change by state and year. Please confirm on official websites.",
  },
  mr: {
    title: "10वी नंतरची क्षेत्रे पहा",
    subtitle: "10वी नंतर तुमच्यासाठी खुले असलेले सर्व मार्ग: शाखा, डिप्लोमा, ITI आणि स्किल कोर्सेस.",
    search: "क्षेत्र, कोर्स किंवा करिअर शोधा (उदा. नर्सिंग, कोडिंग, शेती)",
    none: "काही सापडले नाही. दुसरा शब्द वापरून पहा.",
    back: "← मागे",
    backList: "← सर्व क्षेत्रे",
    duration: "कालावधी",
    eligibility: "पात्रता",
    study: "काय शिकाल",
    suits: "कोणासाठी योग्य",
    after: "पुढे काय",
    careers: "करिअर पर्याय",
    exams: "परीक्षा आणि प्रवेश",
    view: "सविस्तर माहिती →",
    cta: "कोणते निवडावे कळत नाही? करिअर टेस्ट द्या",
    disclaimer: "प्रवेश नियम आणि परीक्षा राज्य आणि वर्षानुसार बदलू शकतात. कृपया अधिकृत वेबसाइटवर खात्री करा.",
  },
};

export default function Explore({ lang, onBack, onStartTest }) {
  const t = ui[lang];
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState(null);

  // ---------- DETAIL VIEW ----------
  if (openId) {
    const p = after10.find((x) => x.id === openId);
    return (
      <div className="detail-wrap">
        <button className="btn-secondary" onClick={() => setOpenId(null)}>
          {t.backList}
        </button>

        <div className="detail-head">
          <span className="career-field">
            {p.icon} {p.tagline[lang]}
          </span>
          <h2>
            <span className="gradient-text">{p.name[lang]}</span>
          </h2>
        </div>

        <div className="info-row">
          <div className="detail-box">
            <h3>{t.duration}</h3>
            <p>{p.duration[lang]}</p>
          </div>
          <div className="detail-box">
            <h3>{t.eligibility}</h3>
            <p>{p.eligibility[lang]}</p>
          </div>
        </div>

        <div className="detail-box">
          <h3>{t.suits}</h3>
          <p>{p.suits[lang]}</p>
        </div>

        <div className="detail-box">
          <h3>{t.study}</h3>
          <ul className="plain-list">
            {p.study[lang].map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>

        <div className="detail-box">
          <h3>{t.after}</h3>
          <div className="timeline">
            {p.after[lang].map((s, i) => (
              <div className="timeline-item" key={i}>
                <div className="timeline-num">{i + 1}</div>
                <p>{s}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="detail-box">
          <h3>{t.careers}</h3>
          <div className="chips">
            {p.careers[lang].map((c) => (
              <span className="chip" key={c}>{c}</span>
            ))}
          </div>
        </div>

        <div className="detail-box">
          <h3>{t.exams}</h3>
          <div className="chips">
            {p.exams[lang].map((e) => (
              <span className="chip chip-exam" key={e}>{e}</span>
            ))}
          </div>
        </div>

        <p className="disclaimer">{t.disclaimer}</p>

        <div className="result-actions">
          <button className="btn-secondary" onClick={() => setOpenId(null)}>
            {t.backList}
          </button>
          <button className="cta" onClick={onStartTest}>
            {t.cta}
          </button>
        </div>
      </div>
    );
  }

  // ---------- LIST VIEW ----------
  const q = query.trim().toLowerCase();
  const list = after10.filter((p) => !q || JSON.stringify(p).toLowerCase().includes(q));

  return (
    <div className="explore-wrap">
      <button className="btn-secondary" onClick={onBack}>
        {t.back}
      </button>

      <div className="result-head" style={{ marginTop: 28 }}>
        <h2>
          <span className="gradient-text">{t.title}</span>
        </h2>
        <p>{t.subtitle}</p>
      </div>

      <input
        className="search-input"
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t.search}
      />

      {list.length === 0 ? (
        <p className="disclaimer">{t.none}</p>
      ) : (
        <div className="grid">
          {list.map((p) => (
            <div className="card path-card" key={p.id} onClick={() => setOpenId(p.id)}>
              <div className="icon">{p.icon}</div>
              <h3>{p.name[lang]}</h3>
              <p>{p.tagline[lang]}</p>
              <span className="path-meta">⏱ {p.duration[lang]}</span>
              <span className="path-link">{t.view}</span>
            </div>
          ))}
        </div>
      )}

      <p className="disclaimer">{t.disclaimer}</p>

      <div className="result-actions">
        <button className="cta" onClick={onStartTest}>
          {t.cta}
        </button>
      </div>
    </div>
  );
}
