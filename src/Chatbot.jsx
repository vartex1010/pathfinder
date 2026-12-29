import { useState, useRef, useEffect } from "react";
import { careers } from "./data/careers";
import { careerDetails } from "./data/careerDetails";
import { after10 } from "./data/after10";

// Rule-based "Smart Doubt Solver": answers only from the project's own data.

const ui = {
  en: {
    title: "Doubt Solver", open: "Ask a doubt", close: "Close", send: "Send", ph: "Type your question",
    hello: "Hi! Ask me about a career, a stream after 10th, or an exam.",
    chips: ["What after 10th?", "What is NEET?", "Software engineer salary", "How to become a doctor?"],
    unknown: "I don't have an answer for that yet. Try a career or exam name, like \"nurse salary\" or \"JEE\".",
    salary: "Starting salary", exams: "Exams", skills: "Key skills", roadmap: "Roadmap", after: "What next",
    paths: "Options after 10th are below. Type a name to know more.",
  },
  mr: {
    title: "शंका निरसन", open: "शंका विचारा", close: "बंद करा", send: "पाठवा", ph: "तुमचा प्रश्न लिहा",
    hello: "नमस्कार! करिअर, 10वी नंतरची शाखा किंवा परीक्षेबद्दल विचारा.",
    chips: ["10वी नंतर काय?", "NEET काय आहे?", "सॉफ्टवेअर इंजिनिअर पगार", "डॉक्टर कसे व्हावे?"],
    unknown: "याचे उत्तर माझ्याकडे अजून नाही. करिअर किंवा परीक्षेचे नाव लिहा, जसे \"नर्स पगार\" किंवा \"JEE\".",
    salary: "सुरुवातीचा पगार", exams: "परीक्षा", skills: "महत्त्वाची कौशल्ये", roadmap: "रोडमॅप", after: "पुढे काय",
    paths: "10वी नंतरचे पर्याय खाली आहेत. अधिक माहितीसाठी नाव लिहा.",
  },
};

const exams = {
  "jee": ["Entrance exam for engineering admission (NITs, IIITs and, via Advanced, IITs).", "इंजिनिअरिंग प्रवेश परीक्षा (NIT, IIIT आणि Advanced द्वारे IIT)."],
  "mht-cet": ["Maharashtra's entrance test for engineering, pharmacy and agriculture courses.", "इंजिनिअरिंग, फार्मसी आणि कृषी प्रवेशासाठी महाराष्ट्राची परीक्षा."],
  "neet": ["National entrance test for MBBS, BDS and other medical courses, after 12th with Biology.", "MBBS, BDS व इतर वैद्यकीय प्रवेशासाठी राष्ट्रीय परीक्षा (12वी Biology नंतर)."],
  "nda": ["Exam to join the Army, Navy or Air Force as an officer after 12th.", "12वी नंतर सैन्य, नौदल, हवाई दलात अधिकारी होण्याची परीक्षा."],
  "clat": ["Entrance test for law courses at National Law Universities.", "नॅशनल लॉ युनिव्हर्सिटीतील कायदा प्रवेश परीक्षा."],
  "nata": ["Aptitude test for architecture admission.", "आर्किटेक्चर प्रवेशासाठी परीक्षा."],
  "mpsc": ["Maharashtra state government officer recruitment exam.", "महाराष्ट्र शासनातील अधिकारी भरती परीक्षा."],
  "upsc": ["National exam for IAS, IPS and other services, after graduation.", "पदवीनंतर IAS, IPS इत्यादी सेवांसाठी राष्ट्रीय परीक्षा."],
};

// Extra words students type, mapped to ids
const alias = {
  "software-engineer": ["coding", "programmer", "कोडिंग"],
  "doctor": ["mbbs", "डॉक्टर"],
  "teacher": ["शिक्षक"],
  "lawyer": ["वकील", "law"],
  "defence": ["army", "सैन्य"],
  "agriculture": ["farming", "शेती", "कृषी"],
  "ca-accountant": ["ca", "सीए"],
  "science-pcm": ["pcm"],
  "science-pcb": ["pcb"],
  "commerce": ["कॉमर्स", "वाणिज्य"],
  "arts": ["आर्ट्स", "कला"],
};

// English words must match whole words ("ca" must not match "can")
const has = (q, w) =>
  /^[a-z0-9 -]+$/.test(w) ? new RegExp(`\\b${w}\\b`).test(q) : q.includes(w);

const wordsOf = (id, ...names) =>
  [...(alias[id] || []), ...names.flatMap((n) => (n || "").toLowerCase().split(/[\/&()]/))]
    .map((w) => w.trim())
    .filter((w) => w.length > 2 || (alias[id] || []).includes(w));

const score = (q, words) => Math.max(0, ...words.filter((w) => has(q, w)).map((w) => w.length));

const best = (q, list, words) =>
  list.map((x) => [score(q, words(x)), x]).sort((a, b) => b[0] - a[0]).find((p) => p[0] > 0)?.[1];

function reply(input, lang) {
  const q = input.toLowerCase();
  const t = ui[lang];
  const list = (title, items) => `${title}:\n• ${items.join("\n• ")}`;

  const exam = Object.keys(exams).find((e) => has(q, e));
  if (exam) return `${exam.toUpperCase()}: ${exams[exam][lang === "en" ? 0 : 1]}`;

  const career = best(q, careers, (c) => wordsOf(c.id, c.name, c.nameMr));
  const d = career && careerDetails[career.id];
  if (d) {
    const name = lang === "en" ? career.name : career.nameMr;
    if (/salary|pay|package|pagar|पगार/.test(q)) return `${name}\n${t.salary}: ${d.salary[lang]}`;
    if (/exam|entrance|pariksha|परीक्षा/.test(q)) return `${name}\n${list(t.exams, d.exams[lang])}`;
    if (/skill|कौशल्य/.test(q)) return `${name}\n${list(t.skills, d.skills[lang])}`;
    if (/how|become|road|study|kas|कसे|कसा|रोडमॅप/.test(q)) return `${name}\n${list(t.roadmap, d.roadmap[lang])}`;
    return `${name}\n${d.about[lang]}\n\n${list(t.roadmap, d.roadmap[lang])}`;
  }

  const path = best(q, after10, (p) => wordsOf(p.id, p.name.en, p.name.mr));
  if (path) return `${path.name[lang]}\n${path.duration[lang]}\n${path.eligibility[lang]}\n\n${list(t.after, path.after[lang])}`;

  if (/10\s*(th|vi|वी)|dahavi|दहावी/.test(q)) return `${t.paths}\n• ${after10.map((p) => p.name[lang]).join("\n• ")}`;
  return t.unknown;
}

const css = `
.bot-open{position:fixed;right:16px;bottom:16px;z-index:20;border:0;border-radius:99px;padding:14px 20px;background:var(--gradient);color:#fff;font-weight:600;cursor:pointer}
.bot{position:fixed;right:16px;bottom:16px;z-index:20;width:min(360px,calc(100vw - 32px));height:min(520px,80dvh);display:flex;flex-direction:column;background:var(--bg);border:1px solid var(--border);border-radius:16px;overflow:hidden}
.bot header,.bot form{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:10px}
.bot button{background:var(--card);color:var(--text);border:1px solid var(--border);border-radius:8px;padding:8px 10px;cursor:pointer}
.bot-log{flex:1;overflow-y:auto;padding:10px;display:flex;flex-direction:column;gap:8px}
.bot-log p{margin:0;padding:10px 12px;border-radius:12px;white-space:pre-line;text-align:left;background:var(--card);align-self:flex-start;max-width:90%}
.bot-log p.me{align-self:flex-end;border:1px solid var(--blue)}
.bot input{flex:1;min-width:0;padding:10px;border-radius:8px;border:1px solid var(--border);background:var(--card);color:var(--text);font-size:16px}
@media print{.bot,.bot-open{display:none}}
`;

export default function Chatbot({ lang }) {
  const t = ui[lang];
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [value, setValue] = useState("");
  const end = useRef(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [msgs, open]);

  const ask = (q) => {
    if (!q.trim()) return;
    setMsgs((m) => [...m, { me: true, text: q }, { text: reply(q, lang) }]);
    setValue("");
  };

  return (
    <>
      <style>{css}</style>
      {!open ? (
        <button className="bot-open" onClick={() => setOpen(true)}>💬 {t.open}</button>
      ) : (
        <div className="bot">
          <header>
            <strong>{t.title}</strong>
            <button onClick={() => setOpen(false)}>{t.close}</button>
          </header>
          <div className="bot-log">
            <p>{t.hello}</p>
            {msgs.map((m, i) => (
              <p key={i} className={m.me ? "me" : ""}>{m.text}</p>
            ))}
            {msgs.length === 0 && t.chips.map((c) => <button key={c} onClick={() => ask(c)}>{c}</button>)}
            <span ref={end} />
          </div>
          <form onSubmit={(e) => { e.preventDefault(); ask(value); }}>
            <input value={value} onChange={(e) => setValue(e.target.value)} placeholder={t.ph} />
            <button type="submit">{t.send}</button>
          </form>
        </div>
      )}
    </>
  );
}
