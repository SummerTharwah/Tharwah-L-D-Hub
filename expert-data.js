/* Data and scoring ported from Dr. Magdi Sayed's Tharwah Expert Registration prototype */
window.EXP=(function(){
const T = {
  navy: "#0E2A3A",
  teal: "#12707E",
  tealSoft: "#E5F2F3",
  gold: "#C9A24B",
  goldSoft: "#F7EFDD",
  ink: "#1C2B33",
  mut: "#5E7078",
  line: "#DDE6E8",
  bg: "#F6F8F8",
  white: "#FFFFFF",
  green: "#1E7F4F",
  amber: "#B07C1F",
  red: "#A63D2F",
};

/* ---------- i18n ---------- */
const STR = {
  en: {
    title: "Expert Registration",
    subtitle: "Tharwah Academy Expert Network · 2026",
    steps: ["Type & Personal", "Academic", "Professional", "Specializations", "Documents", "Personality", "Scenarios"],
    stepOf: (a, b) => `Step ${a} of ${b}`,
    next: "Next",
    back: "Back",
    submit: "View My Results",
    langBtn: "العربية",
    required: "Required",
    selectType: "Select Your Expert Type",
    selectTypeHint: "You can select multiple types. Your scenario assessment will follow your primary (first-selected) type.",
    personal: "Personal Information",
    fullEn: "Full Name (English)",
    fullAr: "Full Name (Arabic)",
    mobile: "Mobile Number",
    email: "Email Address",
    nationality: "Nationality",
    residence: "Country of Residence",
    linkedin: "LinkedIn Profile URL",
    bachelor: "Bachelor's Degree",
    master: "Master's Degree (Optional)",
    phd: "PhD (Optional)",
    field: "Field of Study",
    inst: "Institution",
    country: "Country",
    gradYear: "Graduation Year",
    gpa: "GPA / Grade",
    jobTitle: "Current Job Title",
    jobLevel: "Job Level",
    yoe: "Years of Experience",
    availability: "Availability Type",
    seniority: "Highest Seniority Level Trained/Served",
    delivery: "Preferred Delivery Mode",
    cities: "Available Cities",
    sectors: "Sectors of Experience",
    rateMin: "Daily Rate Min (SAR)",
    rateMax: "Daily Rate Max (SAR)",
    domains: "Domains of Expertise (select all that apply)",
    certs: "Professional Certifications",
    otherCerts: "Other Certifications",
    otherCertsPh: "e.g. PROSCI, DISC Certified…",
    commas: "Separate multiple with commas",
    langs: "Languages & Proficiency",
    arabic: "Arabic",
    english: "English",
    otherLang: "Other Language",
    otherLangPh: "Language – Level",
    idExp: "Instructional Design Experience?",
    tvtc: "TVTC Accreditation?",
    ipa: "IPA Experience?",
    yes: "Yes",
    no: "No",
    cv: "Upload CV",
    cvHint: "PDF, DOC, DOCX · Max size: 5MB",
    cvLink: "Or provide a CV link (Google Drive / Dropbox)",
    sample: "Content Sample Link (Optional)",
    sampleHint: "YouTube / Vimeo / Drive link",
    ref1: "Professional Reference 1",
    ref2: "Professional Reference 2 (Optional)",
    refName: "Full Name",
    refTitle: "Title & Organization",
    refEmail: "Email",
    refMobile: "Mobile",
    notes: "Additional Notes (Optional)",
    notesPh: "Any additional information you'd like to share…",
    consent:
      "I consent to Tharwah Academy collecting and processing my personal data — including my assessment responses — in accordance with the Kingdom of Saudi Arabia Personal Data Protection Law (PDPL). I understand assessment results are advisory, form one input among several in the evaluation process, and that I may request access to, correction of, or deletion of my data at any time by contacting privacy@tharwah.net. I confirm the accuracy of all information provided.",
    persTitle: "Work Style Assessment",
    persIntro:
      "The next 20 statements describe how people generally are. Rate how accurately each describes you as you generally are now — honestly, not as you wish to be. There are no right or wrong answers. Takes about 4 minutes.",
    persScale: ["Very Inaccurate", "Moderately Inaccurate", "Neither", "Moderately Accurate", "Very Accurate"],
    persNote: "Based on the Mini-IPIP, a validated public-domain Big Five measure (Donnellan et al., 2006).",
    sjtTitle: "Scenario Judgment",
    sjtIntro: (role) =>
      `These 10 scenarios reflect real situations a ${role} faces at Tharwah Academy. For each, choose the response closest to what you would actually do.`,
    answerAll: "Please answer all items to continue.",
    fillRequired: "Please complete the required fields marked *",
    consentRequired: "Please accept the data-processing consent to continue.",
    resultsTitle: "Your Suitability Summary",
    resultsSub: "Advisory results — one input among several in Tharwah Academy's evaluation. A member of our team will review your full profile.",
    overall: "Overall Suitability",
    persFit: "Personality–Role Fit",
    sjtScore: "Scenario Judgment Score",
    traits: "Your Big Five Profile",
    bandStrong: "Strong Fit",
    bandModerate: "Moderate Fit",
    bandDev: "Development Area",
    forRole: (r) => `for the ${r} role`,
    print: "Print / Save Summary",
    restart: "Start a New Application",
    thanks: "Application received",
    thanksBody:
      "Thank you for applying to the Tharwah Academy Expert Network. Your profile and assessment summary have been recorded. Our team reviews applications within 10 business days.",
    disclaimer:
      "This assessment is advisory. Hiring decisions at Tharwah Academy combine multiple inputs: profile review, credentials verification, interviews, and demonstration sessions. Assessment results alone never determine an outcome.",
    traitNames: {
      O: "Openness",
      C: "Conscientiousness",
      E: "Extraversion",
      A: "Agreeableness",
      ES: "Emotional Stability",
    },
  },
  ar: {
    title: "تسجيل الخبراء",
    subtitle: "شبكة خبراء أكاديمية ثروة · ٢٠٢٦",
    steps: ["النوع والبيانات", "المؤهلات", "المهنية", "التخصصات", "المستندات", "الشخصية", "السيناريوهات"],
    stepOf: (a, b) => `الخطوة ${a} من ${b}`,
    next: "التالي",
    back: "رجوع",
    submit: "عرض نتائجي",
    langBtn: "English",
    required: "مطلوب",
    selectType: "اختر نوع الخبرة",
    selectTypeHint: "يمكنك اختيار أكثر من نوع. سيتبع تقييم السيناريوهات نوعك الأساسي (الاختيار الأول).",
    personal: "المعلومات الشخصية",
    fullEn: "الاسم الكامل (إنجليزي)",
    fullAr: "الاسم الكامل (عربي)",
    mobile: "رقم الجوال",
    email: "البريد الإلكتروني",
    nationality: "الجنسية",
    residence: "بلد الإقامة",
    linkedin: "رابط ملف LinkedIn",
    bachelor: "درجة البكالوريوس",
    master: "درجة الماجستير (اختياري)",
    phd: "الدكتوراه (اختياري)",
    field: "التخصص",
    inst: "الجامعة / المؤسسة",
    country: "الدولة",
    gradYear: "سنة التخرج",
    gpa: "المعدل / التقدير",
    jobTitle: "المسمى الوظيفي الحالي",
    jobLevel: "المستوى الوظيفي",
    yoe: "سنوات الخبرة",
    availability: "نوع التفرغ",
    seniority: "أعلى مستوى إداري تم تدريبه/خدمته",
    delivery: "أسلوب التقديم المفضل",
    cities: "المدن المتاحة",
    sectors: "قطاعات الخبرة",
    rateMin: "الحد الأدنى لليوم (ريال)",
    rateMax: "الحد الأعلى لليوم (ريال)",
    domains: "مجالات الخبرة (اختر كل ما ينطبق)",
    certs: "الشهادات المهنية",
    otherCerts: "شهادات أخرى",
    otherCertsPh: "مثال: PROSCI، DISC…",
    commas: "افصل بين الشهادات بفواصل",
    langs: "اللغات ومستوى الإتقان",
    arabic: "العربية",
    english: "الإنجليزية",
    otherLang: "لغة أخرى",
    otherLangPh: "اللغة – المستوى",
    idExp: "خبرة في التصميم التعليمي؟",
    tvtc: "اعتماد المؤسسة العامة للتدريب التقني؟",
    ipa: "خبرة مع معهد الإدارة العامة؟",
    yes: "نعم",
    no: "لا",
    cv: "رفع السيرة الذاتية",
    cvHint: "PDF أو DOC أو DOCX · الحد الأقصى 5 ميجابايت",
    cvLink: "أو أدخل رابط السيرة الذاتية (Google Drive / Dropbox)",
    sample: "رابط عينة محتوى (اختياري)",
    sampleHint: "رابط YouTube / Vimeo / Drive",
    ref1: "المرجع المهني الأول",
    ref2: "المرجع المهني الثاني (اختياري)",
    refName: "الاسم الكامل",
    refTitle: "المسمى والجهة",
    refEmail: "البريد الإلكتروني",
    refMobile: "الجوال",
    notes: "ملاحظات إضافية (اختياري)",
    notesPh: "أي معلومات إضافية ترغب بمشاركتها…",
    consent:
      "أوافق على قيام أكاديمية ثروة بجمع ومعالجة بياناتي الشخصية — بما في ذلك إجاباتي في التقييم — وفقًا لنظام حماية البيانات الشخصية في المملكة العربية السعودية. أدرك أن نتائج التقييم استرشادية وتمثل مدخلًا واحدًا ضمن عدة مدخلات في عملية التقييم، وأن لي الحق في طلب الاطلاع على بياناتي أو تصحيحها أو حذفها في أي وقت عبر privacy@tharwah.net. وأؤكد صحة جميع المعلومات المقدمة.",
    persTitle: "تقييم أسلوب العمل",
    persIntro:
      "العبارات العشرون التالية تصف كيف يكون الأشخاص عادةً. قيّم مدى دقة وصف كل عبارة لك كما أنت الآن — بصدق، وليس كما تتمنى أن تكون. لا توجد إجابات صحيحة أو خاطئة. يستغرق نحو ٤ دقائق.",
    persScale: ["غير دقيق إطلاقًا", "غير دقيق نوعًا ما", "محايد", "دقيق نوعًا ما", "دقيق جدًا"],
    persNote: "مبني على مقياس Mini-IPIP المعتمد علميًا والمتاح للاستخدام العام (Donnellan et al., 2006).",
    sjtTitle: "تقييم المواقف",
    sjtIntro: (role) => `تعكس هذه السيناريوهات العشرة مواقف حقيقية يواجهها ${role} في أكاديمية ثروة. اختر لكل موقف الاستجابة الأقرب لما ستفعله فعلًا.`,
    answerAll: "يرجى الإجابة على جميع الأسئلة للمتابعة.",
    fillRequired: "يرجى تعبئة الحقول المطلوبة المحددة بعلامة *",
    consentRequired: "يرجى الموافقة على معالجة البيانات للمتابعة.",
    resultsTitle: "ملخص ملاءمتك",
    resultsSub: "نتائج استرشادية — مدخل واحد ضمن عدة مدخلات في تقييم أكاديمية ثروة. سيراجع فريقنا ملفك الكامل.",
    overall: "الملاءمة الإجمالية",
    persFit: "ملاءمة الشخصية للدور",
    sjtScore: "درجة تقييم المواقف",
    traits: "ملفك في العوامل الخمسة الكبرى",
    bandStrong: "ملاءمة قوية",
    bandModerate: "ملاءمة متوسطة",
    bandDev: "مجال للتطوير",
    forRole: (r) => `لدور ${r}`,
    print: "طباعة / حفظ الملخص",
    restart: "بدء طلب جديد",
    thanks: "تم استلام الطلب",
    thanksBody:
      "شكرًا لتقديمك إلى شبكة خبراء أكاديمية ثروة. تم تسجيل ملفك وملخص تقييمك. يراجع فريقنا الطلبات خلال ١٠ أيام عمل.",
    disclaimer:
      "هذا التقييم استرشادي. تعتمد قرارات أكاديمية ثروة على عدة مدخلات: مراجعة الملف، والتحقق من المؤهلات، والمقابلات، والجلسات التجريبية. لا تُحدد النتائج وحدها أي قرار.",
    traitNames: {
      O: "الانفتاح",
      C: "يقظة الضمير",
      E: "الانبساط",
      A: "الوفاق",
      ES: "الاستقرار الانفعالي",
    },
  },
};

/* ---------- EXPERT TYPES ---------- */
const TYPES = [
  { id: "trainer", en: "Trainer", ar: "مدرب", descEn: "Deliver training programs and workshops", descAr: "تقديم البرامج التدريبية وورش العمل", icon: "🎓" },
  { id: "consultant", en: "Consultant", ar: "مستشار", descEn: "Provide advisory and consulting services", descAr: "تقديم الخدمات الاستشارية", icon: "💡" },
  { id: "coach", en: "Coach", ar: "كوتش", descEn: "Executive and professional coaching", descAr: "الكوتشينغ التنفيذي والمهني", icon: "🧭" },
  { id: "assessor", en: "Assessor", ar: "مُقيِّم", descEn: "Assessment and evaluation services", descAr: "خدمات التقييم والقياس", icon: "📋" },
  { id: "facilitator", en: "Facilitator", ar: "مُيسِّر", descEn: "Facilitate workshops and discussions", descAr: "تيسير ورش العمل والنقاشات", icon: "🎙️" },
];

/* ---------- FORM OPTION LISTS ---------- */
const DOMAINS = [
  "Leadership & Team Management", "HR & Talent Management", "Sales & Customer Service", "Financial Management",
  "Project Management (PMP / Agile)", "Digital Transformation & AI", "Communication & Presentation",
  "Strategic Thinking & Business Analysis", "Operational Excellence (Lean / Six Sigma)", "Governance, Compliance & Ethics",
  "Coaching & Professional Mentoring", "Soft Skills Development", "Health & Safety", "Change Management",
  "Entrepreneurship & Innovation", "Nationalization & National Talent Programs", "Mental Health in the Workplace",
  "Marketing, Media & Advertising", "Law, Contracts & Procurement", "Technical & Operational Training",
];
const CERTS = ["PMP", "CIPD Level 5", "CIPD Level 7", "SHRM-CP", "SHRM-SCP", "ICF – ACC", "ICF – PCC", "ICF – MCC", "CPTD (ATD)", "TOT Certified", "Six Sigma Green Belt", "Six Sigma Black Belt", "ILM", "CMI", "CPA / CMA", "CFA"];
const CITIES = ["Riyadh", "Jeddah", "Dammam / Khobar", "Makkah", "Madinah", "Abu Dhabi", "Dubai", "Any City ✈"];
const SECTORS = ["Government", "Banking & Finance", "Healthcare", "Education", "Energy & Oil", "Telecom & Technology", "Retail & Trade", "Manufacturing & Industry", "Construction & Real Estate", "Hospitality & Tourism", "Professional Services", "Non-Profit"];
const SENIORITY = ["C-Suite / Executive Leadership", "Directors", "Managers", "Supervisors", "Individual Contributors"];
const DELIVERY = ["In-person", "Online", "Hybrid"];
const JOB_LEVELS = ["Specialist", "Senior Specialist", "Consultant", "Senior Consultant", "Manager", "Director", "Executive"];
const YOE_OPTS = ["Less than 5 years", "5–10 years", "More than 10 years"];
const AVAIL_OPTS = ["Full-time (Freelance)", "Part-time (Employee + Freelance)", "Project-based"];
const LANG_LEVELS = ["Native", "Fluent", "Professional", "Intermediate", "Basic"];

/* ---------- MINI-IPIP (public domain, Donnellan et al. 2006) ----------
   trait: E, A, C, N (reported as ES), O ; k: +1 normal, -1 reverse   */
const IPIP = [
  { t: "E", k: 1, en: "I am the life of the party.", ar: "أنا روح الحفلة." },
  { t: "A", k: 1, en: "I sympathize with others' feelings.", ar: "أتعاطف مع مشاعر الآخرين." },
  { t: "C", k: 1, en: "I get chores done right away.", ar: "أنجز المهام فورًا." },
  { t: "N", k: 1, en: "I have frequent mood swings.", ar: "تتقلب حالتي المزاجية كثيرًا." },
  { t: "O", k: 1, en: "I have a vivid imagination.", ar: "لدي خيال واسع." },
  { t: "E", k: -1, en: "I don't talk a lot.", ar: "لا أتحدث كثيرًا." },
  { t: "A", k: -1, en: "I am not really interested in others.", ar: "لست مهتمًا فعلًا بالآخرين." },
  { t: "C", k: -1, en: "I often forget to put things back in their proper place.", ar: "كثيرًا ما أنسى إعادة الأشياء إلى مكانها الصحيح." },
  { t: "N", k: -1, en: "I am relaxed most of the time.", ar: "أشعر بالاسترخاء معظم الوقت." },
  { t: "O", k: -1, en: "I have difficulty understanding abstract ideas.", ar: "أجد صعوبة في فهم الأفكار المجردة." },
  { t: "E", k: 1, en: "I talk to a lot of different people at parties.", ar: "أتحدث مع أشخاص كثيرين ومختلفين في المناسبات." },
  { t: "A", k: 1, en: "I feel others' emotions.", ar: "أشعر بمشاعر الآخرين." },
  { t: "C", k: 1, en: "I like order.", ar: "أحب النظام." },
  { t: "N", k: 1, en: "I get upset easily.", ar: "أنزعج بسهولة." },
  { t: "O", k: -1, en: "I am not interested in abstract ideas.", ar: "لا تهمني الأفكار المجردة." },
  { t: "E", k: -1, en: "I keep in the background.", ar: "أفضّل البقاء في الخلفية." },
  { t: "A", k: -1, en: "I am not interested in other people's problems.", ar: "لا تهمني مشكلات الآخرين." },
  { t: "C", k: -1, en: "I make a mess of things.", ar: "أُحدث فوضى في الأمور." },
  { t: "N", k: -1, en: "I seldom feel blue.", ar: "نادرًا ما أشعر بالكآبة." },
  { t: "O", k: -1, en: "I do not have a good imagination.", ar: "ليس لدي خيال جيد." },
];

/* ---------- ROLE WEIGHTS (research blueprint) ---------- */
const WEIGHTS = {
  trainer: { O: 0.2, C: 0.2, E: 0.3, A: 0.1, ES: 0.2 },
  consultant: { O: 0.25, C: 0.3, E: 0.15, A: 0.05, ES: 0.25 },
  coach: { O: 0.15, C: 0.15, E: 0.25, A: 0.25, ES: 0.2 },
  assessor: { O: 0.15, C: 0.35, E: 0.05, A: -0.05, ES: 0.3 },
  facilitator: { O: 0.2, C: 0.2, E: 0.25, A: 0.2, ES: 0.15 },
};

/* ---------- SJT BANKS (10 per role; options carry pts 3/2/1/0, shown shuffled-fixed) ---------- */
const SJT = {
  trainer: [
    { en: "Midway through a full-day workshop, half the participants are on their phones and energy is visibly low.", ar: "في منتصف ورشة عمل ليوم كامل، نصف المشاركين منشغلون بهواتفهم والطاقة منخفضة بوضوح.", opts: [
      { p: 3, en: "Pause, run a short interactive activity, and ask the group what would make the session more useful.", ar: "أتوقف مؤقتًا، وأنفذ نشاطًا تفاعليًا قصيرًا، وأسأل المجموعة عما يجعل الجلسة أكثر فائدة." },
      { p: 2, en: "Direct a few questions at specific participants to pull attention back to the content.", ar: "أوجّه بعض الأسئلة لمشاركين محددين لإعادة الانتباه إلى المحتوى." },
      { p: 1, en: "Continue with the slides as planned to protect the schedule.", ar: "أواصل عرض الشرائح كما هو مخطط للحفاظ على الجدول." },
      { p: 0, en: "Publicly call out the participants who are on their phones.", ar: "أنبّه علنًا المشاركين المنشغلين بهواتفهم." },
    ]},
    { en: "Your projector and slides fail 10 minutes into a session and IT says the fix needs an hour.", ar: "يتعطل العرض بعد ١٠ دقائق من بدء الجلسة، ويخبرك الدعم الفني أن الإصلاح يحتاج ساعة.", opts: [
      { p: 3, en: "Switch to a flipchart/discussion-based version of the same objectives and keep the session moving.", ar: "أنتقل إلى نسخة قائمة على النقاش والسبورة الورقية لنفس الأهداف وأواصل الجلسة." },
      { p: 2, en: "Reorder the agenda: run the group exercise now, slides later.", ar: "أعيد ترتيب الأجندة: أنفذ التمرين الجماعي الآن والشرائح لاحقًا." },
      { p: 1, en: "Give the group a long break until the equipment is fixed.", ar: "أمنح المجموعة استراحة طويلة حتى يُصلح الجهاز." },
      { p: 0, en: "Read the slide content aloud from your laptop word by word.", ar: "أقرأ محتوى الشرائح بصوت عالٍ من جهازي كلمة كلمة." },
    ]},
    { en: "One participant repeatedly challenges your content in a hostile tone in front of the group.", ar: "أحد المشاركين يعترض مرارًا على محتواك بنبرة عدائية أمام المجموعة.", opts: [
      { p: 3, en: "Acknowledge the point calmly, offer evidence, and invite a one-on-one conversation at the break.", ar: "أتقبّل النقطة بهدوء، وأقدم الأدلة، وأدعوه لنقاش ثنائي في الاستراحة." },
      { p: 2, en: "Open the challenge to the group: ask others to share their experience with the concept.", ar: "أفتح الاعتراض للمجموعة: أطلب من الآخرين مشاركة تجاربهم مع المفهوم." },
      { p: 1, en: "Politely tell them the session must move on and there is no time for debate.", ar: "أخبره بلطف أن الجلسة يجب أن تستمر ولا وقت للجدال." },
      { p: 0, en: "Match their tone to show the group you cannot be pushed around.", ar: "أجاريه في نبرته لأُظهر للمجموعة أنني لا أُستفز بسهولة." },
    ]},
    { en: "You discover mid-course that participants range from complete beginners to advanced practitioners.", ar: "تكتشف أثناء الدورة أن مستويات المشاركين تتراوح بين مبتدئين تمامًا وممارسين متقدمين.", opts: [
      { p: 3, en: "Restructure activities into mixed-level pairs and give advanced participants stretch tasks and peer-teaching roles.", ar: "أعيد هيكلة الأنشطة في ثنائيات متفاوتة المستوى وأمنح المتقدمين مهام إثرائية وأدوار تعليم الأقران." },
      { p: 2, en: "Teach to the middle and offer optional extra materials for both ends.", ar: "أدرّس للمستوى المتوسط وأوفر مواد إضافية اختيارية للطرفين." },
      { p: 1, en: "Slow down to the beginners' pace so no one is lost.", ar: "أبطئ الإيقاع لمستوى المبتدئين حتى لا يضيع أحد." },
      { p: 0, en: "Keep the planned pace; those who can't follow can review materials later.", ar: "أحافظ على الإيقاع المخطط؛ ومن لا يستطيع المتابعة يراجع المواد لاحقًا." },
    ]},
    { en: "A participant asks a question and you realize the answer you gave earlier in the day was wrong.", ar: "يسأل مشارك سؤالًا فتدرك أن إجابتك السابقة في اليوم نفسه كانت خاطئة.", opts: [
      { p: 3, en: "Correct it openly with the group, thank the questioner, and explain the right answer.", ar: "أصحح الخطأ علنًا أمام المجموعة، وأشكر السائل، وأشرح الإجابة الصحيحة." },
      { p: 2, en: "Correct it in the next session recap without drawing much attention.", ar: "أصحح المعلومة في ملخص الجلسة التالية دون لفت انتباه كبير." },
      { p: 1, en: "Send the correction by email after the course ends.", ar: "أرسل التصحيح بالبريد الإلكتروني بعد انتهاء الدورة." },
      { p: 0, en: "Avoid revisiting it — admitting mistakes weakens trainer credibility.", ar: "أتجنب العودة إليها — فالاعتراف بالخطأ يضعف مصداقية المدرب." },
    ]},
    { en: "Only 3 of 20 participants completed the pre-work your session design depends on.", ar: "أكمل ٣ فقط من ٢٠ مشاركًا المهام القبلية التي يعتمد عليها تصميم جلستك.", opts: [
      { p: 3, en: "Open with a rapid guided version of the pre-work in trios, then continue the design with light adjustments.", ar: "أبدأ بنسخة سريعة موجّهة من المهام القبلية في مجموعات ثلاثية، ثم أواصل التصميم بتعديلات خفيفة." },
      { p: 2, en: "Summarize the pre-work yourself in 15 minutes, then proceed.", ar: "ألخص المهام القبلية بنفسي في ١٥ دقيقة ثم أتابع." },
      { p: 1, en: "Proceed as designed — those who prepared will carry the discussion.", ar: "أتابع كما هو مصمم — من استعدوا سيقودون النقاش." },
      { p: 0, en: "Express disappointment to the group and shorten the session.", ar: "أعبّر عن خيبة أملي للمجموعة وأختصر الجلسة." },
    ]},
    { en: "In a virtual class, nobody responds when you ask questions; cameras are off and chat is silent.", ar: "في فصل افتراضي، لا يجيب أحد على أسئلتك؛ الكاميرات مغلقة والمحادثة صامتة.", opts: [
      { p: 3, en: "Switch to low-friction interaction: polls, chat-storms with named prompts, and small breakout tasks with clear outputs.", ar: "أنتقل إلى تفاعل منخفض الجهد: استطلاعات، وعصف في المحادثة بأسماء محددة، ومهام غرف فرعية بمخرجات واضحة." },
      { p: 2, en: "Call on participants by name, one at a time, with easy questions.", ar: "أنادي المشاركين بالاسم واحدًا واحدًا بأسئلة سهلة." },
      { p: 1, en: "Continue presenting; some groups simply prefer to listen.", ar: "أواصل العرض؛ بعض المجموعات تفضل الاستماع فقط." },
      { p: 0, en: "Tell the group the session cannot continue unless cameras are on.", ar: "أخبر المجموعة أن الجلسة لن تستمر ما لم تُفتح الكاميرات." },
    ]},
    { en: "Your morning module ran 40 minutes over, and the afternoon holds the content the client cares most about.", ar: "تجاوزت وحدة الصباح وقتها بـ٤٠ دقيقة، وتتضمن الفترة المسائية المحتوى الأهم للعميل.", opts: [
      { p: 3, en: "Trim lower-priority afternoon segments, protect the client-critical content, and tell the group what changed and why.", ar: "أختصر الأجزاء الأقل أولوية مساءً، وأحمي المحتوى الأهم للعميل، وأوضح للمجموعة ما تغير ولماذا." },
      { p: 2, en: "Shorten the lunch break and speed up delivery evenly across all segments.", ar: "أقصّر استراحة الغداء وأسرّع الإيقاع بالتساوي في كل الأجزاء." },
      { p: 1, en: "Deliver everything at the planned depth and simply end late.", ar: "أقدم كل شيء بالعمق المخطط وأُنهي متأخرًا ببساطة." },
      { p: 0, en: "Drop the final module entirely without mentioning it.", ar: "أحذف الوحدة الأخيرة كليًا دون الإشارة إلى ذلك." },
    ]},
    { en: "During a discussion, the conversation drifts into a culturally and politically sensitive area.", ar: "أثناء النقاش، ينجرف الحديث نحو موضوع حساس ثقافيًا وسياسيًا.", opts: [
      { p: 3, en: "Acknowledge the importance of the topic, set a respectful boundary, and redirect to the learning objectives.", ar: "أُقر بأهمية الموضوع، وأضع حدًا محترمًا، وأعيد التوجيه نحو أهداف التعلم." },
      { p: 2, en: "Allow two brief comments, then close the thread and move on.", ar: "أسمح بتعليقين موجزين ثم أغلق النقاش وأتابع." },
      { p: 1, en: "Stay silent and let the discussion run its course.", ar: "ألتزم الصمت وأترك النقاش يأخذ مجراه." },
      { p: 0, en: "Share your own opinion on the issue to settle the debate.", ar: "أشارك رأيي الشخصي في القضية لحسم الجدال." },
    ]},
    { en: "End-of-day feedback says your examples don't fit the participants' industry at all.", ar: "تفيد تقييمات نهاية اليوم بأن أمثلتك لا تناسب قطاع المشاركين إطلاقًا.", opts: [
      { p: 3, en: "Rework tomorrow's examples tonight using participants' own cases gathered at check-in.", ar: "أعيد صياغة أمثلة الغد الليلة مستخدمًا حالات المشاركين أنفسهم التي أجمعها عند الافتتاح." },
      { p: 2, en: "Ask participants tomorrow morning to supply their own examples during exercises.", ar: "أطلب من المشاركين صباح الغد تقديم أمثلتهم أثناء التمارين." },
      { p: 1, en: "Explain tomorrow why the examples are still relevant across industries.", ar: "أشرح غدًا لماذا تظل الأمثلة صالحة عبر القطاعات." },
      { p: 0, en: "Keep the materials as-is — the underlying principles are what matter.", ar: "أُبقي المواد كما هي — المهم هو المبادئ الأساسية." },
    ]},
  ],
  consultant: [
    { en: "Three weeks into a project, the client keeps adding 'small requests' well beyond the agreed scope.", ar: "بعد ثلاثة أسابيع من المشروع، يواصل العميل إضافة «طلبات صغيرة» تتجاوز النطاق المتفق عليه.", opts: [
      { p: 3, en: "Surface the pattern, quantify the impact on timeline and budget, and agree a formal scope revision.", ar: "أوضح النمط، وأحدد أثره على الجدول والميزانية، وأتفق على تعديل رسمي للنطاق." },
      { p: 2, en: "Accept the current requests but state clearly that future additions require change control.", ar: "أقبل الطلبات الحالية مع التوضيح أن أي إضافات مستقبلية تتطلب ضبط تغيير." },
      { p: 1, en: "Absorb the extra work quietly to keep the relationship smooth.", ar: "أستوعب العمل الإضافي بصمت للحفاظ على العلاقة." },
      { p: 0, en: "Refuse each new request flatly, citing the contract.", ar: "أرفض كل طلب جديد رفضًا قاطعًا مستشهدًا بالعقد." },
    ]},
    { en: "The client sponsor strongly disputes your key finding, which your data clearly supports.", ar: "يعترض راعي المشروع بشدة على استنتاجك الرئيسي رغم أن بياناتك تدعمه بوضوح.", opts: [
      { p: 3, en: "Walk them through the evidence trail, explore the source of their concern, and test the finding against their information.", ar: "أستعرض معه سلسلة الأدلة، وأستكشف مصدر اعتراضه، وأختبر الاستنتاج مقابل معلوماته." },
      { p: 2, en: "Present the finding alongside their alternative view in the report, with the evidence for each.", ar: "أعرض الاستنتاج مع وجهة نظره البديلة في التقرير، مع أدلة كل منهما." },
      { p: 1, en: "Soften the wording of the finding so it is easier to accept.", ar: "ألطّف صياغة الاستنتاج ليكون أسهل قبولًا." },
      { p: 0, en: "Remove the finding — the client is paying for the report.", ar: "أحذف الاستنتاج — فالعميل هو من يدفع مقابل التقرير." },
    ]},
    { en: "Halfway through the diagnostic phase, you learn the client's HR data is incomplete and partly unreliable.", ar: "في منتصف مرحلة التشخيص، تكتشف أن بيانات الموارد البشرية لدى العميل ناقصة وغير موثوقة جزئيًا.", opts: [
      { p: 3, en: "Flag the data gaps to the client, agree on supplementary methods (interviews, sampling), and document limitations in the report.", ar: "أُبلغ العميل بفجوات البيانات، وأتفق على أساليب تكميلية (مقابلات، عينات)، وأوثق القيود في التقرير." },
      { p: 2, en: "Proceed with the reliable subset only and narrow the analysis accordingly.", ar: "أتابع بالجزء الموثوق فقط وأضيّق نطاق التحليل تبعًا لذلك." },
      { p: 1, en: "Proceed with all the data and mention reliability briefly in a footnote.", ar: "أتابع بجميع البيانات وأذكر الموثوقية بإيجاز في هامش." },
      { p: 0, en: "Fill the gaps with your own assumptions to keep the timeline.", ar: "أسد الفجوات بافتراضاتي الخاصة حفاظًا على الجدول الزمني." },
    ]},
    { en: "Two senior client stakeholders give you directly conflicting priorities for the same engagement.", ar: "يمنحك اثنان من كبار المسؤولين لدى العميل أولويتين متعارضتين تمامًا لنفس المشروع.", opts: [
      { p: 3, en: "Bring both into a joint session to align on priorities against the project's stated objectives.", ar: "أجمعهما في جلسة مشتركة لمواءمة الأولويات مع أهداف المشروع المعلنة." },
      { p: 2, en: "Escalate to the project sponsor and ask for a documented decision.", ar: "أصعّد الأمر لراعي المشروع وأطلب قرارًا موثقًا." },
      { p: 1, en: "Follow the more senior stakeholder's priority.", ar: "أتبع أولوية المسؤول الأعلى منصبًا." },
      { p: 0, en: "Quietly try to satisfy both, splitting the team's effort.", ar: "أحاول بصمت إرضاء الطرفين بتقسيم جهد الفريق." },
    ]},
    { en: "The client demands a delivery date you are confident the quality standard cannot survive.", ar: "يطلب العميل موعد تسليم تثق بأن معيار الجودة لن يصمد معه.", opts: [
      { p: 3, en: "Present the trade-offs explicitly and propose options: phased delivery, reduced scope, or added resources.", ar: "أعرض المفاضلات بوضوح وأقترح خيارات: تسليم مرحلي، أو نطاق مخفض، أو موارد إضافية." },
      { p: 2, en: "Accept the date but agree in writing which deliverables will be draft-level.", ar: "أقبل الموعد مع الاتفاق كتابيًا على المخرجات التي ستكون بمستوى مسودة." },
      { p: 1, en: "Accept the date and push the team to work extended hours.", ar: "أقبل الموعد وأدفع الفريق للعمل ساعات إضافية." },
      { p: 0, en: "Accept the date, deliver what's possible, and explain later.", ar: "أقبل الموعد، وأسلّم ما يمكن، وأشرح لاحقًا." },
    ]},
    { en: "You notice data in the client's systems suggesting a compliance problem outside your engagement scope.", ar: "تلاحظ بيانات في أنظمة العميل تشير إلى مشكلة امتثال خارج نطاق مشروعك.", opts: [
      { p: 3, en: "Raise it discreetly with your engagement sponsor through the proper channel, documenting what you observed.", ar: "أطرحه بتحفظ مع راعي المشروع عبر القناة الرسمية مع توثيق ما لاحظته." },
      { p: 2, en: "Seek guidance from your firm's leadership before saying anything to the client.", ar: "أطلب توجيهًا من قيادة شركتي قبل إخبار العميل بأي شيء." },
      { p: 1, en: "Mention it informally to a client contact you trust.", ar: "أذكره بشكل غير رسمي لجهة اتصال أثق بها لدى العميل." },
      { p: 0, en: "Ignore it — it is outside your scope and not your responsibility.", ar: "أتجاهله — فهو خارج نطاقي وليس من مسؤوليتي." },
    ]},
    { en: "The sponsor hints they expect your study to validate a decision they have already made.", ar: "يلمّح الراعي إلى أنه يتوقع أن تؤيد دراستك قرارًا اتخذه مسبقًا.", opts: [
      { p: 3, en: "Clarify that your value lies in independent analysis, and agree upfront how divergent findings will be handled.", ar: "أوضح أن قيمتي في التحليل المستقل، وأتفق مسبقًا على كيفية التعامل مع النتائج المخالفة." },
      { p: 2, en: "Proceed neutrally and let the evidence speak in the final report.", ar: "أتابع بحياد وأدع الأدلة تتحدث في التقرير النهائي." },
      { p: 1, en: "Emphasize findings that support their decision and downplay the rest.", ar: "أُبرز النتائج المؤيدة لقرارهم وأقلل من شأن البقية." },
      { p: 0, en: "Shape the study design so it can only confirm their decision.", ar: "أصمم الدراسة بحيث لا يمكنها إلا تأكيد قرارهم." },
    ]},
    { en: "A junior analyst on your team made a calculation error in a deliverable the client already received.", ar: "ارتكب محلل مبتدئ في فريقك خطأً حسابيًا في مخرج استلمه العميل بالفعل.", opts: [
      { p: 3, en: "Inform the client promptly with the corrected version, own the error as the team lead, and coach the analyst privately.", ar: "أُبلغ العميل فورًا بالنسخة المصححة، وأتحمل الخطأ بصفتي قائد الفريق، وأوجّه المحلل على انفراد." },
      { p: 2, en: "Correct it in the next scheduled deliverable with a note about the revision.", ar: "أصحح الخطأ في المخرج المجدول التالي مع ملاحظة عن التعديل." },
      { p: 1, en: "Correct it silently in future versions without flagging it.", ar: "أصححه بصمت في النسخ القادمة دون الإشارة إليه." },
      { p: 0, en: "Tell the client the analyst was responsible and has been dealt with.", ar: "أخبر العميل بأن المحلل هو المسؤول وقد تمت محاسبته." },
    ]},
    { en: "Two of your clients ask for the same week of your time and both engagements are at critical stages.", ar: "يطلب اثنان من عملائك الأسبوع نفسه من وقتك وكلا المشروعين في مرحلة حرجة.", opts: [
      { p: 3, en: "Assess criticality honestly, propose a split plan with clear coverage for each, and communicate early to both.", ar: "أقيّم الأهمية بصدق، وأقترح خطة تقسيم بتغطية واضحة لكل طرف، وأتواصل مبكرًا مع الاثنين." },
      { p: 2, en: "Prioritize by contractual commitments and delegate the other engagement to a capable colleague.", ar: "أرتب الأولوية حسب الالتزامات التعاقدية وأفوّض المشروع الآخر لزميل كفء." },
      { p: 1, en: "Serve the larger client first — revenue matters.", ar: "أخدم العميل الأكبر أولًا — فالإيراد مهم." },
      { p: 0, en: "Tell each client the other doesn't exist and stretch yourself across both quietly.", ar: "أُخفي عن كل عميل وجود الآخر وأوزع نفسي بينهما بصمت." },
    ]},
    { en: "At a dinner, a client executive asks you to share what a competitor of theirs (also your past client) is doing.", ar: "في عشاء عمل، يطلب منك مدير تنفيذي لدى العميل معلومات عما يفعله منافس له (كان عميلًا سابقًا لك).", opts: [
      { p: 3, en: "Decline clearly but graciously, noting that the same confidentiality protects their information too.", ar: "أرفض بوضوح ولباقة، موضحًا أن السرية نفسها تحمي معلوماتهم أيضًا." },
      { p: 2, en: "Share only publicly available information about the competitor.", ar: "أشارك المعلومات المتاحة للعامة فقط عن المنافس." },
      { p: 1, en: "Share general impressions without specific details.", ar: "أشارك انطباعات عامة دون تفاصيل محددة." },
      { p: 0, en: "Share useful specifics — it strengthens this client relationship.", ar: "أشارك تفاصيل مفيدة — فهذا يقوي علاقتي بهذا العميل." },
    ]},
  ],
  coach: [
    { en: "Your coachee arrives late again, engages superficially, and deflects every developmental question.", ar: "يصل المتدرب متأخرًا مجددًا، ويتفاعل سطحيًا، ويتهرب من كل سؤال تطويري.", opts: [
      { p: 3, en: "Name the pattern non-judgmentally, explore what's behind the resistance, and re-contract the coaching goals together.", ar: "أُسمّي النمط دون إصدار أحكام، وأستكشف ما وراء المقاومة، وأعيد التعاقد على أهداف الكوتشينغ معًا." },
      { p: 2, en: "Ask directly whether coaching is something they actually want right now.", ar: "أسأله مباشرة عمّا إذا كان الكوتشينغ شيئًا يريده فعلًا الآن." },
      { p: 1, en: "Continue patiently — resistance usually fades over time.", ar: "أواصل بصبر — فالمقاومة عادةً تتلاشى مع الوقت." },
      { p: 0, en: "Report the poor engagement to their manager.", ar: "أُبلغ مديره بضعف تفاعله." },
    ]},
    { en: "The sponsoring manager asks you to reveal what the coachee discusses in your sessions.", ar: "يطلب منك المدير الراعي كشف ما يناقشه المتدرب في جلساتكما.", opts: [
      { p: 3, en: "Decline, restate the confidentiality agreement, and offer to share only themes the coachee approves.", ar: "أرفض، وأعيد تأكيد اتفاق السرية، وأعرض مشاركة المحاور العامة التي يوافق عليها المتدرب فقط." },
      { p: 2, en: "Suggest a three-way session where the coachee shares progress directly.", ar: "أقترح جلسة ثلاثية يشارك فيها المتدرب تقدمه مباشرة." },
      { p: 1, en: "Share only positive highlights to satisfy the manager.", ar: "أشارك الجوانب الإيجابية فقط لإرضاء المدير." },
      { p: 0, en: "Share the details — the manager is paying for the coaching.", ar: "أشارك التفاصيل — فالمدير هو من يدفع مقابل الكوتشينغ." },
    ]},
    { en: "Your coachee repeatedly says: 'Just tell me what you would do in my situation.'", ar: "يكرر المتدرب قوله: «فقط أخبرني ماذا كنت ستفعل مكاني».", opts: [
      { p: 3, en: "Explain the difference between coaching and advising, then use questions to help them build their own answer.", ar: "أوضح الفرق بين الكوتشينغ وإسداء النصح، ثم أستخدم الأسئلة لمساعدته على بناء إجابته الخاصة." },
      { p: 2, en: "Offer a range of options others have tried, then coach them through choosing.", ar: "أعرض خيارات جربها آخرون، ثم أرافقه في الاختيار بأسلوب الكوتشينغ." },
      { p: 1, en: "Give your recommendation this once to maintain momentum.", ar: "أقدم توصيتي هذه المرة فقط للحفاظ على الزخم." },
      { p: 0, en: "Always give direct advice — that's what they value.", ar: "أقدم النصح المباشر دائمًا — فهذا ما يقدّرونه." },
    ]},
    { en: "You notice the coachee is becoming dependent, checking with you before routine decisions.", ar: "تلاحظ أن المتدرب أصبح اعتماديًا، يستشيرك قبل قراراته الروتينية.", opts: [
      { p: 3, en: "Raise the dependency openly, revisit the goal of self-sufficiency, and redesign sessions to build their autonomy.", ar: "أطرح مسألة الاعتمادية بصراحة، وأعيد التأكيد على هدف الاستقلالية، وأعيد تصميم الجلسات لبناء استقلاله." },
      { p: 2, en: "Gradually space out sessions and reduce between-session contact.", ar: "أباعد بين الجلسات تدريجيًا وأقلل التواصل بينها." },
      { p: 1, en: "Keep answering — availability is part of good coaching support.", ar: "أواصل الإجابة — فالتواجد جزء من دعم الكوتشينغ الجيد." },
      { p: 0, en: "Stop replying to their messages without explanation.", ar: "أتوقف عن الرد على رسائله دون توضيح." },
    ]},
    { en: "In a session, the coachee discloses persistent insomnia, hopelessness, and loss of interest in everything.", ar: "في إحدى الجلسات، يكشف المتدرب عن أرق مستمر وفقدان أمل وفقدان اهتمام بكل شيء.", opts: [
      { p: 3, en: "Respond with care, explain this is beyond coaching's scope, and support a referral to a qualified professional.", ar: "أستجيب باهتمام، وأوضح أن هذا يتجاوز نطاق الكوتشينغ، وأدعم إحالته إلى مختص مؤهل." },
      { p: 2, en: "Pause the coaching goals and check in on their wellbeing before deciding next steps.", ar: "أعلّق أهداف الكوتشينغ وأطمئن على حالته قبل تحديد الخطوات التالية." },
      { p: 1, en: "Continue coaching but choose lighter topics.", ar: "أواصل الكوتشينغ لكن بمواضيع أخف." },
      { p: 0, en: "Offer techniques you read about for managing depression.", ar: "أقدم له أساليب قرأت عنها للتعامل مع الاكتئاب." },
    ]},
    { en: "After six sessions, the coachee has made no visible progress on any agreed goal.", ar: "بعد ست جلسات، لم يحقق المتدرب أي تقدم ملموس في أي هدف متفق عليه.", opts: [
      { p: 3, en: "Review the engagement honestly together: examine goals, approach, fit — and adjust or conclude ethically.", ar: "أراجع معه المسار بصدق: الأهداف والأسلوب ومدى التوافق — ثم نعدّل أو ننهي بشكل مهني." },
      { p: 2, en: "Try a different coaching methodology for the next two sessions.", ar: "أجرب منهجية كوتشينغ مختلفة في الجلستين القادمتين." },
      { p: 1, en: "Keep going — change takes time and pressure is counterproductive.", ar: "أواصل — فالتغيير يحتاج وقتًا والضغط يأتي بنتيجة عكسية." },
      { p: 0, en: "Extend the contract; more sessions mean more chances of progress.", ar: "أمدد العقد؛ فمزيد من الجلسات يعني فرصًا أكبر للتقدم." },
    ]},
    { en: "A prospective coachee turns out to be a close relative of your business partner.", ar: "يتضح أن متدربًا محتملًا قريبٌ مقرب لشريكك في العمل.", opts: [
      { p: 3, en: "Disclose the relationship, assess the conflict openly, and refer them to another qualified coach if objectivity is at risk.", ar: "أفصح عن العلاقة، وأقيّم التعارض بشفافية، وأحيله إلى كوتش مؤهل آخر إذا كانت الموضوعية في خطر." },
      { p: 2, en: "Accept only after both parties agree on strict boundaries in writing.", ar: "أقبل فقط بعد اتفاق الطرفين كتابيًا على حدود صارمة." },
      { p: 1, en: "Accept without mentioning it — you can stay professional.", ar: "أقبل دون ذكر الأمر — يمكنني البقاء محترفًا." },
      { p: 0, en: "Accept and use the family link to build faster rapport.", ar: "أقبل وأستثمر صلة القرابة لبناء ألفة أسرع." },
    ]},
    { en: "Mid-session, the coachee breaks down in tears about a work conflict.", ar: "في منتصف الجلسة، ينهار المتدرب باكيًا بسبب نزاع في العمل.", opts: [
      { p: 3, en: "Slow down, hold the space with empathy, and let them lead when to return to the agenda.", ar: "أُبطئ الإيقاع، وأحتوي الموقف بتعاطف، وأدعه يقرر متى نعود إلى جدول الجلسة." },
      { p: 2, en: "Offer a short break and resume when they feel ready.", ar: "أقترح استراحة قصيرة ونستأنف حين يكون مستعدًا." },
      { p: 1, en: "Gently steer back to the session objectives to restore composure.", ar: "أعيد التوجيه بلطف نحو أهداف الجلسة لاستعادة التماسك." },
      { p: 0, en: "Tell them strong professionals control their emotions at work.", ar: "أخبره أن المحترفين الأقوياء يضبطون مشاعرهم في العمل." },
    ]},
    { en: "The coachee frequently cancels at the last minute, then requests replacement slots in your personal time.", ar: "يلغي المتدرب الجلسات في اللحظة الأخيرة مرارًا، ثم يطلب مواعيد بديلة في وقتك الشخصي.", opts: [
      { p: 3, en: "Address the pattern directly, restate the cancellation policy, and hold the boundary while exploring the cause.", ar: "أواجه النمط مباشرة، وأعيد تأكيد سياسة الإلغاء، وأحافظ على الحد مع استكشاف السبب." },
      { p: 2, en: "Apply the agreed cancellation fee from the next occurrence.", ar: "أطبق رسوم الإلغاء المتفق عليها من المرة القادمة." },
      { p: 1, en: "Accommodate the requests — flexibility keeps clients.", ar: "أستوعب طلباته — فالمرونة تحافظ على العملاء." },
      { p: 0, en: "Cancel on them last-minute once so they feel the impact.", ar: "ألغي عليه مرة في اللحظة الأخيرة ليشعر بالأثر." },
    ]},
    { en: "The HR sponsor pressures you to focus sessions on 'fixing' behaviors the coachee doesn't see as a problem.", ar: "يضغط راعي الموارد البشرية لتركيز الجلسات على «إصلاح» سلوكيات لا يراها المتدرب مشكلة.", opts: [
      { p: 3, en: "Facilitate a three-way contracting conversation to align the coachee's goals with organizational expectations transparently.", ar: "أُيسّر جلسة تعاقد ثلاثية لمواءمة أهداف المتدرب مع توقعات المنظمة بشفافية." },
      { p: 2, en: "Share the feedback themes with the coachee and let them choose whether to work on them.", ar: "أشارك المتدرب محاور الملاحظات وأتركه يقرر إن كان سيعمل عليها." },
      { p: 1, en: "Follow the sponsor's agenda — they commissioned the coaching.", ar: "أتبع أجندة الراعي — فهو من كلّف بالكوتشينغ." },
      { p: 0, en: "Work on the sponsor's agenda covertly without telling the coachee.", ar: "أعمل على أجندة الراعي خفيةً دون إخبار المتدرب." },
    ]},
  ],
  assessor: [
    { en: "A candidate in an assessment center scores exactly on the pass/fail borderline across competencies.", ar: "حصل مرشح في مركز تقييم على درجات عند حد النجاح/الرسوب تمامًا في جميع الجدارات.", opts: [
      { p: 3, en: "Re-examine the documented behavioral evidence against the rubric, item by item, and let the evidence decide.", ar: "أعيد فحص الأدلة السلوكية الموثقة مقابل المعايير بندًا بندًا، وأدع الأدلة تحسم." },
      { p: 2, en: "Request a calibration discussion with a co-assessor before finalizing.", ar: "أطلب جلسة معايرة مع مُقيِّم زميل قبل الاعتماد النهائي." },
      { p: 1, en: "Round up — borderline candidates deserve the benefit of the doubt.", ar: "أرفع الدرجة — فالمرشحون الحديّون يستحقون تفسير الشك لصالحهم." },
      { p: 0, en: "Decide based on your overall gut feeling about the candidate.", ar: "أقرر بناءً على إحساسي العام تجاه المرشح." },
    ]},
    { en: "You realize a candidate reminds you strongly of a colleague you dislike, and it may be coloring your ratings.", ar: "تدرك أن مرشحًا يذكّرك بقوة بزميل لا تحبه، وقد يؤثر ذلك على تقييمك.", opts: [
      { p: 3, en: "Note the potential bias, re-score strictly from recorded evidence, and flag it to the lead assessor for review.", ar: "أدوّن احتمال التحيز، وأعيد التقييم حصرًا من الأدلة المسجلة، وأُعلم كبير المُقيِّمين للمراجعة." },
      { p: 2, en: "Ask another assessor to independently rate this candidate.", ar: "أطلب من مُقيِّم آخر تقييم هذا المرشح بشكل مستقل." },
      { p: 1, en: "Compensate by scoring the candidate slightly higher.", ar: "أعوّض بمنح المرشح درجات أعلى قليلًا." },
      { p: 0, en: "Trust your professional instincts and keep the ratings.", ar: "أثق بحدسي المهني وأُبقي التقييم كما هو." },
    ]},
    { en: "Your co-assessor rates a candidate two levels higher than you on the same exercise.", ar: "منح زميلك المُقيِّم مرشحًا درجتين أعلى منك في نفس التمرين.", opts: [
      { p: 3, en: "Hold a structured calibration: compare the behavioral evidence each of you recorded against the rubric anchors.", ar: "أعقد جلسة معايرة منظمة: نقارن الأدلة السلوكية التي سجلها كل منا مقابل مستويات المعايير." },
      { p: 2, en: "Review the exercise recording together before deciding.", ar: "نراجع تسجيل التمرين معًا قبل اتخاذ القرار." },
      { p: 1, en: "Average the two scores to be fair.", ar: "نأخذ متوسط الدرجتين إنصافًا." },
      { p: 0, en: "Defer to the more senior assessor's rating automatically.", ar: "أعتمد تلقائيًا تقييم المُقيِّم الأقدم." },
    ]},
    { en: "A rejected candidate appeals, claiming your assessment was unfair and demanding a detailed justification.", ar: "يتظلم مرشح مرفوض مدعيًا أن تقييمك كان غير عادل ويطالب بتبرير مفصل.", opts: [
      { p: 3, en: "Provide the documented, evidence-based rationale through the formal appeals process, professionally and completely.", ar: "أقدم المبررات الموثقة القائمة على الأدلة عبر إجراءات التظلم الرسمية بمهنية واكتمال." },
      { p: 2, en: "Offer a feedback meeting explaining the competency gaps observed.", ar: "أعرض جلسة تغذية راجعة أشرح فيها فجوات الجدارات الملحوظة." },
      { p: 1, en: "Send a brief standard letter restating the outcome.", ar: "أرسل خطابًا موجزًا معتادًا يعيد تأكيد النتيجة." },
      { p: 0, en: "Adjust the score slightly to make the appeal go away.", ar: "أعدّل الدرجة قليلًا لإنهاء التظلم." },
    ]},
    { en: "A technical failure wiped part of your notes for one candidate's group exercise.", ar: "أدى عطل تقني إلى فقدان جزء من ملاحظاتك حول تمرين جماعي لأحد المرشحين.", opts: [
      { p: 3, en: "Disclose the gap, rely only on surviving documented evidence, and arrange a supplementary exercise if the evidence is insufficient.", ar: "أُفصح عن الفقد، وأعتمد فقط على الأدلة الموثقة المتبقية، وأرتب تمرينًا تكميليًا إذا كانت الأدلة غير كافية." },
      { p: 2, en: "Cross-check with co-assessors' notes to reconstruct the evidence.", ar: "أراجع ملاحظات المُقيِّمين الزملاء لإعادة بناء الأدلة." },
      { p: 1, en: "Score from memory — the exercise was only this morning.", ar: "أُقيّم من الذاكرة — فالتمرين كان صباح اليوم فقط." },
      { p: 0, en: "Give the candidate a middle score to be safe.", ar: "أمنح المرشح درجة وسطى احتياطًا." },
    ]},
    { en: "The client pushes you to finish assessing 12 candidates in a timeframe suitable for 8.", ar: "يضغط العميل لإنهاء تقييم ١٢ مرشحًا في وقت يكفي لثمانية فقط.", opts: [
      { p: 3, en: "Explain the validity risk, and propose options: extend the schedule, add assessors, or reduce exercises per candidate transparently.", ar: "أشرح خطر ذلك على صدق التقييم، وأقترح خيارات: تمديد الجدول، أو إضافة مُقيِّمين، أو تقليص التمارين بشفافية." },
      { p: 2, en: "Accept but document formally that time pressure may affect assessment depth.", ar: "أقبل مع التوثيق رسميًا أن ضغط الوقت قد يؤثر على عمق التقييم." },
      { p: 1, en: "Compress by shortening each candidate's exercises informally.", ar: "أضغط الوقت باختصار تمارين كل مرشح بشكل غير رسمي." },
      { p: 0, en: "Speed up by scoring impressions rather than documenting evidence.", ar: "أُسرع بالتقييم عبر الانطباعات بدل توثيق الأدلة." },
    ]},
    { en: "A charming, articulate candidate performed weakly on the actual competency exercises.", ar: "مرشح لبق وجذاب قدّم أداءً ضعيفًا في تمارين الجدارات الفعلية.", opts: [
      { p: 3, en: "Score strictly on the documented behavioral evidence, noting the halo-effect risk in your rationale.", ar: "أُقيّم بصرامة وفق الأدلة السلوكية الموثقة، مع الإشارة إلى خطر تأثير الهالة في مبرراتي." },
      { p: 2, en: "Ask a co-assessor to verify your ratings before submitting.", ar: "أطلب من مُقيِّم زميل التحقق من درجاتي قبل الاعتماد." },
      { p: 1, en: "Nudge scores up slightly — presence and communication matter in real jobs.", ar: "أرفع الدرجات قليلًا — فالحضور والتواصل مهمان في الوظائف الحقيقية." },
      { p: 0, en: "Rate them highly — such impressive people always succeed.", ar: "أمنحه درجات عالية — فمثل هؤلاء المميزين ينجحون دائمًا." },
    ]},
    { en: "You suspect a psychometric tool in the battery disadvantages candidates from certain cultural backgrounds.", ar: "تشك في أن إحدى أدوات القياس النفسي في الحزمة تُجحف بمرشحين من خلفيات ثقافية معينة.", opts: [
      { p: 3, en: "Raise the concern formally with the assessment owner, citing the observed pattern, and recommend a bias review before further use.", ar: "أرفع الملاحظة رسميًا لمالك التقييم مع ذكر النمط الملحوظ، وأوصي بمراجعة التحيز قبل الاستخدام مجددًا." },
      { p: 2, en: "Weight that tool lower in your integration until it is reviewed.", ar: "أُخفّض وزن تلك الأداة في التقييم التكاملي حتى تتم مراجعتها." },
      { p: 1, en: "Continue using it — it was validated by the provider.", ar: "أواصل استخدامها — فقد اعتمدتها الجهة المزودة." },
      { p: 0, en: "Quietly adjust affected candidates' scores upward yourself.", ar: "أعدّل بنفسي درجات المرشحين المتأثرين رفعًا دون إعلان." },
    ]},
    { en: "You must deliver difficult development feedback to an internal candidate who expected promotion.", ar: "عليك تقديم تغذية راجعة تطويرية صعبة لمرشح داخلي كان يتوقع الترقية.", opts: [
      { p: 3, en: "Deliver it privately with specific behavioral evidence, balanced strengths, and a concrete development path.", ar: "أقدمها على انفراد بأدلة سلوكية محددة، مع نقاط القوة، ومسار تطوير ملموس." },
      { p: 2, en: "Deliver the evidence factually and refer them to HR for development planning.", ar: "أعرض الأدلة بموضوعية وأحيله إلى الموارد البشرية لخطة التطوير." },
      { p: 1, en: "Soften the message heavily so they leave feeling positive.", ar: "ألطّف الرسالة كثيرًا ليغادر بشعور إيجابي." },
      { p: 0, en: "Send the report by email to avoid an uncomfortable meeting.", ar: "أرسل التقرير بالبريد الإلكتروني لتجنب اجتماع محرج." },
    ]},
    { en: "In panel calibration, the majority wants to pass a candidate whose evidence you believe falls clearly short.", ar: "في جلسة معايرة اللجنة، تريد الأغلبية تنجيح مرشح تعتقد أن أدلته قاصرة بوضوح.", opts: [
      { p: 3, en: "Present your documented evidence against the standards, argue your case, and ensure your dissent is recorded if outvoted.", ar: "أعرض أدلتي الموثقة مقابل المعايير، وأدافع عن موقفي، وأضمن تسجيل اعتراضي إذا صوّتت الأغلبية ضدي." },
      { p: 2, en: "Request additional evidence or a supplementary exercise before the panel decides.", ar: "أطلب أدلة إضافية أو تمرينًا تكميليًا قبل قرار اللجنة." },
      { p: 1, en: "Go along with the majority — consensus is how panels work.", ar: "أساير الأغلبية — فالإجماع هو أساس عمل اللجان." },
      { p: 0, en: "Change your scores to match the group and avoid friction.", ar: "أُغيّر درجاتي لمجاراة المجموعة وتجنب الاحتكاك." },
    ]},
  ],
  facilitator: [
    { en: "One participant dominates every discussion; others have visibly stopped contributing.", ar: "يهيمن أحد المشاركين على كل نقاش؛ وتوقف الآخرون عن المشاركة بشكل ملحوظ.", opts: [
      { p: 3, en: "Introduce structured turn-taking (rounds, written input, timeboxes) that rebalances airtime without singling anyone out.", ar: "أُدخل آلية أدوار منظمة (جولات، مساهمات مكتوبة، أوقات محددة) تعيد توازن المشاركة دون إحراج أحد." },
      { p: 2, en: "Thank them for their energy and explicitly invite quieter voices by name.", ar: "أشكره على حماسه وأدعو الأصوات الأهدأ بالاسم صراحةً." },
      { p: 1, en: "Speak to them privately at the break about giving space.", ar: "أتحدث معه على انفراد في الاستراحة عن إفساح المجال." },
      { p: 0, en: "Interrupt them mid-sentence and say others need to talk now.", ar: "أقاطعه في منتصف حديثه وأقول إن على الآخرين التحدث الآن." },
    ]},
    { en: "Two participants get into a heated personal argument in front of the group.", ar: "يدخل مشاركان في جدال شخصي محتدم أمام المجموعة.", opts: [
      { p: 3, en: "Intervene calmly, separate the issue from the persons, restate ground rules, and refocus the group on the shared task.", ar: "أتدخل بهدوء، وأفصل القضية عن الأشخاص، وأعيد تأكيد قواعد النقاش، وأعيد تركيز المجموعة على المهمة المشتركة." },
      { p: 2, en: "Call a short break and speak with both individually before resuming.", ar: "أعلن استراحة قصيرة وأتحدث مع كل منهما على حدة قبل الاستئناف." },
      { p: 1, en: "Let them finish — the group can learn from watching conflict resolve.", ar: "أدعهما ينهيان — فقد تتعلم المجموعة من مشاهدة حل النزاع." },
      { p: 0, en: "Declare whose argument is right so the group can move on.", ar: "أعلن مَن على حق لتتمكن المجموعة من المتابعة." },
    ]},
    { en: "The workshop discussion has drifted 30 minutes into a topic unrelated to the session's purpose.", ar: "انحرف نقاش الورشة ٣٠ دقيقة نحو موضوع لا علاقة له بغرض الجلسة.", opts: [
      { p: 3, en: "Acknowledge the topic's value, park it visibly on a 'parking lot,' and steer back to the objective with a time check.", ar: "أُقرّ بقيمة الموضوع، وأضعه بشكل مرئي في «قائمة الانتظار»، وأعيد التوجيه نحو الهدف مع تنبيه زمني." },
      { p: 2, en: "Ask the group to vote: continue this thread or return to the agenda.", ar: "أطلب من المجموعة التصويت: مواصلة هذا النقاش أم العودة إلى الأجندة." },
      { p: 1, en: "Wait for a natural pause and then quietly change the subject.", ar: "أنتظر توقفًا طبيعيًا ثم أُغيّر الموضوع بهدوء." },
      { p: 0, en: "Announce the discussion is a waste of the workshop's time.", ar: "أُعلن أن هذا النقاش مضيعة لوقت الورشة." },
    ]},
    { en: "You ask an open question and the room goes completely silent for a long, uncomfortable moment.", ar: "تطرح سؤالًا مفتوحًا فيسود صمت تام ومحرج لفترة طويلة.", opts: [
      { p: 3, en: "Hold the silence briefly, then shift to think-pair-share so people form answers safely before speaking.", ar: "أحتمل الصمت لحظة، ثم أنتقل إلى أسلوب فكّر-ناقش-شارك ليصوغ الجميع إجاباتهم بأمان قبل التحدث." },
      { p: 2, en: "Rephrase the question more concretely with an example.", ar: "أعيد صياغة السؤال بشكل أكثر تحديدًا مع مثال." },
      { p: 1, en: "Answer it yourself and continue the session.", ar: "أجيب عنه بنفسي وأواصل الجلسة." },
      { p: 0, en: "Pick a random participant and insist they answer.", ar: "أختار مشاركًا عشوائيًا وأُصرّ على أن يجيب." },
    ]},
    { en: "The group is split 50/50 on a key decision and the workshop ends in one hour.", ar: "انقسمت المجموعة بالتساوي حول قرار رئيسي وتنتهي الورشة خلال ساعة.", opts: [
      { p: 3, en: "Clarify the decision criteria first, test each option against them, and use a structured method (e.g., weighted vote) to converge.", ar: "أوضح معايير القرار أولًا، وأختبر كل خيار مقابلها، وأستخدم أسلوبًا منظمًا (كالتصويت الموزون) للوصول إلى قرار." },
      { p: 2, en: "Identify what both sides agree on and build the decision from that base.", ar: "أحدد نقاط اتفاق الطرفين وأبني القرار من تلك القاعدة." },
      { p: 1, en: "Extend the debate and let the meeting run over.", ar: "أُطيل النقاش وأترك الاجتماع يتجاوز وقته." },
      { p: 0, en: "Make the decision yourself since the group cannot.", ar: "أتخذ القرار بنفسي ما دامت المجموعة عاجزة." },
    ]},
    { en: "The most senior person in the room starts redirecting your agenda toward their own priorities.", ar: "يبدأ أعلى الحاضرين منصبًا بتحويل أجندتك نحو أولوياته الخاصة.", opts: [
      { p: 3, en: "Acknowledge their priorities, link them to the agreed objectives, and negotiate openly what the group's time serves today.", ar: "أُقرّ بأولوياته، وأربطها بالأهداف المتفق عليها، وأتفاوض بشفافية على ما سيخدمه وقت المجموعة اليوم." },
      { p: 2, en: "Offer a dedicated slot at the end for their topics if time allows.", ar: "أخصص وقتًا في النهاية لموضوعاته إذا سمح الوقت." },
      { p: 1, en: "Follow their lead — seniority sets the real agenda.", ar: "أُجاريه — فالمنصب هو من يحدد الأجندة الفعلية." },
      { p: 0, en: "Tell them firmly in front of everyone that you run this workshop.", ar: "أخبره بحزم أمام الجميع أنني من يدير هذه الورشة." },
    ]},
    { en: "You sense participants are withholding honest views because their manager is in the room.", ar: "تشعر أن المشاركين يحجبون آراءهم الصادقة لوجود مديرهم في القاعة.", opts: [
      { p: 3, en: "Switch to anonymous input methods (cards, digital polls) and consider negotiating manager-free segments.", ar: "أنتقل إلى أساليب مساهمة مجهولة (بطاقات، استطلاعات رقمية) وأدرس التفاوض على فقرات دون حضور المدير." },
      { p: 2, en: "Reinforce ground rules of psychological safety and confidentiality explicitly.", ar: "أُعيد التأكيد صراحةً على قواعد الأمان النفسي والسرية." },
      { p: 1, en: "Continue as planned — you can't control room dynamics.", ar: "أواصل كما هو مخطط — فلا يمكنني التحكم في ديناميكيات القاعة." },
      { p: 0, en: "Announce to the room that people seem afraid of the manager.", ar: "أُعلن للقاعة أن الحضور يبدون خائفين من المدير." },
    ]},
    { en: "With three agenda items left, you realize you have time for only one.", ar: "تبقى ثلاثة بنود في الأجندة، وتدرك أن الوقت يكفي لواحد فقط.", opts: [
      { p: 3, en: "Be transparent with the group, prioritize together against the workshop's objective, and agree how the rest will be handled.", ar: "أكون شفافًا مع المجموعة، ونحدد الأولوية معًا وفق هدف الورشة، ونتفق على كيفية معالجة البقية." },
      { p: 2, en: "Pick the item most critical to the sponsor's goal and defer the others with a follow-up plan.", ar: "أختار البند الأهم لهدف الراعي وأؤجل البقية مع خطة متابعة." },
      { p: 1, en: "Rush through all three superficially so nothing is skipped.", ar: "أمرّ على الثلاثة سطحيًا حتى لا يُهمل شيء." },
      { p: 0, en: "Continue at the same pace and let the session end wherever it ends.", ar: "أواصل بالإيقاع نفسه وأدع الجلسة تنتهي حيثما انتهت." },
    ]},
    { en: "Persistent side conversations in one corner are distracting the whole room.", ar: "أحاديث جانبية مستمرة في إحدى الزوايا تشتت القاعة بأكملها.", opts: [
      { p: 3, en: "Move physically toward that area while facilitating, and channel their energy with a direct task or question to that table.", ar: "أتحرك جسديًا نحو تلك المنطقة أثناء التيسير، وأوجه طاقتهم بمهمة أو سؤال مباشر لتلك الطاولة." },
      { p: 2, en: "Pause and silently wait until the room settles.", ar: "أتوقف وأنتظر بصمت حتى تهدأ القاعة." },
      { p: 1, en: "Raise your voice to talk over the chatter.", ar: "أرفع صوتي لأتجاوز الضجيج." },
      { p: 0, en: "Stop the session and scold the talkers by name.", ar: "أوقف الجلسة وأوبخ المتحدثين بالاسم." },
    ]},
    { en: "You discover mid-workshop that a participant is quietly working to make the initiative fail.", ar: "تكتشف أثناء الورشة أن أحد المشاركين يعمل بهدوء على إفشال المبادرة.", opts: [
      { p: 3, en: "Surface concerns legitimately: invite risks and objections openly so hidden resistance becomes discussable material.", ar: "أُخرج المخاوف إلى العلن بطريقة مشروعة: أدعو لطرح المخاطر والاعتراضات صراحةً لتصبح المقاومة الخفية مادة قابلة للنقاش." },
      { p: 2, en: "Speak with them privately at the break to understand their position.", ar: "أتحدث معه على انفراد في الاستراحة لفهم موقفه." },
      { p: 1, en: "Report them to the sponsor after the workshop.", ar: "أُبلغ الراعي عنه بعد الورشة." },
      { p: 0, en: "Expose their behavior to the group to neutralize them.", ar: "أفضح سلوكه أمام المجموعة لتحييده." },
    ]},
  ],
};

/* ---------- helpers ---------- */
const bandOf = (v) => (v >= 70 ? "strong" : v >= 45 ? "moderate" : "dev");
const bandColor = { strong: T.green, moderate: T.amber, dev: T.red };

function computeTraits(ans) {
  // ans: array of 20 values 1-5 (or null)
  const sums = { E: [], A: [], C: [], N: [], O: [] };
  IPIP.forEach((it, i) => {
    const raw = ans[i];
    if (raw == null) return;
    const v = it.k === 1 ? raw : 6 - raw;
    sums[it.t].push(v);
  });
  const mean = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 3);
  const to100 = (m) => Math.round(((m - 1) / 4) * 100);
  return {
    O: to100(mean(sums.O)),
    C: to100(mean(sums.C)),
    E: to100(mean(sums.E)),
    A: to100(mean(sums.A)),
    ES: to100(6 - mean(sums.N) - 1 + 1), // ES = reverse of N mean → (6 - meanN) mapped
  };
}
// cleaner ES computation
function computeTraitsFixed(ans) {
  const buckets = { E: [], A: [], C: [], N: [], O: [] };
  IPIP.forEach((it, i) => {
    const raw = ans[i];
    if (raw == null) return;
    buckets[it.t].push(it.k === 1 ? raw : 6 - raw);
  });
  const mean = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 3);
  const to100 = (m) => Math.round(((m - 1) / 4) * 100);
  const nMean = mean(buckets.N);
  return {
    O: to100(mean(buckets.O)),
    C: to100(mean(buckets.C)),
    E: to100(mean(buckets.E)),
    A: to100(mean(buckets.A)),
    ES: to100(6 - nMean), // ES mean = 6 - N mean
  };
}

function roleFit(traits, role) {
  const w = WEIGHTS[role];
  const posSum = Object.values(w).filter((x) => x > 0).reduce((a, b) => a + b, 0);
  let s = 0;
  for (const k of ["O", "C", "E", "A", "ES"]) {
    const wt = w[k];
    s += wt > 0 ? wt * traits[k] : wt * (traits[k] - 50); // negative weight penalizes only above-midpoint
  }
  return Math.max(0, Math.min(100, Math.round(s / posSum)));
}


const AR_MAP = {
    "Riyadh": "الرياض", "Jeddah": "جدة", "Dammam / Khobar": "الدمام / الخبر", "Makkah": "مكة", "Madinah": "المدينة",
    "Abu Dhabi": "أبوظبي", "Dubai": "دبي", "Any City ✈": "أي مدينة ✈",
    "In-person": "حضوري", "Online": "عن بُعد", "Hybrid": "مدمج",
    "C-Suite / Executive Leadership": "القيادات التنفيذية العليا", "Directors": "مدراء الإدارات", "Managers": "المدراء", "Supervisors": "المشرفون", "Individual Contributors": "الموظفون الأفراد",
    "Government": "حكومي", "Banking & Finance": "البنوك والمالية", "Healthcare": "الرعاية الصحية", "Education": "التعليم", "Energy & Oil": "الطاقة والنفط",
    "Telecom & Technology": "الاتصالات والتقنية", "Retail & Trade": "التجزئة والتجارة", "Manufacturing & Industry": "التصنيع والصناعة",
    "Construction & Real Estate": "الإنشاءات والعقار", "Hospitality & Tourism": "الضيافة والسياحة", "Professional Services": "الخدمات المهنية", "Non-Profit": "غير الربحي",
    "Yes": "نعم", "No": "لا",
  };
return {STR,TYPES,DOMAINS,CERTS,CITIES,SECTORS,SENIORITY,DELIVERY,JOB_LEVELS,YOE_OPTS,AVAIL_OPTS,LANG_LEVELS,IPIP,WEIGHTS,SJT,AR_MAP,bandOf,computeTraits:computeTraitsFixed,roleFit};
})();
