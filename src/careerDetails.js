// PathFinder - Career details (English + Marathi)
// Key = career id from careers.js
// NOTE: Salary figures are rough, indicative ranges. Exams and rules can change,
// so students should always confirm on official websites.

export const careerDetails = {
  "software-engineer": {
    about: {
      en: "Software engineers design, build and test the apps, websites and systems that people use every day.",
      mr: "सॉफ्टवेअर इंजिनिअर रोज वापरली जाणारी ॲप्स, वेबसाइट्स आणि सिस्टीम्स डिझाइन करतात, बनवतात आणि तपासतात.",
    },
    skills: {
      en: ["Programming (Python / Java / JavaScript)", "Problem solving", "Data structures & algorithms", "Git & teamwork", "Building projects"],
      mr: ["प्रोग्रामिंग (Python / Java / JavaScript)", "समस्या सोडवणे", "डेटा स्ट्रक्चर्स आणि अल्गोरिदम", "Git आणि टीमवर्क", "प्रोजेक्ट्स बनवणे"],
    },
    roadmap: {
      en: [
        "After 10th: choose Science (PCM) or a Diploma in Computer / IT Engineering",
        "After 12th: B.E. / B.Tech (CS / IT) through JEE Main or MHT-CET, or BCA / B.Sc (CS)",
        "After a diploma: take Direct Second Year (DSE) admission to B.E. / B.Tech, or start as a junior developer",
        "During studies: learn one language well, practise DSA and build 3-4 real projects on GitHub",
        "Do internships, then apply through campus placements and job portals",
      ],
      mr: [
        "10वी नंतर: विज्ञान (PCM) किंवा कॉम्प्युटर / IT इंजिनिअरिंग डिप्लोमा निवडा",
        "12वी नंतर: JEE Main किंवा MHT-CET द्वारे B.E. / B.Tech (CS / IT), किंवा BCA / B.Sc (CS)",
        "डिप्लोमा नंतर: थेट द्वितीय वर्ष (DSE) B.E. / B.Tech ला प्रवेश घ्या, किंवा ज्युनिअर डेव्हलपर म्हणून सुरुवात करा",
        "शिक्षणादरम्यान: एक भाषा नीट शिका, DSA चा सराव करा आणि GitHub वर 3-4 खरे प्रोजेक्ट्स बनवा",
        "इंटर्नशिप करा, मग कॅम्पस प्लेसमेंट आणि जॉब पोर्टल्सद्वारे अर्ज करा",
      ],
    },
    exams: {
      en: ["JEE Main", "MHT-CET", "Company placement tests"],
      mr: ["JEE Main", "MHT-CET", "कंपनी प्लेसमेंट टेस्ट"],
    },
    salary: {
      en: "₹3–8 LPA for freshers (approx., varies a lot by company)",
      mr: "फ्रेशरसाठी ₹3–8 लाख प्रति वर्ष (अंदाजे, कंपनीनुसार खूप बदलते)",
    },
  },

  "data-analyst": {
    about: {
      en: "Data analysts collect and study data to find patterns and help businesses make better decisions.",
      mr: "डेटा ॲनालिस्ट डेटा गोळा करून त्याचा अभ्यास करतात, त्यातले पॅटर्न शोधतात आणि व्यवसायांना चांगले निर्णय घ्यायला मदत करतात.",
    },
    skills: {
      en: ["Excel & SQL", "Python", "Statistics", "Power BI / Tableau", "Clear communication of findings"],
      mr: ["Excel आणि SQL", "Python", "सांख्यिकी (Statistics)", "Power BI / Tableau", "निष्कर्ष स्पष्टपणे मांडणे"],
    },
    roadmap: {
      en: [
        "After 10th: choose Science or Commerce with Maths, or a Diploma in Computer / IT",
        "After 12th: B.Sc (Statistics / Maths / CS), BCA or B.E. / B.Tech",
        "Learn step by step: Excel → SQL → Python → Power BI or Tableau",
        "Build 3-4 projects with real datasets, such as dashboards and reports, and share them online",
        "Apply for internships and junior analyst roles, then grow into data science",
      ],
      mr: [
        "10वी नंतर: गणितासह विज्ञान किंवा वाणिज्य, किंवा कॉम्प्युटर / IT डिप्लोमा निवडा",
        "12वी नंतर: B.Sc (Statistics / Maths / CS), BCA किंवा B.E. / B.Tech",
        "टप्प्याटप्प्याने शिका: Excel → SQL → Python → Power BI किंवा Tableau",
        "खऱ्या डेटासेटवर 3-4 प्रोजेक्ट्स (डॅशबोर्ड, रिपोर्ट) बनवा आणि ऑनलाइन शेअर करा",
        "इंटर्नशिप आणि ज्युनिअर ॲनालिस्ट पदांसाठी अर्ज करा, मग डेटा सायन्समध्ये पुढे जा",
      ],
    },
    exams: {
      en: ["CUET-UG (for central universities)", "University / college entrance tests", "GATE (for M.Tech, later)"],
      mr: ["CUET-UG (केंद्रीय विद्यापीठांसाठी)", "विद्यापीठ / महाविद्यालय प्रवेश परीक्षा", "GATE (पुढे M.Tech साठी)"],
    },
    salary: {
      en: "₹3–7 LPA for freshers (approx.)",
      mr: "फ्रेशरसाठी ₹3–7 लाख प्रति वर्ष (अंदाजे)",
    },
  },

  "mechanical-engineer": {
    about: {
      en: "Mechanical and civil engineers design and build machines, vehicles, buildings, roads and bridges.",
      mr: "मेकॅनिकल आणि सिव्हिल इंजिनिअर यंत्रे, वाहने, इमारती, रस्ते आणि पूल यांची रचना करतात आणि ती उभारतात.",
    },
    skills: {
      en: ["Maths & physics", "CAD (AutoCAD / SolidWorks)", "Technical drawing", "Site / workshop practice", "Problem solving"],
      mr: ["गणित आणि भौतिकशास्त्र", "CAD (AutoCAD / SolidWorks)", "टेक्निकल ड्रॉइंग", "साइट / वर्कशॉप सराव", "समस्या सोडवणे"],
    },
    roadmap: {
      en: [
        "After 10th: Science (PCM) or a Diploma in Mechanical / Civil Engineering",
        "After 12th: B.E. / B.Tech through JEE Main or MHT-CET",
        "After a diploma: Direct Second Year (DSE) B.E. / B.Tech, or work as a junior engineer / supervisor",
        "Learn CAD software and do internships or site training",
        "Jobs in companies, or government posts through SSC JE, state engineering services or GATE (for PSUs)",
      ],
      mr: [
        "10वी नंतर: विज्ञान (PCM) किंवा मेकॅनिकल / सिव्हिल इंजिनिअरिंग डिप्लोमा",
        "12वी नंतर: JEE Main किंवा MHT-CET द्वारे B.E. / B.Tech",
        "डिप्लोमा नंतर: थेट द्वितीय वर्ष (DSE) B.E. / B.Tech, किंवा ज्युनिअर इंजिनिअर / सुपरवायझर म्हणून काम",
        "CAD सॉफ्टवेअर शिका आणि इंटर्नशिप किंवा साइट ट्रेनिंग करा",
        "कंपन्यांमध्ये नोकरी, किंवा SSC JE, राज्य अभियांत्रिकी सेवा किंवा GATE (PSU साठी) द्वारे सरकारी पदे",
      ],
    },
    exams: {
      en: ["JEE Main", "MHT-CET", "GATE", "SSC JE"],
      mr: ["JEE Main", "MHT-CET", "GATE", "SSC JE"],
    },
    salary: {
      en: "₹2.5–6 LPA for freshers (approx.)",
      mr: "फ्रेशरसाठी ₹2.5–6 लाख प्रति वर्ष (अंदाजे)",
    },
  },

  doctor: {
    about: {
      en: "Doctors diagnose illnesses, treat patients and help people stay healthy.",
      mr: "डॉक्टर आजारांचे निदान करतात, रुग्णांवर उपचार करतात आणि लोकांना निरोगी राहायला मदत करतात.",
    },
    skills: {
      en: ["Biology & chemistry", "Patience and empathy", "Communication", "Decision making under pressure", "Long-term dedication"],
      mr: ["जीवशास्त्र आणि रसायनशास्त्र", "संयम आणि सहानुभूती", "संवाद कौशल्य", "दबावाखाली निर्णय घेणे", "दीर्घकाळ समर्पण"],
    },
    roadmap: {
      en: [
        "After 10th: choose Science with Biology (PCB)",
        "After 12th: appear for NEET-UG and take admission to MBBS (also BDS, BAMS, BHMS and other health courses)",
        "MBBS takes about 5.5 years including a one-year internship",
        "After MBBS: practise, or prepare for NEET-PG to specialise (MD / MS)",
        "Other health careers if MBBS is not possible: nursing, physiotherapy, pharmacy, lab technology",
      ],
      mr: [
        "10वी नंतर: जीवशास्त्रासह विज्ञान (PCB) निवडा",
        "12वी नंतर: NEET-UG द्या आणि MBBS ला प्रवेश घ्या (तसेच BDS, BAMS, BHMS आणि इतर आरोग्य अभ्यासक्रम)",
        "MBBS ला इंटर्नशिपसह सुमारे 5.5 वर्षे लागतात",
        "MBBS नंतर: प्रॅक्टिस करा, किंवा स्पेशलायझेशनसाठी (MD / MS) NEET-PG ची तयारी करा",
        "MBBS शक्य नसेल तर इतर आरोग्य करिअर: नर्सिंग, फिजिओथेरपी, फार्मसी, लॅब टेक्नॉलॉजी",
      ],
    },
    exams: {
      en: ["NEET-UG", "NEET-PG (for specialisation)"],
      mr: ["NEET-UG", "NEET-PG (स्पेशलायझेशनसाठी)"],
    },
    salary: {
      en: "₹5–10 LPA early career (approx.), grows a lot with specialisation",
      mr: "सुरुवातीला ₹5–10 लाख प्रति वर्ष (अंदाजे), स्पेशलायझेशननंतर खूप वाढते",
    },
  },

  teacher: {
    about: {
      en: "Teachers and professors guide students, explain ideas clearly and shape the next generation.",
      mr: "शिक्षक आणि प्राध्यापक विद्यार्थ्यांना मार्गदर्शन करतात, कल्पना सोप्या करून समजावतात आणि पुढची पिढी घडवतात.",
    },
    skills: {
      en: ["Subject knowledge", "Clear speaking and explaining", "Patience", "Planning lessons", "Using digital tools"],
      mr: ["विषयाचे ज्ञान", "स्पष्ट बोलणे आणि समजावणे", "संयम", "धड्यांचे नियोजन", "डिजिटल साधनांचा वापर"],
    },
    roadmap: {
      en: [
        "After 12th: D.El.Ed (primary teacher), or a graduation in your favourite subject",
        "After graduation: B.Ed for school teaching",
        "Clear teacher eligibility tests such as CTET or MAHA TET",
        "For college lecturer: Master's degree plus NET / SET",
        "Apply to government and private schools or colleges, or start teaching online",
      ],
      mr: [
        "12वी नंतर: D.El.Ed (प्राथमिक शिक्षक), किंवा आवडत्या विषयात पदवी",
        "पदवी नंतर: शाळेत शिकवण्यासाठी B.Ed",
        "CTET किंवा MAHA TET सारख्या शिक्षक पात्रता परीक्षा उत्तीर्ण करा",
        "महाविद्यालयीन प्राध्यापकासाठी: पदव्युत्तर पदवी आणि NET / SET",
        "सरकारी आणि खाजगी शाळा किंवा महाविद्यालयांमध्ये अर्ज करा, किंवा ऑनलाइन शिकवायला सुरुवात करा",
      ],
    },
    exams: {
      en: ["CTET", "MAHA TET", "NET / SET (for lecturers)"],
      mr: ["CTET", "MAHA TET", "NET / SET (प्राध्यापकांसाठी)"],
    },
    salary: {
      en: "₹2.5–6 LPA (approx.); government posts follow the pay-commission scale",
      mr: "₹2.5–6 लाख प्रति वर्ष (अंदाजे); सरकारी पदांसाठी वेतन आयोगाची श्रेणी",
    },
  },

  "ca-accountant": {
    about: {
      en: "Chartered Accountants and accountants manage money records, taxes, audits and financial planning.",
      mr: "चार्टर्ड अकाउंटंट आणि अकाउंटंट पैशांच्या नोंदी, कर, ऑडिट आणि आर्थिक नियोजन सांभाळतात.",
    },
    skills: {
      en: ["Accounting & taxation", "Maths and accuracy", "Excel / Tally", "Attention to detail", "Ethics and discipline"],
      mr: ["अकाउंटिंग आणि करप्रणाली", "गणित आणि अचूकता", "Excel / Tally", "बारकाईने लक्ष", "नीतिमत्ता आणि शिस्त"],
    },
    roadmap: {
      en: [
        "After 10th or 12th: choose Commerce and register for CA Foundation with ICAI",
        "Clear CA Foundation, then CA Intermediate",
        "Do articleship (practical training) under a practising CA",
        "Clear CA Final to become a Chartered Accountant",
        "Alternatives: B.Com with Tally / GST skills, or CMA and CS courses",
      ],
      mr: [
        "10वी किंवा 12वी नंतर: वाणिज्य निवडा आणि ICAI कडे CA Foundation साठी नोंदणी करा",
        "CA Foundation, मग CA Intermediate उत्तीर्ण करा",
        "प्रॅक्टिस करणाऱ्या CA कडे आर्टिकलशिप (प्रॅक्टिकल ट्रेनिंग) करा",
        "CA Final उत्तीर्ण करून चार्टर्ड अकाउंटंट व्हा",
        "पर्याय: Tally / GST कौशल्यांसह B.Com, किंवा CMA आणि CS अभ्यासक्रम",
      ],
    },
    exams: {
      en: ["CA Foundation / Intermediate / Final (ICAI)", "CMA", "CS"],
      mr: ["CA Foundation / Intermediate / Final (ICAI)", "CMA", "CS"],
    },
    salary: {
      en: "₹3–9 LPA (accountant to newly qualified CA, approx.)",
      mr: "₹3–9 लाख प्रति वर्ष (अकाउंटंट ते नवीन CA, अंदाजे)",
    },
  },

  "business-manager": {
    about: {
      en: "Managers and entrepreneurs plan, lead teams, start businesses and turn ideas into products and profits.",
      mr: "मॅनेजर आणि उद्योजक नियोजन करतात, टीमचे नेतृत्व करतात, व्यवसाय सुरू करतात आणि कल्पनांना उत्पादन आणि नफ्यात बदलतात.",
    },
    skills: {
      en: ["Leadership", "Communication & negotiation", "Basic finance", "Marketing and sales", "Taking smart risks"],
      mr: ["नेतृत्व", "संवाद आणि वाटाघाटी", "मूलभूत वित्त ज्ञान", "मार्केटिंग आणि विक्री", "विचारपूर्वक जोखीम घेणे"],
    },
    roadmap: {
      en: [
        "After 12th: BBA, B.Com or any graduation you enjoy",
        "Join college clubs, run small events and try a small side business to learn by doing",
        "For management roles: MBA through CAT, MAH-CET (MBA) or CMAT",
        "Do internships in marketing, sales or operations",
        "Take a job to learn the business, or start your own venture with a clear plan",
      ],
      mr: [
        "12वी नंतर: BBA, B.Com किंवा तुम्हाला आवडेल ती कोणतीही पदवी",
        "कॉलेज क्लबमध्ये सहभागी व्हा, छोटे कार्यक्रम आयोजित करा आणि करून शिकण्यासाठी छोटा व्यवसाय करून पहा",
        "मॅनेजमेंट पदांसाठी: CAT, MAH-CET (MBA) किंवा CMAT द्वारे MBA",
        "मार्केटिंग, विक्री किंवा ऑपरेशन्समध्ये इंटर्नशिप करा",
        "व्यवसाय शिकण्यासाठी नोकरी करा, किंवा स्पष्ट योजनेसह स्वतःचा उद्योग सुरू करा",
      ],
    },
    exams: {
      en: ["CAT", "MAH-CET (MBA)", "CMAT"],
      mr: ["CAT", "MAH-CET (MBA)", "CMAT"],
    },
    salary: {
      en: "MBA roles: ₹6–15 LPA at good colleges (approx.); business income varies",
      mr: "MBA पदे: चांगल्या महाविद्यालयांतून ₹6–15 लाख प्रति वर्ष (अंदाजे); व्यवसायाचे उत्पन्न बदलते",
    },
  },

  designer: {
    about: {
      en: "Designers create how things look and feel: apps, websites, posters, clothes, brands and more.",
      mr: "डिझायनर गोष्टी कशा दिसतात आणि कशा वाटतात ते घडवतात: ॲप्स, वेबसाइट्स, पोस्टर्स, कपडे, ब्रँड्स आणि बरेच काही.",
    },
    skills: {
      en: ["Creativity & imagination", "Figma / Adobe tools", "Drawing & colour sense", "Understanding users", "A strong portfolio"],
      mr: ["सर्जनशीलता आणि कल्पनाशक्ती", "Figma / Adobe साधने", "चित्रकला आणि रंगसंगतीची जाण", "वापरकर्त्यांना समजून घेणे", "मजबूत पोर्टफोलिओ"],
    },
    roadmap: {
      en: [
        "After 10th: any stream, or a Diploma in design, fine arts or animation",
        "After 12th: B.Des, BFA or a design diploma (entrances such as UCEED, NID DAT and NIFT)",
        "Learn tools: Figma for UI/UX, Photoshop and Illustrator for graphics",
        "Build a portfolio of 5-8 good projects and put it online",
        "Start with internships or freelancing, then join a studio or company",
      ],
      mr: [
        "10वी नंतर: कोणतीही शाखा, किंवा डिझाइन, फाइन आर्ट्स किंवा ॲनिमेशन डिप्लोमा",
        "12वी नंतर: B.Des, BFA किंवा डिझाइन डिप्लोमा (UCEED, NID DAT, NIFT सारख्या प्रवेश परीक्षा)",
        "साधने शिका: UI/UX साठी Figma, ग्राफिक्ससाठी Photoshop आणि Illustrator",
        "5-8 चांगल्या प्रोजेक्ट्सचा पोर्टफोलिओ बनवा आणि ऑनलाइन ठेवा",
        "इंटर्नशिप किंवा फ्रीलान्सिंगने सुरुवात करा, मग स्टुडिओ किंवा कंपनीत जा",
      ],
    },
    exams: {
      en: ["UCEED", "NID DAT", "NIFT entrance"],
      mr: ["UCEED", "NID DAT", "NIFT प्रवेश परीक्षा"],
    },
    salary: {
      en: "₹2.5–7 LPA for freshers (approx.), portfolio matters more than degree",
      mr: "फ्रेशरसाठी ₹2.5–7 लाख प्रति वर्ष (अंदाजे), पदवीपेक्षा पोर्टफोलिओ जास्त महत्त्वाचा",
    },
  },

  lawyer: {
    about: {
      en: "Lawyers and civil servants work with laws and public administration to protect rights and run the system.",
      mr: "वकील आणि नागरी सेवक कायदे आणि सार्वजनिक प्रशासनासोबत काम करून हक्कांचे संरक्षण करतात आणि व्यवस्था चालवतात.",
    },
    skills: {
      en: ["Reading and writing", "Logical reasoning", "Public speaking", "Current affairs and general knowledge", "Patience and discipline"],
      mr: ["वाचन आणि लेखन", "तार्किक विचार", "सार्वजनिक भाषण", "चालू घडामोडी आणि सामान्य ज्ञान", "संयम आणि शिस्त"],
    },
    roadmap: {
      en: [
        "After 12th (any stream): 5-year integrated BA LLB through CLAT or MH-CET Law",
        "Or complete any graduation first, then a 3-year LLB",
        "For law practice: enrol with the Bar Council and train under a senior lawyer",
        "For civil services: after graduation, prepare for UPSC CSE or MPSC",
        "Read newspapers daily and practise answer writing",
      ],
      mr: [
        "12वी नंतर (कोणतीही शाखा): CLAT किंवा MH-CET Law द्वारे 5 वर्षांचा BA LLB",
        "किंवा आधी कोणतीही पदवी पूर्ण करा, मग 3 वर्षांचा LLB",
        "वकिलीसाठी: बार कौन्सिलकडे नोंदणी करा आणि ज्येष्ठ वकिलांकडे प्रशिक्षण घ्या",
        "नागरी सेवांसाठी: पदवी नंतर UPSC CSE किंवा MPSC ची तयारी करा",
        "रोज वर्तमानपत्र वाचा आणि उत्तरलेखनाचा सराव करा",
      ],
    },
    exams: {
      en: ["CLAT", "MH-CET Law", "UPSC CSE", "MPSC"],
      mr: ["CLAT", "MH-CET Law", "UPSC CSE", "MPSC"],
    },
    salary: {
      en: "Lawyers ₹3–8 LPA early on (approx.); civil services follow the government pay scale",
      mr: "वकील सुरुवातीला ₹3–8 लाख प्रति वर्ष (अंदाजे); नागरी सेवांना सरकारी वेतनश्रेणी",
    },
  },

  defence: {
    about: {
      en: "Defence and police services protect the country and keep law and order in society.",
      mr: "संरक्षण आणि पोलीस सेवा देशाचे रक्षण करतात आणि समाजात कायदा व सुव्यवस्था राखतात.",
    },
    skills: {
      en: ["Physical fitness", "Discipline & courage", "Teamwork", "Quick decision making", "General knowledge"],
      mr: ["शारीरिक तंदुरुस्ती", "शिस्त आणि धैर्य", "टीमवर्क", "जलद निर्णय घेणे", "सामान्य ज्ञान"],
    },
    roadmap: {
      en: [
        "Start fitness training early: running, push-ups, stamina",
        "After 12th: NDA exam (UPSC) for Army, Navy and Air Force officer entry",
        "After graduation: CDS exam, or state police recruitment and MPSC (PSI)",
        "Other options: SSC exams for central police forces, and technical entries for diploma holders",
        "Clear the written test, physical test, interview and medical examination",
      ],
      mr: [
        "तंदुरुस्तीचे प्रशिक्षण लवकर सुरू करा: धावणे, पुश-अप्स, स्टॅमिना",
        "12वी नंतर: सैन्य, नौदल आणि हवाई दलात अधिकारी प्रवेशासाठी NDA परीक्षा (UPSC)",
        "पदवी नंतर: CDS परीक्षा, किंवा राज्य पोलीस भरती आणि MPSC (PSI)",
        "इतर पर्याय: केंद्रीय पोलीस दलांसाठी SSC परीक्षा, आणि डिप्लोमा धारकांसाठी तांत्रिक प्रवेश",
        "लेखी परीक्षा, शारीरिक चाचणी, मुलाखत आणि वैद्यकीय तपासणी उत्तीर्ण करा",
      ],
    },
    exams: {
      en: ["NDA", "CDS", "State police recruitment", "SSC exams"],
      mr: ["NDA", "CDS", "राज्य पोलीस भरती", "SSC परीक्षा"],
    },
    salary: {
      en: "Government pay scale plus allowances",
      mr: "सरकारी वेतनश्रेणी आणि भत्ते",
    },
  },

  agriculture: {
    about: {
      en: "Agriculture professionals improve farming with science, technology and smart business.",
      mr: "कृषी व्यावसायिक विज्ञान, तंत्रज्ञान आणि हुशार व्यवसायाच्या मदतीने शेती अधिक चांगली करतात.",
    },
    skills: {
      en: ["Soil and crop science", "Farm technology (drip, drones, sensors)", "Agri-business and marketing", "Field work", "Problem solving"],
      mr: ["माती आणि पीक विज्ञान", "शेती तंत्रज्ञान (ठिबक, ड्रोन, सेन्सर)", "कृषी व्यवसाय आणि मार्केटिंग", "प्रत्यक्ष शेतात काम", "समस्या सोडवणे"],
    },
    roadmap: {
      en: [
        "After 10th: Science, or a Diploma in Agriculture",
        "After 12th (PCB or PCM): B.Sc Agriculture or B.Tech Agricultural Engineering (MHT-CET, or CUET-UG for ICAR seats)",
        "After a diploma: Direct Second Year (DSE) admission to B.Sc Agriculture where available",
        "Gain practical experience through farm training and internships",
        "Careers: agri officer, agri-business, food processing, own farm or agri-startup, and government schemes",
      ],
      mr: [
        "10वी नंतर: विज्ञान, किंवा कृषी डिप्लोमा",
        "12वी नंतर (PCB किंवा PCM): B.Sc Agriculture किंवा B.Tech Agricultural Engineering (MHT-CET, किंवा ICAR जागांसाठी CUET-UG)",
        "डिप्लोमा नंतर: उपलब्ध ठिकाणी B.Sc Agriculture ला थेट द्वितीय वर्ष (DSE) प्रवेश",
        "शेतावरील प्रशिक्षण आणि इंटर्नशिपमधून प्रत्यक्ष अनुभव मिळवा",
        "करिअर: कृषी अधिकारी, कृषी-व्यवसाय, अन्न प्रक्रिया, स्वतःची शेती किंवा ॲग्री-स्टार्टअप आणि सरकारी योजना",
      ],
    },
    exams: {
      en: ["MHT-CET", "CUET-UG (ICAR)", "State agriculture service exams"],
      mr: ["MHT-CET", "CUET-UG (ICAR)", "राज्य कृषी सेवा परीक्षा"],
    },
    salary: {
      en: "₹2.5–6 LPA (approx.); farm business income varies",
      mr: "₹2.5–6 लाख प्रति वर्ष (अंदाजे); शेती व्यवसायाचे उत्पन्न बदलते",
    },
  },

  journalist: {
    about: {
      en: "Journalists and content creators find stories, write, report and share them through news, video and social media.",
      mr: "पत्रकार आणि कंटेंट क्रिएटर बातम्या शोधतात, लिहितात, वार्तांकन करतात आणि बातम्या, व्हिडिओ आणि सोशल मीडियाद्वारे त्या पोहोचवतात.",
    },
    skills: {
      en: ["Writing and storytelling", "Speaking on camera", "Research and fact-checking", "Video and audio editing", "Curiosity about current affairs"],
      mr: ["लेखन आणि कथाकथन", "कॅमेऱ्यासमोर बोलणे", "संशोधन आणि तथ्य तपासणी", "व्हिडिओ आणि ऑडिओ एडिटिंग", "चालू घडामोडींबद्दल उत्सुकता"],
    },
    roadmap: {
      en: [
        "After 10th: any stream; start writing a blog or making short videos",
        "After 12th: BA in Journalism and Mass Communication (BJMC), or any graduation first",
        "For a PG diploma at top institutes: IIMC and similar entrance tests",
        "Learn editing tools and build a portfolio of articles, videos or a channel",
        "Intern with newspapers, news channels or digital media, then work as reporter, editor or creator",
      ],
      mr: [
        "10वी नंतर: कोणतीही शाखा; ब्लॉग लिहायला किंवा छोटे व्हिडिओ बनवायला सुरुवात करा",
        "12वी नंतर: पत्रकारिता आणि जनसंवादात BA (BJMC), किंवा आधी कोणतीही पदवी",
        "मोठ्या संस्थांमधील PG डिप्लोमासाठी: IIMC आणि तत्सम प्रवेश परीक्षा",
        "एडिटिंग साधने शिका आणि लेख, व्हिडिओ किंवा चॅनेलचा पोर्टफोलिओ बनवा",
        "वर्तमानपत्र, न्यूज चॅनेल किंवा डिजिटल मीडियामध्ये इंटर्नशिप करा, मग रिपोर्टर, संपादक किंवा क्रिएटर म्हणून काम करा",
      ],
    },
    exams: {
      en: ["CUET-UG", "IIMC entrance", "University entrance tests"],
      mr: ["CUET-UG", "IIMC प्रवेश परीक्षा", "विद्यापीठ प्रवेश परीक्षा"],
    },
    salary: {
      en: "₹2.5–6 LPA (approx.); creators' income depends on audience",
      mr: "₹2.5–6 लाख प्रति वर्ष (अंदाजे); क्रिएटर्सचे उत्पन्न प्रेक्षकांवर अवलंबून",
    },
  },
};
