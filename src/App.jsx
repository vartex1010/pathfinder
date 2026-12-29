import { useState } from "react";
import { Test, Result, CareerDetail } from "./Test";
import Explore from "./Explore";
import Chatbot from "./Chatbot";

// All website text in English + Marathi
const text = {
  en: {
    langButton: "मराठी",
    badge: "AI-powered career guidance",
    title1: "Find the career",
    title2: "that fits you",
    subtitle:
      "Take a free test, discover your interests and strengths, and get a personalised career roadmap, at any stage of your education.",
    cta: "Start Free Test",
    explore: "Explore fields after 10th",
    featuresTitle: "Why PathFinder?",
    features: [
      { icon: "🎯", title: "Know Your Interests", desc: "A scientific interest test shows what you naturally enjoy." },
      { icon: "🧠", title: "Check Your Strengths", desc: "Logical, numerical, verbal and technical skills measured." },
      { icon: "🧭", title: "Get Career Matches", desc: "Top career suggestions with the reason behind each one." },
      { icon: "🗺️", title: "Clear Roadmap", desc: "Know what to study and in which order to reach your goal." },
    ],
    stepsTitle: "How it works",
    steps: [
      { title: "Take the test", desc: "Answer simple questions, takes only 10 minutes." },
      { title: "See your results", desc: "Get your top 3 careers with match percentage." },
      { title: "Follow your path", desc: "Explore courses, exams and your personal roadmap." },
    ],
    footer: "PathFinder · Diploma Final Year Project",
    soon: "Test page coming in the next step!",
    back: "← Back to Home",
  },
  mr: {
    langButton: "English",
    badge: "AI आधारित करिअर मार्गदर्शन",
    title1: "तुमच्यासाठी योग्य",
    title2: "करिअर शोधा",
    subtitle:
      "मोफत टेस्ट द्या, तुमच्या आवडी आणि क्षमता जाणून घ्या आणि शिक्षणाच्या कोणत्याही टप्प्यावर तुमचा खास करिअर रोडमॅप मिळवा.",
    cta: "मोफत टेस्ट सुरू करा",
    explore: "10वी नंतरची क्षेत्रे पहा",
    featuresTitle: "PathFinder का?",
    features: [
      { icon: "🎯", title: "तुमच्या आवडी ओळखा", desc: "शास्त्रीय इंटरेस्ट टेस्टमधून तुम्हाला काय आवडते ते कळेल." },
      { icon: "🧠", title: "तुमची क्षमता तपासा", desc: "तर्क, गणित, भाषा आणि तांत्रिक कौशल्ये मोजली जातात." },
      { icon: "🧭", title: "करिअर सुचवले जाते", desc: "प्रत्येक सूचनेच्या कारणासह टॉप करिअर पर्याय मिळतात." },
      { icon: "🗺️", title: "स्पष्ट रोडमॅप", desc: "ध्येयासाठी काय आणि कोणत्या क्रमाने शिकायचे ते समजते." },
    ],
    stepsTitle: "हे कसे काम करते",
    steps: [
      { title: "टेस्ट द्या", desc: "सोप्या प्रश्नांची उत्तरे द्या, फक्त 10 मिनिटे लागतात." },
      { title: "निकाल पहा", desc: "मॅच टक्केवारीसह तुमचे टॉप 3 करिअर मिळवा." },
      { title: "तुमचा मार्ग निवडा", desc: "कोर्सेस, परीक्षा आणि तुमचा रोडमॅप पाहा." },
    ],
    footer: "PathFinder · डिप्लोमा फायनल इयर प्रोजेक्ट",
    soon: "टेस्ट पेज पुढच्या स्टेपमध्ये येईल!",
    back: "← होमला परत",
  },
};

export default function App() {
  const [lang, setLang] = useState("en");
  const [page, setPage] = useState("home");
  const [scores, setScores] = useState(null);
  const [careerId, setCareerId] = useState(null);
  const t = text[lang];

  const toggleLang = () => setLang(lang === "en" ? "mr" : "en");

  return (
    <div className="container">
      {/* Navbar */}
      <nav className="nav">
        <div className="logo">
          Path<span>Finder</span>
        </div>
        <button className="lang-btn" onClick={toggleLang}>
          🌐 {t.langButton}
        </button>
      </nav>

      {page === "home" ? (
        <>
          {/* Hero */}
          <section className="hero">
            <div className="badge">✨ {t.badge}</div>
            <h1>
              {t.title1} <br />
              <span className="gradient-text">{t.title2}</span>
            </h1>
            <p>{t.subtitle}</p>
            <div className="hero-actions">
              <button className="cta" onClick={() => setPage("test")}>
                {t.cta} →
              </button>
              <button className="btn-secondary big" onClick={() => setPage("explore")}>
                {t.explore}
              </button>
            </div>
          </section>

          {/* Features */}
          <section className="section">
            <h2>{t.featuresTitle}</h2>
            <div className="grid">
              {t.features.map((f) => (
                <div className="card" key={f.title}>
                  <div className="icon">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* How it works */}
          <section className="section">
            <h2>{t.stepsTitle}</h2>
            <div className="grid">
              {t.steps.map((s, i) => (
                <div className="card" key={s.title}>
                  <div className="step-number">{i + 1}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </>
) : page === "test" ? (
        <Test
          lang={lang}
          onExit={() => setPage("home")}
          onFinish={(s) => {
            setScores(s);
            setPage("result");
            window.scrollTo(0, 0);
          }}
        />
      ) : page === "explore" ? (
        <Explore
          lang={lang}
          onBack={() => setPage("home")}
          onStartTest={() => {
            setPage("test");
            window.scrollTo(0, 0);
          }}
        />
      ) : page === "result" ? (
        <Result
          lang={lang}
          scores={scores}
          onRetake={() => {
            setScores(null);
            setPage("test");
          }}
          onHome={() => setPage("home")}
          onViewCareer={(id) => {
            setCareerId(id);
            setPage("career");
            window.scrollTo(0, 0);
          }}
        />
      ) : (
        <CareerDetail
          lang={lang}
          careerId={careerId}
          onBack={() => {
            setPage("result");
            window.scrollTo(0, 0);
          }}
        />
      )}

      <footer className="footer">{t.footer}</footer>
      <Chatbot lang={lang} />
    </div>
  );
}
