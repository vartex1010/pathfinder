// PathFinder - Fields and pathways after 10th (English + Marathi)
// NOTE: Admission rules, eligibility and exams can change by state and year.
// Students should always confirm on official websites.

export const after10 = [
  {
    id: "science-pcm",
    icon: "⚙️",
    name: { en: "Science (PCM)", mr: "विज्ञान (PCM)" },
    tagline: { en: "Physics, Chemistry, Maths", mr: "भौतिकशास्त्र, रसायनशास्त्र, गणित" },
    duration: { en: "2 years (11th and 12th)", mr: "2 वर्षे (11वी आणि 12वी)" },
    eligibility: {
      en: "10th pass. Good interest in Maths and Science helps a lot.",
      mr: "10वी उत्तीर्ण. गणित आणि विज्ञानात आवड असणे खूप उपयोगी.",
    },
    study: {
      en: ["Physics", "Chemistry", "Mathematics", "English and one more language", "Optional: Computer Science / IT"],
      mr: ["भौतिकशास्त्र", "रसायनशास्त्र", "गणित", "इंग्रजी आणि आणखी एक भाषा", "ऐच्छिक: कॉम्प्युटर सायन्स / IT"],
    },
    suits: {
      en: "Students who enjoy maths, logic, machines and solving problems.",
      mr: "ज्यांना गणित, तर्कशास्त्र, यंत्रे आणि समस्या सोडवणे आवडते अशा विद्यार्थ्यांसाठी.",
    },
    after: {
      en: [
        "B.E. / B.Tech in any engineering branch",
        "B.Sc (Physics, Chemistry, Maths, Computer Science, Statistics) or BCA",
        "Architecture (B.Arch)",
        "NDA for Army, Navy and Air Force officer entry",
        "Pilot and Merchant Navy courses (check eligibility rules)",
      ],
      mr: [
        "कोणत्याही इंजिनिअरिंग शाखेत B.E. / B.Tech",
        "B.Sc (भौतिकशास्त्र, रसायनशास्त्र, गणित, कॉम्प्युटर सायन्स, सांख्यिकी) किंवा BCA",
        "आर्किटेक्चर (B.Arch)",
        "सैन्य, नौदल आणि हवाई दलात अधिकारी होण्यासाठी NDA",
        "पायलट आणि मर्चंट नेव्ही अभ्यासक्रम (पात्रतेचे नियम तपासा)",
      ],
    },
    careers: {
      en: ["Software Engineer", "Mechanical / Civil / Electrical Engineer", "Data Analyst", "Architect", "Defence Officer", "Pilot"],
      mr: ["सॉफ्टवेअर इंजिनिअर", "मेकॅनिकल / सिव्हिल / इलेक्ट्रिकल इंजिनिअर", "डेटा ॲनालिस्ट", "आर्किटेक्ट", "संरक्षण अधिकारी", "पायलट"],
    },
    exams: {
      en: ["JEE Main", "MHT-CET", "NATA (architecture)", "NDA", "CUET-UG"],
      mr: ["JEE Main", "MHT-CET", "NATA (आर्किटेक्चर)", "NDA", "CUET-UG"],
    },
  },

  {
    id: "science-pcb",
    icon: "🩺",
    name: { en: "Science (PCB)", mr: "विज्ञान (PCB)" },
    tagline: { en: "Physics, Chemistry, Biology", mr: "भौतिकशास्त्र, रसायनशास्त्र, जीवशास्त्र" },
    duration: { en: "2 years (11th and 12th)", mr: "2 वर्षे (11वी आणि 12वी)" },
    eligibility: {
      en: "10th pass. Interest in Biology and healthcare helps.",
      mr: "10वी उत्तीर्ण. जीवशास्त्र आणि आरोग्य क्षेत्रात आवड असणे उपयोगी.",
    },
    study: {
      en: ["Physics", "Chemistry", "Biology", "English and one more language"],
      mr: ["भौतिकशास्त्र", "रसायनशास्त्र", "जीवशास्त्र", "इंग्रजी आणि आणखी एक भाषा"],
    },
    suits: {
      en: "Students curious about the human body, health, nature and helping people.",
      mr: "ज्यांना मानवी शरीर, आरोग्य, निसर्ग आणि लोकांना मदत करणे यात रस आहे अशांसाठी.",
    },
    after: {
      en: [
        "MBBS, BDS, BAMS, BHMS (through NEET-UG)",
        "B.Sc Nursing, Physiotherapy (BPT), B.Pharm and other paramedical courses",
        "B.Sc in Biotechnology, Microbiology, Zoology, Botany",
        "B.Sc Agriculture and Veterinary courses",
        "Research and teaching after a Master's degree",
      ],
      mr: [
        "MBBS, BDS, BAMS, BHMS (NEET-UG द्वारे)",
        "B.Sc नर्सिंग, फिजिओथेरपी (BPT), B.Pharm आणि इतर पॅरामेडिकल अभ्यासक्रम",
        "बायोटेक्नॉलॉजी, मायक्रोबायोलॉजी, झूलॉजी, बॉटनीमध्ये B.Sc",
        "B.Sc कृषी आणि पशुवैद्यकीय अभ्यासक्रम",
        "पदव्युत्तर पदवी नंतर संशोधन आणि अध्यापन",
      ],
    },
    careers: {
      en: ["Doctor", "Dentist", "Nurse", "Pharmacist", "Physiotherapist", "Biotechnologist", "Veterinarian"],
      mr: ["डॉक्टर", "दंतवैद्य", "नर्स", "फार्मासिस्ट", "फिजिओथेरपिस्ट", "बायोटेक्नॉलॉजिस्ट", "पशुवैद्य"],
    },
    exams: {
      en: ["NEET-UG", "MHT-CET (PCB group)", "CUET-UG"],
      mr: ["NEET-UG", "MHT-CET (PCB गट)", "CUET-UG"],
    },
  },

  {
    id: "commerce",
    icon: "📊",
    name: { en: "Commerce", mr: "वाणिज्य (Commerce)" },
    tagline: { en: "Accounts, Business, Economics", mr: "अकाउंट्स, व्यवसाय, अर्थशास्त्र" },
    duration: { en: "2 years (11th and 12th)", mr: "2 वर्षे (11वी आणि 12वी)" },
    eligibility: {
      en: "10th pass. Liking for numbers and business helps. Maths is optional.",
      mr: "10वी उत्तीर्ण. आकडे आणि व्यवसायाची आवड उपयोगी. गणित ऐच्छिक.",
    },
    study: {
      en: ["Accountancy", "Business Studies", "Economics", "Maths (optional)", "English and one more language"],
      mr: ["अकाउंटन्सी", "बिझनेस स्टडीज", "अर्थशास्त्र", "गणित (ऐच्छिक)", "इंग्रजी आणि आणखी एक भाषा"],
    },
    suits: {
      en: "Students interested in money, business, banking and management.",
      mr: "ज्यांना पैसा, व्यवसाय, बँकिंग आणि व्यवस्थापनात रस आहे अशांसाठी.",
    },
    after: {
      en: [
        "B.Com, BBA, BMS",
        "CA, CS, CMA (professional courses)",
        "Economics, Banking and Insurance courses",
        "Law (BA LLB / BBA LLB, open to any stream)",
        "Hotel Management (open to any stream)",
        "MBA after graduation",
      ],
      mr: [
        "B.Com, BBA, BMS",
        "CA, CS, CMA (व्यावसायिक अभ्यासक्रम)",
        "अर्थशास्त्र, बँकिंग आणि विमा अभ्यासक्रम",
        "कायदा (BA LLB / BBA LLB, कोणत्याही शाखेतून)",
        "हॉटेल मॅनेजमेंट (कोणत्याही शाखेतून)",
        "पदवी नंतर MBA",
      ],
    },
    careers: {
      en: ["Chartered Accountant", "Accountant", "Banker", "Business Manager", "Financial Analyst", "Entrepreneur"],
      mr: ["चार्टर्ड अकाउंटंट", "अकाउंटंट", "बँक अधिकारी", "बिझनेस मॅनेजर", "फायनान्शियल ॲनालिस्ट", "उद्योजक"],
    },
    exams: {
      en: ["CA Foundation (ICAI)", "CUET-UG", "MAH-BBA/BMS CET", "CLAT (for law)"],
      mr: ["CA Foundation (ICAI)", "CUET-UG", "MAH-BBA/BMS CET", "CLAT (कायद्यासाठी)"],
    },
  },

  {
    id: "arts",
    icon: "🎨",
    name: { en: "Arts / Humanities", mr: "कला (Arts / Humanities)" },
    tagline: { en: "History, Politics, Languages, Psychology", mr: "इतिहास, राज्यशास्त्र, भाषा, मानसशास्त्र" },
    duration: { en: "2 years (11th and 12th)", mr: "2 वर्षे (11वी आणि 12वी)" },
    eligibility: {
      en: "10th pass. Interest in reading, writing, society and people.",
      mr: "10वी उत्तीर्ण. वाचन, लेखन, समाज आणि माणसांमध्ये आवड.",
    },
    study: {
      en: ["History", "Political Science", "Geography", "Psychology / Sociology", "Languages (Marathi, Hindi, English)"],
      mr: ["इतिहास", "राज्यशास्त्र", "भूगोल", "मानसशास्त्र / समाजशास्त्र", "भाषा (मराठी, हिंदी, इंग्रजी)"],
    },
    suits: {
      en: "Students who like reading, writing, debating, society, creativity and public service.",
      mr: "ज्यांना वाचन, लेखन, चर्चा, समाज, सर्जनशीलता आणि जनसेवा आवडते अशांसाठी.",
    },
    after: {
      en: [
        "BA in any subject",
        "Law (5-year BA LLB)",
        "Journalism and Mass Communication (BJMC)",
        "Teaching: graduation plus B.Ed",
        "Social Work (BSW), Psychology",
        "UPSC / MPSC preparation along with graduation",
        "Design, Fine Arts and Hotel Management (open to any stream)",
      ],
      mr: [
        "कोणत्याही विषयात BA",
        "कायदा (5 वर्षांचा BA LLB)",
        "पत्रकारिता आणि जनसंवाद (BJMC)",
        "शिक्षक: पदवी आणि B.Ed",
        "सोशल वर्क (BSW), मानसशास्त्र",
        "पदवी सोबत UPSC / MPSC ची तयारी",
        "डिझाइन, फाइन आर्ट्स आणि हॉटेल मॅनेजमेंट (कोणत्याही शाखेतून)",
      ],
    },
    careers: {
      en: ["Teacher", "Lawyer", "Journalist", "Civil Servant", "Psychologist", "Social Worker", "Designer"],
      mr: ["शिक्षक", "वकील", "पत्रकार", "नागरी सेवक", "मानसशास्त्रज्ञ", "समाजसेवक", "डिझायनर"],
    },
    exams: {
      en: ["CUET-UG", "CLAT", "MH-CET Law", "UPSC CSE (after graduation)", "MPSC"],
      mr: ["CUET-UG", "CLAT", "MH-CET Law", "UPSC CSE (पदवी नंतर)", "MPSC"],
    },
  },

  {
    id: "diploma-engineering",
    icon: "🛠️",
    name: { en: "Diploma in Engineering (Polytechnic)", mr: "इंजिनिअरिंग डिप्लोमा (पॉलिटेक्निक)" },
    tagline: { en: "Job-ready engineering skills in 3 years", mr: "3 वर्षांत नोकरीसाठी तयार इंजिनिअरिंग कौशल्ये" },
    duration: { en: "3 years", mr: "3 वर्षे" },
    eligibility: {
      en: "10th pass. Admission is usually through the state diploma admission process, based on 10th marks.",
      mr: "10वी उत्तीर्ण. प्रवेश साधारणपणे राज्याच्या डिप्लोमा प्रवेश प्रक्रियेतून, 10वीच्या गुणांवर.",
    },
    study: {
      en: ["Branches: Computer, IT, Mechanical, Civil, Electrical, Electronics & Telecom, Automobile, Chemical and more", "Theory plus a lot of practicals and workshops", "Industrial training"],
      mr: ["शाखा: कॉम्प्युटर, IT, मेकॅनिकल, सिव्हिल, इलेक्ट्रिकल, इलेक्ट्रॉनिक्स आणि टेलिकम्युनिकेशन, ऑटोमोबाईल, केमिकल आणि इतर", "थिअरी सोबत भरपूर प्रॅक्टिकल आणि वर्कशॉप", "औद्योगिक प्रशिक्षण"],
    },
    suits: {
      en: "Hands-on learners who want practical skills and a job earlier.",
      mr: "ज्यांना प्रत्यक्ष कृतीतून शिकायचे आहे आणि लवकर नोकरी हवी आहे अशांसाठी.",
    },
    after: {
      en: [
        "Jobs as junior engineer, technician, supervisor or developer",
        "Direct Second Year (DSE) admission to B.E. / B.Tech",
        "Government jobs such as SSC JE, state engineering services and railways",
        "Start your own workshop or small business",
      ],
      mr: [
        "ज्युनिअर इंजिनिअर, टेक्निशियन, सुपरवायझर किंवा डेव्हलपर म्हणून नोकरी",
        "B.E. / B.Tech ला थेट द्वितीय वर्ष (DSE) प्रवेश",
        "SSC JE, राज्य अभियांत्रिकी सेवा आणि रेल्वे सारख्या सरकारी नोकऱ्या",
        "स्वतःचे वर्कशॉप किंवा छोटा व्यवसाय सुरू करणे",
      ],
    },
    careers: {
      en: ["Junior Engineer", "Technician", "Supervisor", "Developer (Computer / IT)", "Self-employed"],
      mr: ["ज्युनिअर इंजिनिअर", "टेक्निशियन", "सुपरवायझर", "डेव्हलपर (कॉम्प्युटर / IT)", "स्वयंरोजगार"],
    },
    exams: {
      en: ["State diploma admission process", "DSE admission (for B.E. / B.Tech later)", "SSC JE", "Railway exams"],
      mr: ["राज्य डिप्लोमा प्रवेश प्रक्रिया", "DSE प्रवेश (पुढे B.E. / B.Tech साठी)", "SSC JE", "रेल्वे परीक्षा"],
    },
  },

  {
    id: "iti",
    icon: "🔧",
    name: { en: "ITI (Trade courses)", mr: "ITI (ट्रेड अभ्यासक्रम)" },
    tagline: { en: "Learn a skilled trade and start earning", mr: "कौशल्याचा व्यवसाय शिका आणि कमवायला सुरुवात करा" },
    duration: { en: "6 months to 2 years, depending on the trade", mr: "ट्रेडनुसार 6 महिने ते 2 वर्षे" },
    eligibility: {
      en: "8th or 10th pass depending on the trade. Admission is usually merit-based through the state process.",
      mr: "ट्रेडनुसार 8वी किंवा 10वी उत्तीर्ण. प्रवेश साधारणपणे राज्याच्या प्रक्रियेतून गुणवत्तेवर.",
    },
    study: {
      en: ["Trades: Electrician, Fitter, Welder, Motor Mechanic, Plumber, Carpenter, Computer Operator (COPA) and more", "Mostly practical training in workshops", "Apprenticeship in industry"],
      mr: ["ट्रेड्स: इलेक्ट्रिशियन, फिटर, वेल्डर, मोटार मेकॅनिक, प्लंबर, सुतार, कॉम्प्युटर ऑपरेटर (COPA) आणि इतर", "मुख्यतः वर्कशॉपमध्ये प्रॅक्टिकल प्रशिक्षण", "उद्योगात ॲप्रेंटिसशिप"],
    },
    suits: {
      en: "Students who learn by doing and want a skill-based job or their own work early.",
      mr: "जे करून शिकतात आणि लवकर कौशल्यावर आधारित नोकरी किंवा स्वतःचे काम हवे आहे अशांसाठी.",
    },
    after: {
      en: [
        "Jobs in industry, workshops and service centres",
        "Apprenticeship with a company",
        "Self-employment: own workshop or service business",
        "In many cases, admission to the second year of a diploma",
        "Government jobs where ITI is the required qualification",
      ],
      mr: [
        "उद्योग, वर्कशॉप आणि सर्व्हिस सेंटर्समध्ये नोकरी",
        "कंपनीत ॲप्रेंटिसशिप",
        "स्वयंरोजगार: स्वतःचे वर्कशॉप किंवा सर्व्हिस व्यवसाय",
        "अनेक प्रकरणांत डिप्लोमाच्या द्वितीय वर्षाला प्रवेश",
        "ज्या सरकारी नोकऱ्यांना ITI पात्रता लागते तेथे संधी",
      ],
    },
    careers: {
      en: ["Electrician", "Fitter", "Welder", "Motor Mechanic", "Computer Operator"],
      mr: ["इलेक्ट्रिशियन", "फिटर", "वेल्डर", "मोटार मेकॅनिक", "कॉम्प्युटर ऑपरेटर"],
    },
    exams: {
      en: ["ITI admission (merit-based, state process)", "All India Trade Test (NCVT)"],
      mr: ["ITI प्रवेश (गुणवत्तेवर, राज्य प्रक्रिया)", "ऑल इंडिया ट्रेड टेस्ट (NCVT)"],
    },
  },

  {
    id: "diploma-agriculture",
    icon: "🌾",
    name: { en: "Diploma in Agriculture", mr: "कृषी डिप्लोमा" },
    tagline: { en: "Modern farming and agri-business skills", mr: "आधुनिक शेती आणि कृषी-व्यवसाय कौशल्ये" },
    duration: { en: "About 2 years (varies by state)", mr: "सुमारे 2 वर्षे (राज्यानुसार बदलते)" },
    eligibility: {
      en: "10th pass. Admission is usually merit-based through the state agriculture universities.",
      mr: "10वी उत्तीर्ण. प्रवेश साधारणपणे राज्य कृषी विद्यापीठांमार्फत गुणवत्तेवर.",
    },
    study: {
      en: ["Crop production and soil science", "Horticulture and plant protection", "Farm machinery and irrigation", "Agri-business basics"],
      mr: ["पीक उत्पादन आणि मृदाशास्त्र", "फलोत्पादन आणि पीक संरक्षण", "शेती यंत्रे आणि सिंचन", "कृषी-व्यवसायाची मूलतत्त्वे"],
    },
    suits: {
      en: "Students from farming families or anyone interested in farming, food and agri-technology.",
      mr: "शेतकरी कुटुंबातील किंवा शेती, अन्न आणि कृषी-तंत्रज्ञानात रस असलेल्या विद्यार्थ्यांसाठी.",
    },
    after: {
      en: [
        "Jobs as agri assistant, farm manager or in agri-input companies",
        "Start your own farm, nursery or agri-startup",
        "Where available, admission to B.Sc Agriculture (degree)",
        "Work with government agriculture schemes",
      ],
      mr: [
        "कृषी सहाय्यक, फार्म मॅनेजर किंवा कृषी-निविष्ठा कंपन्यांमध्ये नोकरी",
        "स्वतःची शेती, रोपवाटिका किंवा ॲग्री-स्टार्टअप सुरू करणे",
        "उपलब्ध असेल तेथे B.Sc Agriculture (पदवी) ला प्रवेश",
        "सरकारी कृषी योजनांमध्ये काम",
      ],
    },
    careers: {
      en: ["Agri Assistant", "Farm Manager", "Agri-input Dealer", "Agri Entrepreneur"],
      mr: ["कृषी सहाय्यक", "फार्म मॅनेजर", "कृषी-निविष्ठा विक्रेता", "कृषी उद्योजक"],
    },
    exams: {
      en: ["State agriculture diploma admission (merit-based)"],
      mr: ["राज्य कृषी डिप्लोमा प्रवेश (गुणवत्तेवर)"],
    },
  },

  {
    id: "skill-creative",
    icon: "💡",
    name: { en: "Skill & Creative Courses", mr: "स्किल आणि क्रिएटिव्ह कोर्सेस" },
    tagline: { en: "Short courses you can do with or after 10th", mr: "10वी सोबत किंवा नंतर करता येणारे छोटे कोर्सेस" },
    duration: { en: "A few weeks to 1 year", mr: "काही आठवडे ते 1 वर्ष" },
    eligibility: {
      en: "Usually 10th pass or even less. Most need only interest and practice.",
      mr: "साधारणपणे 10वी उत्तीर्ण किंवा त्यापेक्षा कमी. बहुतेकांना फक्त आवड आणि सराव लागतो.",
    },
    study: {
      en: ["Graphic design, video editing, animation", "Web development and coding", "Digital marketing and content creation", "Excel, Tally and GST", "Spoken English and communication"],
      mr: ["ग्राफिक डिझाइन, व्हिडिओ एडिटिंग, ॲनिमेशन", "वेब डेव्हलपमेंट आणि कोडिंग", "डिजिटल मार्केटिंग आणि कंटेंट क्रिएशन", "Excel, Tally आणि GST", "स्पोकन इंग्लिश आणि संवाद कौशल्य"],
    },
    suits: {
      en: "Students who want an income skill alongside 11th / 12th, or who learn well online.",
      mr: "ज्यांना 11वी / 12वी सोबत कमाईचे कौशल्य हवे आहे किंवा जे ऑनलाइन चांगले शिकतात अशांसाठी.",
    },
    after: {
      en: [
        "Freelancing and small projects",
        "Internships and entry-level jobs",
        "Add the skill to any degree for a better job",
        "Build a portfolio and grow step by step",
      ],
      mr: [
        "फ्रीलान्सिंग आणि छोटे प्रोजेक्ट्स",
        "इंटर्नशिप आणि एन्ट्री-लेव्हल नोकऱ्या",
        "कोणत्याही पदवीला हे कौशल्य जोडून चांगली नोकरी",
        "पोर्टफोलिओ बनवून टप्प्याटप्प्याने वाढ",
      ],
    },
    careers: {
      en: ["Graphic Designer", "Video Editor", "Digital Marketer", "Web Developer", "Content Creator"],
      mr: ["ग्राफिक डिझायनर", "व्हिडिओ एडिटर", "डिजिटल मार्केटर", "वेब डेव्हलपर", "कंटेंट क्रिएटर"],
    },
    exams: {
      en: ["Usually none: certificates and portfolio matter", "Choose reputed training providers"],
      mr: ["साधारणपणे नाही: प्रमाणपत्र आणि पोर्टफोलिओ महत्त्वाचे", "नामांकित प्रशिक्षण संस्था निवडा"],
    },
  },
];
