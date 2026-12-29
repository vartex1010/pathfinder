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

  "nurse-paramedical": {
    about: {
      en: "Nurses and paramedical professionals care for patients and support doctors in hospitals, labs and clinics.",
      mr: "नर्स आणि पॅरामेडिकल व्यावसायिक रुग्णांची काळजी घेतात आणि रुग्णालये, प्रयोगशाळा व क्लिनिकमध्ये डॉक्टरांना मदत करतात.",
    },
    skills: {
      en: ["Care and empathy", "Basic biology", "Patience under pressure", "Teamwork", "Attention to hygiene and safety"],
      mr: ["काळजी आणि सहानुभूती", "जीवशास्त्राची मूलतत्त्वे", "दबावाखाली संयम", "टीमवर्क", "स्वच्छता आणि सुरक्षिततेकडे लक्ष"],
    },
    roadmap: {
      en: [
        "After 10th: choose Science with Biology (PCB) if possible",
        "After 12th: B.Sc Nursing, GNM (diploma in nursing), or paramedical courses such as DMLT / BMLT, radiology and OT technician",
        "Complete clinical training in hospitals during the course",
        "Register with the Nursing Council or the relevant professional body",
        "Work in hospitals, clinics and labs, or go abroad and study further for specialisation",
      ],
      mr: [
        "10वी नंतर: शक्य असल्यास जीवशास्त्रासह विज्ञान (PCB) निवडा",
        "12वी नंतर: B.Sc नर्सिंग, GNM (नर्सिंग डिप्लोमा), किंवा DMLT / BMLT, रेडिओलॉजी आणि OT टेक्निशियन सारखे पॅरामेडिकल कोर्स",
        "अभ्यासक्रमादरम्यान रुग्णालयात क्लिनिकल प्रशिक्षण पूर्ण करा",
        "नर्सिंग कौन्सिल किंवा संबंधित व्यावसायिक संस्थेकडे नोंदणी करा",
        "रुग्णालये, क्लिनिक आणि प्रयोगशाळांमध्ये काम करा, किंवा पुढे शिकून स्पेशलायझेशन करा",
      ],
    },
    exams: {
      en: ["State nursing entrance (e.g. MH-CET Nursing), as per current rules", "Merit-based admission for GNM and paramedical diplomas"],
      mr: ["राज्य नर्सिंग प्रवेश परीक्षा (उदा. MH-CET Nursing), सध्याच्या नियमांनुसार", "GNM आणि पॅरामेडिकल डिप्लोमासाठी गुणवत्तेवर प्रवेश"],
    },
    salary: {
      en: "₹2.5–5 LPA for freshers (approx.)",
      mr: "फ्रेशरसाठी ₹2.5–5 लाख प्रति वर्ष (अंदाजे)",
    },
  },

  pharmacist: {
    about: {
      en: "Pharmacists prepare and give out medicines, advise patients, and also work in making and testing drugs.",
      mr: "फार्मासिस्ट औषधे तयार करतात आणि देतात, रुग्णांना सल्ला देतात, तसेच औषध निर्मिती आणि तपासणीतही काम करतात.",
    },
    skills: {
      en: ["Chemistry and biology", "Accuracy and care", "Reading prescriptions", "Communication with patients", "Record keeping"],
      mr: ["रसायनशास्त्र आणि जीवशास्त्र", "अचूकता आणि काळजी", "प्रिस्क्रिप्शन वाचणे", "रुग्णांशी संवाद", "नोंदी ठेवणे"],
    },
    roadmap: {
      en: [
        "After 10th: choose Science (PCB or PCM)",
        "After 12th: D.Pharm (2 years) or B.Pharm (4 years)",
        "Register with the State Pharmacy Council",
        "Work in hospitals, medical stores, or pharma companies (production, quality control, sales)",
        "With the required licence and registration, you can open your own medical store",
      ],
      mr: [
        "10वी नंतर: विज्ञान (PCB किंवा PCM) निवडा",
        "12वी नंतर: D.Pharm (2 वर्षे) किंवा B.Pharm (4 वर्षे)",
        "राज्य फार्मसी कौन्सिलकडे नोंदणी करा",
        "रुग्णालये, मेडिकल स्टोअर्स किंवा फार्मा कंपन्यांमध्ये (उत्पादन, गुणवत्ता नियंत्रण, विक्री) काम करा",
        "आवश्यक परवाना आणि नोंदणीसह स्वतःचे मेडिकल स्टोअर सुरू करता येते",
      ],
    },
    exams: {
      en: ["MHT-CET (for B.Pharm)", "State D.Pharm admission process", "GPAT (for M.Pharm later)"],
      mr: ["MHT-CET (B.Pharm साठी)", "राज्य D.Pharm प्रवेश प्रक्रिया", "GPAT (पुढे M.Pharm साठी)"],
    },
    salary: {
      en: "₹2.5–5 LPA for freshers (approx.); own store income varies",
      mr: "फ्रेशरसाठी ₹2.5–5 लाख प्रति वर्ष (अंदाजे); स्वतःच्या दुकानाचे उत्पन्न बदलते",
    },
  },

  "electrician-technician": {
    about: {
      en: "Electricians and ITI technicians install, repair and maintain wiring, machines and equipment in homes and industries.",
      mr: "इलेक्ट्रिशियन आणि ITI टेक्निशियन घरे आणि उद्योगांमधील वायरिंग, यंत्रे आणि उपकरणे बसवतात, दुरुस्त करतात आणि देखभाल करतात.",
    },
    skills: {
      en: ["Hands-on practical skills", "Reading simple circuit diagrams", "Safety awareness", "Problem solving", "Using tools and meters"],
      mr: ["प्रत्यक्ष कामाचे कौशल्य", "साधे सर्किट डायग्राम वाचणे", "सुरक्षिततेचे भान", "समस्या सोडवणे", "साधने आणि मीटर वापरणे"],
    },
    roadmap: {
      en: [
        "After 10th: join an ITI trade such as Electrician, Fitter or Wireman (about 1-2 years)",
        "Do apprenticeship in a company to learn on the job",
        "Get the NCVT trade certificate",
        "Work in industries, electricity companies, or service centres; learn new areas like solar installation",
        "Get the required licence as per state rules and start your own service business, or take a diploma for growth",
      ],
      mr: [
        "10वी नंतर: इलेक्ट्रिशियन, फिटर किंवा वायरमन सारख्या ITI ट्रेडला प्रवेश घ्या (सुमारे 1-2 वर्षे)",
        "प्रत्यक्ष काम शिकण्यासाठी कंपनीत ॲप्रेंटिसशिप करा",
        "NCVT ट्रेड प्रमाणपत्र मिळवा",
        "उद्योग, वीज कंपन्या किंवा सर्व्हिस सेंटरमध्ये काम करा; सोलर इन्स्टॉलेशन सारखे नवे क्षेत्र शिका",
        "राज्याच्या नियमांनुसार आवश्यक परवाना घेऊन स्वतःचा सर्व्हिस व्यवसाय सुरू करा, किंवा वाढीसाठी डिप्लोमा करा",
      ],
    },
    exams: {
      en: ["ITI admission (merit-based)", "All India Trade Test (NCVT)", "Electrical licence as per state rules"],
      mr: ["ITI प्रवेश (गुणवत्तेवर)", "ऑल इंडिया ट्रेड टेस्ट (NCVT)", "राज्याच्या नियमांनुसार इलेक्ट्रिकल परवाना"],
    },
    salary: {
      en: "₹1.8–4 LPA (approx.); skilled self-employed income can be higher",
      mr: "₹1.8–4 लाख प्रति वर्ष (अंदाजे); कुशल स्वयंरोजगारात उत्पन्न जास्त असू शकते",
    },
  },

  "electrical-engineer": {
    about: {
      en: "Electrical and electronics engineers design power systems, circuits, machines and smart devices.",
      mr: "इलेक्ट्रिकल आणि इलेक्ट्रॉनिक्स इंजिनिअर पॉवर सिस्टीम्स, सर्किट्स, यंत्रे आणि स्मार्ट उपकरणे डिझाइन करतात.",
    },
    skills: {
      en: ["Maths and physics", "Circuit basics", "PLC and embedded systems", "Programming basics", "Safety and testing"],
      mr: ["गणित आणि भौतिकशास्त्र", "सर्किटची मूलतत्त्वे", "PLC आणि एम्बेडेड सिस्टीम्स", "प्रोग्रामिंगची मूलतत्त्वे", "सुरक्षितता आणि चाचणी"],
    },
    roadmap: {
      en: [
        "After 10th: Science (PCM) or a Diploma in Electrical / Electronics & Telecom Engineering",
        "After 12th: B.E. / B.Tech (Electrical or Electronics) through JEE Main or MHT-CET",
        "After a diploma: Direct Second Year (DSE) admission to B.E. / B.Tech",
        "Learn circuit design, PLC, microcontrollers (Arduino) and build small projects",
        "Jobs in power companies, manufacturing and electronics firms, or government posts through GATE (PSUs) and SSC JE",
      ],
      mr: [
        "10वी नंतर: विज्ञान (PCM) किंवा इलेक्ट्रिकल / इलेक्ट्रॉनिक्स आणि टेलिकम्युनिकेशन इंजिनिअरिंग डिप्लोमा",
        "12वी नंतर: JEE Main किंवा MHT-CET द्वारे B.E. / B.Tech (इलेक्ट्रिकल किंवा इलेक्ट्रॉनिक्स)",
        "डिप्लोमा नंतर: B.E. / B.Tech ला थेट द्वितीय वर्ष (DSE) प्रवेश",
        "सर्किट डिझाइन, PLC, मायक्रोकंट्रोलर (Arduino) शिका आणि छोटे प्रोजेक्ट्स बनवा",
        "वीज कंपन्या, उत्पादन आणि इलेक्ट्रॉनिक्स कंपन्यांमध्ये नोकरी, किंवा GATE (PSU) आणि SSC JE द्वारे सरकारी पदे",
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

  architect: {
    about: {
      en: "Architects design buildings and spaces that are safe, useful and good-looking.",
      mr: "आर्किटेक्ट सुरक्षित, उपयुक्त आणि सुंदर इमारती आणि जागा डिझाइन करतात.",
    },
    skills: {
      en: ["Drawing and sketching", "Creativity and imagination", "Maths and geometry", "AutoCAD / Revit", "Understanding clients"],
      mr: ["चित्रकला आणि स्केचिंग", "सर्जनशीलता आणि कल्पनाशक्ती", "गणित आणि भूमिती", "AutoCAD / Revit", "ग्राहकांच्या गरजा समजणे"],
    },
    roadmap: {
      en: [
        "After 10th: Science (PCM), or a Diploma in Architecture / Civil Engineering",
        "After 12th: B.Arch (5 years) through NATA or JEE Main Paper 2",
        "Learn drawing, model making and design software",
        "Register with the Council of Architecture after the degree",
        "Intern with a firm, build a portfolio, then work for a firm or start your own practice",
      ],
      mr: [
        "10वी नंतर: विज्ञान (PCM), किंवा आर्किटेक्चर / सिव्हिल इंजिनिअरिंग डिप्लोमा",
        "12वी नंतर: NATA किंवा JEE Main Paper 2 द्वारे B.Arch (5 वर्षे)",
        "चित्रकला, मॉडेल बनवणे आणि डिझाइन सॉफ्टवेअर शिका",
        "पदवी नंतर कौन्सिल ऑफ आर्किटेक्चरकडे नोंदणी करा",
        "फर्ममध्ये इंटर्नशिप करा, पोर्टफोलिओ बनवा, मग नोकरी करा किंवा स्वतःची प्रॅक्टिस सुरू करा",
      ],
    },
    exams: {
      en: ["NATA", "JEE Main Paper 2"],
      mr: ["NATA", "JEE Main Paper 2"],
    },
    salary: {
      en: "₹3–6 LPA early career (approx.), grows with experience",
      mr: "सुरुवातीला ₹3–6 लाख प्रति वर्ष (अंदाजे), अनुभवाने वाढते",
    },
  },

  "hotel-hospitality": {
    about: {
      en: "Hospitality professionals run hotels, restaurants, events and travel services and make guests feel welcome.",
      mr: "आतिथ्य क्षेत्रातील व्यावसायिक हॉटेल्स, रेस्टॉरंट्स, कार्यक्रम आणि प्रवास सेवा चालवतात आणि पाहुण्यांचे स्वागत करतात.",
    },
    skills: {
      en: ["Communication and friendliness", "Service mindset", "Cooking or management skills", "Teamwork", "Staying calm under pressure"],
      mr: ["संवाद आणि मनमिळाऊ स्वभाव", "सेवा वृत्ती", "स्वयंपाक किंवा व्यवस्थापन कौशल्ये", "टीमवर्क", "दबावाखाली शांत राहणे"],
    },
    roadmap: {
      en: [
        "After 10th: any stream; build English and communication skills, or take a basic food production course",
        "After 12th (any stream): B.Sc in Hospitality and Hotel Administration through NCHM JEE, or BHM at other colleges",
        "Do compulsory internships in hotels",
        "Start in departments like front office, kitchen, food service or housekeeping",
        "Grow to manager, chef, event planner, airline or cruise roles, or open your own cafe or catering business",
      ],
      mr: [
        "10वी नंतर: कोणतीही शाखा; इंग्रजी आणि संवाद कौशल्य वाढवा, किंवा फूड प्रोडक्शनचा मूलभूत कोर्स करा",
        "12वी नंतर (कोणतीही शाखा): NCHM JEE द्वारे हॉस्पिटॅलिटी आणि हॉटेल ॲडमिनिस्ट्रेशनमध्ये B.Sc, किंवा इतर महाविद्यालयांत BHM",
        "हॉटेल्समध्ये अनिवार्य इंटर्नशिप करा",
        "फ्रंट ऑफिस, किचन, फूड सर्व्हिस किंवा हाउसकीपिंग विभागांत सुरुवात करा",
        "मॅनेजर, शेफ, इव्हेंट प्लॅनर, एअरलाइन किंवा क्रूझ भूमिकांत वाढ करा, किंवा स्वतःचा कॅफे किंवा केटरिंग व्यवसाय सुरू करा",
      ],
    },
    exams: {
      en: ["NCHM JEE", "College entrance / merit-based admission"],
      mr: ["NCHM JEE", "महाविद्यालय प्रवेश / गुणवत्तेवर प्रवेश"],
    },
    salary: {
      en: "₹2.5–5 LPA for freshers (approx.); grows quickly with skill",
      mr: "फ्रेशरसाठी ₹2.5–5 लाख प्रति वर्ष (अंदाजे); कौशल्याने झपाट्याने वाढते",
    },
  },

  "banking-finance": {
    about: {
      en: "Banking and finance professionals manage money, loans, investments and financial services for people and companies.",
      mr: "बँकिंग आणि फायनान्स व्यावसायिक लोक आणि कंपन्यांसाठी पैसा, कर्ज, गुंतवणूक आणि आर्थिक सेवा सांभाळतात.",
    },
    skills: {
      en: ["Numbers and accuracy", "Basic economics", "Customer communication", "Excel", "Honesty and discipline"],
      mr: ["आकडे आणि अचूकता", "अर्थशास्त्राची मूलतत्त्वे", "ग्राहकांशी संवाद", "Excel", "प्रामाणिकपणा आणि शिस्त"],
    },
    roadmap: {
      en: [
        "After 10th or 12th: Commerce is a natural choice, but any stream can enter banking after graduation",
        "Complete graduation (B.Com, BBA, or any degree)",
        "Prepare for bank exams: IBPS and SBI (PO / Clerk), or RBI Grade B for higher roles",
        "Add skills: Excel, basic accounting, and NISM certifications for investment roles",
        "Other routes: MBA in Finance, financial planning, fintech companies, insurance",
      ],
      mr: [
        "10वी किंवा 12वी नंतर: वाणिज्य हा स्वाभाविक पर्याय, पण पदवी नंतर कोणत्याही शाखेतून बँकिंगमध्ये येता येते",
        "पदवी पूर्ण करा (B.Com, BBA किंवा कोणतीही पदवी)",
        "बँक परीक्षांची तयारी करा: IBPS आणि SBI (PO / क्लर्क), किंवा उच्च पदांसाठी RBI Grade B",
        "कौशल्ये जोडा: Excel, मूलभूत अकाउंटिंग, आणि गुंतवणूक पदांसाठी NISM प्रमाणपत्रे",
        "इतर मार्ग: फायनान्समध्ये MBA, फायनान्शियल प्लॅनिंग, फिनटेक कंपन्या, विमा",
      ],
    },
    exams: {
      en: ["IBPS PO / Clerk", "SBI PO / Clerk", "RBI Grade B", "NISM certifications"],
      mr: ["IBPS PO / क्लर्क", "SBI PO / क्लर्क", "RBI Grade B", "NISM प्रमाणपत्रे"],
    },
    salary: {
      en: "₹4–8 LPA for bank officers (approx.); clerk posts are lower",
      mr: "बँक अधिकाऱ्यांसाठी ₹4–8 लाख प्रति वर्ष (अंदाजे); क्लर्क पदांना कमी",
    },
  },

  "digital-marketer": {
    about: {
      en: "Digital marketers help brands grow online using social media, search, content, ads and email.",
      mr: "डिजिटल मार्केटर सोशल मीडिया, सर्च, कंटेंट, जाहिराती आणि ईमेलद्वारे ब्रँड्सची ऑनलाइन वाढ करायला मदत करतात.",
    },
    skills: {
      en: ["Writing and creativity", "Social media and SEO basics", "Analytics and data reading", "Design and video basics", "Understanding what people like"],
      mr: ["लेखन आणि सर्जनशीलता", "सोशल मीडिया आणि SEO ची मूलतत्त्वे", "ॲनालिटिक्स आणि डेटा वाचणे", "डिझाइन आणि व्हिडिओची मूलतत्त्वे", "लोकांना काय आवडते ते समजणे"],
    },
    roadmap: {
      en: [
        "After 10th: start managing a page or channel and learn Canva, basic video editing and writing",
        "After 12th: any graduation (BBA, BA, B.Com, BCA) or a diploma in digital marketing",
        "Learn SEO, social media marketing, Google Ads and analytics through courses and practice",
        "Run real projects for a local shop or college event and build a portfolio",
        "Join an agency as an intern, then grow to specialist, manager, freelancer or start your own agency",
      ],
      mr: [
        "10वी नंतर: एखादे पेज किंवा चॅनेल सांभाळायला सुरुवात करा आणि Canva, मूलभूत व्हिडिओ एडिटिंग व लेखन शिका",
        "12वी नंतर: कोणतीही पदवी (BBA, BA, B.Com, BCA) किंवा डिजिटल मार्केटिंग डिप्लोमा",
        "कोर्स आणि सरावातून SEO, सोशल मीडिया मार्केटिंग, Google Ads आणि ॲनालिटिक्स शिका",
        "स्थानिक दुकान किंवा कॉलेज कार्यक्रमासाठी खरे प्रोजेक्ट्स करा आणि पोर्टफोलिओ बनवा",
        "एजन्सीमध्ये इंटर्न म्हणून सामील व्हा, मग स्पेशालिस्ट, मॅनेजर, फ्रीलान्सर बना किंवा स्वतःची एजन्सी सुरू करा",
      ],
    },
    exams: {
      en: ["No fixed exam", "Optional industry certifications", "Portfolio and results matter most"],
      mr: ["ठराविक परीक्षा नाही", "ऐच्छिक उद्योग प्रमाणपत्रे", "पोर्टफोलिओ आणि निकाल सर्वात महत्त्वाचे"],
    },
    salary: {
      en: "₹2.5–6 LPA for freshers (approx.); freelancers' income varies",
      mr: "फ्रेशरसाठी ₹2.5–6 लाख प्रति वर्ष (अंदाजे); फ्रीलान्सरचे उत्पन्न बदलते",
    },
  },

  psychologist: {
    about: {
      en: "Psychologists and counsellors study behaviour and help people deal with stress, learning, relationships and mental health.",
      mr: "मानसशास्त्रज्ञ आणि समुपदेशक वर्तनाचा अभ्यास करतात आणि लोकांना ताण, शिक्षण, नातेसंबंध आणि मानसिक आरोग्याच्या अडचणींवर मदत करतात.",
    },
    skills: {
      en: ["Listening and empathy", "Communication", "Observation", "Patience", "Keeping things confidential"],
      mr: ["ऐकण्याची क्षमता आणि सहानुभूती", "संवाद कौशल्य", "निरीक्षण", "संयम", "गोपनीयता पाळणे"],
    },
    roadmap: {
      en: [
        "After 10th: Arts (with Psychology if offered) or Science, either works",
        "After 12th: BA or B.Sc in Psychology (3 years)",
        "Then MA or M.Sc in Psychology (2 years), choosing counselling, clinical or industrial / organisational",
        "For clinical practice, follow the RCI registration requirements; get supervised training and internships",
        "Work as a school or career counsellor, in hospitals, NGOs, HR, or open your own practice",
      ],
      mr: [
        "10वी नंतर: कला (उपलब्ध असल्यास मानसशास्त्रासह) किंवा विज्ञान, दोन्ही चालतात",
        "12वी नंतर: मानसशास्त्रात BA किंवा B.Sc (3 वर्षे)",
        "मग मानसशास्त्रात MA किंवा M.Sc (2 वर्षे), समुपदेशन, क्लिनिकल किंवा औद्योगिक / संघटनात्मक निवडा",
        "क्लिनिकल प्रॅक्टिससाठी RCI नोंदणीच्या अटी पाळा; पर्यवेक्षणाखाली प्रशिक्षण आणि इंटर्नशिप करा",
        "शाळा किंवा करिअर समुपदेशक, रुग्णालये, NGO, HR मध्ये काम करा, किंवा स्वतःची प्रॅक्टिस सुरू करा",
      ],
    },
    exams: {
      en: ["CUET-UG", "University entrance (for MA / M.Sc)", "RCI registration (for clinical practice)"],
      mr: ["CUET-UG", "विद्यापीठ प्रवेश (MA / M.Sc साठी)", "RCI नोंदणी (क्लिनिकल प्रॅक्टिससाठी)"],
    },
    salary: {
      en: "₹2.5–6 LPA early on (approx.); private practice varies",
      mr: "सुरुवातीला ₹2.5–6 लाख प्रति वर्ष (अंदाजे); खाजगी प्रॅक्टिसमध्ये बदलते",
    },
  },

  scientist: {
    about: {
      en: "Scientists and researchers ask questions about nature and technology, run experiments and discover new knowledge.",
      mr: "शास्त्रज्ञ आणि संशोधक निसर्ग आणि तंत्रज्ञानाबद्दल प्रश्न विचारतात, प्रयोग करतात आणि नवे ज्ञान शोधतात.",
    },
    skills: {
      en: ["Curiosity and patience", "Maths and logic", "Lab and experiment skills", "Reading research papers", "Writing and presenting"],
      mr: ["जिज्ञासा आणि संयम", "गणित आणि तर्कशास्त्र", "प्रयोगशाळा आणि प्रयोगाचे कौशल्य", "संशोधन पेपर वाचणे", "लेखन आणि सादरीकरण"],
    },
    roadmap: {
      en: [
        "After 10th: Science (PCM or PCB, based on your subject interest)",
        "After 12th: B.Sc, or an integrated BS-MS programme (for example IISER through IAT)",
        "Then M.Sc, and qualify through exams like JAM, GATE or CSIR-UGC NET for research fellowships",
        "PhD at a university or research institute, with publications and lab experience",
        "Careers in research labs, space and defence research, universities and R&D teams in industry",
      ],
      mr: [
        "10वी नंतर: विज्ञान (PCM किंवा PCB, तुमच्या विषयातील आवडीनुसार)",
        "12वी नंतर: B.Sc, किंवा इंटिग्रेटेड BS-MS कार्यक्रम (उदा. IAT द्वारे IISER)",
        "मग M.Sc, आणि संशोधन फेलोशिपसाठी JAM, GATE किंवा CSIR-UGC NET सारख्या परीक्षा उत्तीर्ण करा",
        "विद्यापीठ किंवा संशोधन संस्थेत PhD, प्रकाशने आणि प्रयोगशाळेच्या अनुभवासह",
        "संशोधन प्रयोगशाळा, अंतराळ आणि संरक्षण संशोधन, विद्यापीठे आणि उद्योगांच्या R&D टीममध्ये करिअर",
      ],
    },
    exams: {
      en: ["CUET-UG", "IISER Aptitude Test (IAT)", "JAM", "GATE", "CSIR-UGC NET"],
      mr: ["CUET-UG", "IISER ॲप्टिट्यूड टेस्ट (IAT)", "JAM", "GATE", "CSIR-UGC NET"],
    },
    salary: {
      en: "Government scientist pay scale, or fellowship stipend during research (approx., varies)",
      mr: "सरकारी शास्त्रज्ञांची वेतनश्रेणी, किंवा संशोधनादरम्यान फेलोशिप स्टायपेंड (अंदाजे, बदलते)",
    },
  },

  "social-worker": {
    about: {
      en: "Social workers and NGO professionals help communities with education, health, women and child welfare, and rural development.",
      mr: "समाजसेवक आणि NGO व्यावसायिक शिक्षण, आरोग्य, महिला आणि बाल कल्याण आणि ग्रामीण विकासात समुदायांना मदत करतात.",
    },
    skills: {
      en: ["Empathy and listening", "Communication in local languages", "Organising people and events", "Report writing", "Patience and commitment"],
      mr: ["सहानुभूती आणि ऐकणे", "स्थानिक भाषांमध्ये संवाद", "लोक आणि कार्यक्रम आयोजित करणे", "अहवाल लेखन", "संयम आणि बांधिलकी"],
    },
    roadmap: {
      en: [
        "After 10th: any stream; volunteer in school or local community activities",
        "After 12th: BSW (Bachelor of Social Work), or BA in Sociology or Psychology",
        "Then MSW (Master of Social Work) with field work and internships",
        "Join NGOs, CSR teams of companies, hospitals, schools or government welfare departments",
        "Grow into programme manager, or start your own NGO or social enterprise",
      ],
      mr: [
        "10वी नंतर: कोणतीही शाखा; शाळा किंवा स्थानिक समाजाच्या उपक्रमांत स्वयंसेवक म्हणून सहभागी व्हा",
        "12वी नंतर: BSW (बॅचलर ऑफ सोशल वर्क), किंवा समाजशास्त्र अथवा मानसशास्त्रात BA",
        "मग MSW (मास्टर ऑफ सोशल वर्क), फील्ड वर्क आणि इंटर्नशिपसह",
        "NGO, कंपन्यांचे CSR विभाग, रुग्णालये, शाळा किंवा सरकारी कल्याण विभागांत सामील व्हा",
        "प्रोग्राम मॅनेजर म्हणून वाढ करा, किंवा स्वतःची NGO किंवा सामाजिक उद्योग सुरू करा",
      ],
    },
    exams: {
      en: ["University / college entrance for BSW and MSW", "CUET-UG / CUET-PG where applicable"],
      mr: ["BSW आणि MSW साठी विद्यापीठ / महाविद्यालय प्रवेश", "लागू असल्यास CUET-UG / CUET-PG"],
    },
    salary: {
      en: "₹2–4.5 LPA (approx.); higher in large organisations",
      mr: "₹2–4.5 लाख प्रति वर्ष (अंदाजे); मोठ्या संस्थांमध्ये जास्त",
    },
  },

  cybersecurity: {
    about: {
      en: "Cybersecurity and network engineers protect computers, networks and data from attacks and keep systems running safely.",
      mr: "सायबर सिक्युरिटी आणि नेटवर्क इंजिनिअर संगणक, नेटवर्क आणि डेटाचे हल्ल्यांपासून संरक्षण करतात आणि सिस्टीम्स सुरक्षितपणे चालू ठेवतात.",
    },
    skills: {
      en: ["Networking basics", "Linux and operating systems", "Programming / scripting", "Logical thinking", "Ethics and responsibility"],
      mr: ["नेटवर्किंगची मूलतत्त्वे", "Linux आणि ऑपरेटिंग सिस्टीम्स", "प्रोग्रामिंग / स्क्रिप्टिंग", "तार्किक विचार", "नीतिमत्ता आणि जबाबदारी"],
    },
    roadmap: {
      en: [
        "After 10th: Science (PCM) or a Diploma in Computer / IT Engineering",
        "After 12th: B.E. / B.Tech (CS / IT), BCA or B.Sc IT",
        "After a diploma: Direct Second Year (DSE) admission to B.E. / B.Tech",
        "Learn networking (for example CCNA topics), Linux and the basics of security; practise only on legal training platforms and your own lab",
        "Earn entry-level certifications, do internships, then work as a security analyst, network engineer or in an IT security team",
      ],
      mr: [
        "10वी नंतर: विज्ञान (PCM) किंवा कॉम्प्युटर / IT इंजिनिअरिंग डिप्लोमा",
        "12वी नंतर: B.E. / B.Tech (CS / IT), BCA किंवा B.Sc IT",
        "डिप्लोमा नंतर: B.E. / B.Tech ला थेट द्वितीय वर्ष (DSE) प्रवेश",
        "नेटवर्किंग (उदा. CCNA विषय), Linux आणि सिक्युरिटीची मूलतत्त्वे शिका; सराव फक्त कायदेशीर ट्रेनिंग प्लॅटफॉर्म आणि स्वतःच्या लॅबमध्येच करा",
        "एंट्री-लेव्हल प्रमाणपत्रे मिळवा, इंटर्नशिप करा, मग सिक्युरिटी ॲनालिस्ट, नेटवर्क इंजिनिअर किंवा IT सिक्युरिटी टीममध्ये काम करा",
      ],
    },
    exams: {
      en: ["JEE Main", "MHT-CET", "Industry certifications (for example CCNA, Security+)"],
      mr: ["JEE Main", "MHT-CET", "उद्योग प्रमाणपत्रे (उदा. CCNA, Security+)"],
    },
    salary: {
      en: "₹3.5–8 LPA for freshers (approx.), demand is growing",
      mr: "फ्रेशरसाठी ₹3.5–8 लाख प्रति वर्ष (अंदाजे), मागणी वाढत आहे",
    },
  },
};
