/* =====================================================================
   ملف المحتوى — كل نصوص الموقع هون.
   عدّل النصوص بين علامات التنصيص "..." بس، وخلّي الفواصل والأقواس زي ما هي.
   الملفات (فيديو/صور) بتنحط بمجلد media بنفس الأسماء المكتوبة تحت.
   أي ملف مش موجود بيظهر مكانه مربع فيه مساره — يعني لسا بدك تحطه.

   اللغة: الموقع حالياً إنجليزي (lang: "en", dir: "ltr").
   النسخة العربية القديمة محفوظة بملف data.ar.js — لترجعها: بدّل اسم الملفين.
   ===================================================================== */

window.SITE = {
  lang: "en",
  dir: "ltr",

  /* ---------- الهوية ---------- */
  name: "Ahmad Alrefai",                  // الاسم بالهيدر
  nameAr: "Ahmad Alrefai",                // الاسم بقسم (About)
  role: "Videographer · Video Editor",    // مسمّاك المهني
  year: "2026",
  logo: "brand/logo.png",                 // لو مش موجود بيظهر اسمك نص

  /* ---------- عدّاد الزوار (GoatCounter) ----------
     اسم حسابك على goatcounter.com. فاضي "" = العداد مطفي.
     الإحصائيات بتشوفها على: https://ahmadalrefai515.goatcounter.com      */
  analytics: "ahmadalrefai515",

  /* ---------- نصوص الواجهة (الأزرار والعناوين الصغيرة) ---------- */
  ui: {
    skip: "Skip to projects",
    toTop: "Back to top",
    open: "Open",
    copy: "Copy",
    copied: "Copied ✓",
    copyFail: "Copy failed",
    role: "Role",
    task: "Task",
    result: "Result",
    tools: "Tools",
    watch: "Watch with sound",
    openGallery: "Open gallery",
    oneClip: "1 clip",
    clips: "clips",
    before: "Before grading",
    after: "After grading",
    baPh: "Before / After",
    baLabel: "Before and after comparison",
    photoPh: "Your photo here",
    finalShot: "Final shot",
    backStart: "Back to start",
    contactNav: "Contact",
    sections: "Site sections",
    player: "Video player",
    close: "Close",
    missing: "File not added yet:",
    cvTitle: "Curriculum Vitae — CV",
    nav: { about: "About · CV", manifesto: "Manifesto", formats: "Formats", beforeAfter: "Before / After", contact: "Contact" },
  },

  /* ---------- البيان (أسطر بتتلوّن مع السكرول) ----------
     hidden: true = مخفي حالياً. لترجعه: خليها false.            */
  manifesto: {
    hidden: true,
    eyebrow: "From raw footage — to feeling",
    lines: ["Video", "that explains,", "that holds you,", "that moves you."],
  },

  /* ---------- المشاريع ----------
     كل مشروع = مجلد بـ media/02-projects/
     format: "16:9" أو "9:16"
     accent: amber | teal | rose | violet | lime  (لون المشروع)
     أي سطر فاضي "" ما بيظهر.
     بدك مشروع زيادة؟ انسخ بلوك { ... } كامل وغيّر folder.            */
  projects: [
    {
      folder: "project-02",
      navTitle: "Inshaqq Al-Qamar",
      eyebrow: "Short film · Petra 2025",
      title: "Inshaqq Al-Qamar",
      lead: "A short film about the civilization of Petra, directed by Moath Al-Hlilat.",
      role: "Gaffer — Head of lighting",
      task: "Gaffer",
      result: "Screened at the Jordan International Film Festival, 11th edition (September 2026).",
      tools: "Sony FX6 · DaVinci Resolve · Cinematic lighting",
      format: "16:9",
      accent: "teal",
    },
    {
      folder: "project-01",
      navTitle: "The Last Departure",
      eyebrow: "Short film · Ajloun 2025",
      title: "The Last Departure",
      lead: "A short film I wrote and directed — about 8 minutes long, shot in Ajloun.",
      role: "Writer · Director",
      task: "Led a 20-person production team: camera, cast, lighting, makeup and art department.",
      result: "Selected to screen at the Karama Film Festival — December 5, 2026.",
      tools: "Sony FX6 · DaVinci Resolve",
      format: "16:9",
      accent: "amber",
    },
    {
      folder: "project-03",
      navTitle: "Music Video",
      eyebrow: "Music video",
      title: "Music Video",
      lead: "Directed by Bashar Obed",
      role: "Gaffer — Head of lighting",
      task: "",
      result: "",
      tools: "",
      format: "16:9",
      accent: "rose",
    },
    {
      folder: "project-04",
      navTitle: "Mechanical Waves",
      eyebrow: "Motion graphics · University of Jordan",
      title: "Mechanical Waves",
      lead: "A physics lecture in motion-graphics style, produced for the School of Science at the University of Jordan.",
      role: "Full video edit",
      task: "Green-screen keying → background selection → color grading → motion graphics → music.",
      result: "",
      tools: "After Effects · Premiere Pro",
      format: "16:9",
      accent: "violet",
    },
    {
      folder: "project-05",
      navTitle: "BYD",
      eyebrow: "Commercial · BYD",
      title: "BYD",
      lead: "A BYD commercial: a band plays live, with every piece of gear powered by the cars themselves through V2L.",
      role: "Lighting crew",
      task: "",
      result: "",
      tools: "",
      format: "16:9",
      accent: "teal",
    },
    {
      folder: "project-06",
      navTitle: "Sawt Al-Iman",
      eyebrow: "Ramadan program · Dukkan Media 2025",
      title: "Sawt Al-Iman",
      lead: "A 30-episode Ramadan program, 40 minutes per episode.",
      role: "Editing",
      task: "Edited full episodes and designed title sequences and lower thirds, delivering daily throughout Ramadan.",
      result: "Released on Shahid.",
      tools: "Premiere Pro · After Effects",
      format: "16:9",
      accent: "lime",
    },
    {
      folder: "project-07",
      navTitle: "Arab Bank",
      eyebrow: "Commercial · Arab Bank",
      title: "Arab Bank",
      lead: "A commercial for opening a bank account straight from your phone.",
      role: "Editing",
      task: "",
      result: "",
      tools: "DaVinci Resolve",
      format: "16:9",
      accent: "violet",
    },
  ],

  /* ---------- الصيغ (بطاقات بتفتح معرض) ----------
     clips = أسماء الملفات بدون امتداد (الموقع بيدوّر على .mp4 و .jpg) */
  formats: {
    eyebrow: "For creators · experts · brands",
    title: "",          // عنوان كبير اختياري (فاضي = ما بيظهر)
    titleAccent: "",
    groups: [
      { id: "vertical", badge: "9:16", title: "Reels · TikTok · Shorts", folder: "media/03-formats/vertical-9x16", ratio: "9:16", clips: ["reel-01"] },
      { id: "horizontal", badge: "16:9", title: "YouTube · Ads", folder: "media/03-formats/horizontal-16x9", ratio: "16:9", clips: ["clip-01"] },
      { id: "vfx", badge: "VFX", title: "VFX · Motion", folder: "media/03-formats/vfx", ratio: "16:9", clips: ["vfx-01"] },
    ],
  },

  /* ---------- قبل / بعد ---------- */
  beforeAfter: {
    eyebrow: "Before / After",
    title: "The difference is in the grade.",
    note: "Drag the line to compare the shot before and after color grading.",
    before: "media/04-before-after/color-before.jpg",
    after: "media/04-before-after/color-after.jpg",
    beforeVideo: "media/04-before-after/color-before.mp4",   // اختياري: لو فاضي بتظهر الصور بس
    afterVideo: "media/04-before-after/color-after.mp4",
    ratio: "1920:1266",
  },

  /* ---------- About ---------- */
  about: {
    eyebrow: "Behind the work",
    photo: "media/05-about/photo.jpg",
    text: "Videographer and video editor based in Amman, with 5+ years across the public and private sectors — educational, TV, advertising and social media content in Arabic and English. I've also directed and lit short films, and edited full TV programs for streaming platforms.",
    skills: ["Camera", "Lighting", "Edit", "Color", "Motion", "VFX", "Sound", "AI"],
    services: ["Videography & cinematic lighting", "Editing for ads, TV programs & social media", "Color grading & sound design", "Motion graphics & infographics"],
  },

  /* ---------- السيرة الذاتية (CV) ----------
     ملف الـ PDF: media/06-cv/ahmad-alrefai-cv.pdf (بدّله لما تحدّث سيرتك)          */
  cv: {
    pdf: "media/06-cv/ahmad-alrefai-cv.pdf",
    cardTitle: "Curriculum Vitae",
    cardText: "Experience, film work and skills — click to read.",
    title: "Ahmad Alrefai",
    subtitle: "Videographer & Video Editor",
    location: "Amman, Jordan",
    summary:
      "Videographer and video editor with over 5 years of experience across the public and private sectors, producing educational, television, advertising and social media content in both Arabic and English. Also experienced in directing and cinematic lighting for short films, and in editing complete television programs for digital streaming platforms.",
    skills: [
      { label: "Camera & Lighting", text: "Sony, Canon and RED Komodo cameras; cinematic lighting and equipment; on-set sound recording" },
      { label: "Editing & Post", text: "Premiere Pro, After Effects, DaVinci Resolve, color correction & grading, sound design, VFX" },
      { label: "Motion Graphics", text: "2D animation, infographics, lower thirds, title sequences, templates and pipeline automation" },
      { label: "AI Production", text: "AI video and image generation integrated into production and editing workflows" },
      { label: "Languages", text: "Arabic (native), English (professional working proficiency)" },
    ],
    experience: [
      {
        role: "Video Editor & Motion Graphics Designer", org: "University of Jordan", date: "June 2026 – Present",
        points: [
          "15 motion-graphics / infographic lecture videos per week, reaching 30,000+ students.",
          "Built a reusable After Effects template and automated pipeline — production time per lecture cut by 53% (8.5h → 4h).",
          "Edit, color-correct and mix 300+ university videos per month within a 60-person team.",
        ],
      },
      {
        role: "Video Editor (Seasonal)", org: "Dukkan Media", date: "Feb 2025 – Mar 2025",
        points: ["Edited 15 full 40-minute episodes of the Ramadan program “Sawt Al-Iman”, streamed on Shahid.", "Motion graphics, lower thirds and title sequences on daily broadcast deadlines."],
      },
      {
        role: "Freelance Video Editor", org: "Moe Film Studio", date: "Dec 2023 – Mar 2024",
        points: ["Educational, TV, advertising and social videos with color grading and VFX, from concept to delivery."],
      },
      {
        role: "Videographer & Video Editor", org: "Circle 4 Media", date: "Jan 2021 – Jun 2023",
        points: ["Edited 600+ marketing campaign videos for 30+ clients.", "Trained and mentored 10 junior editors (+30% team productivity)."],
      },
      {
        role: "Videographer & Video Editor (Freelance)", org: "Sync Media", date: "",
        points: ["Large projects for Arab Bank, Ahli Bank and the Jeeny app."],
      },
    ],
    films: [
      { role: "Writer & Director", title: "The Last Departure", note: "Short film · Ajloun · Karama Film Festival, Dec 5, 2026" },
      { role: "Gaffer", title: "Inshaqq Al-Qamar", note: "Petra · Jordan International Film Festival, 11th edition (2026)" },
    ],
    education: "B.A. in Drama and Filmmaking — Yarmouk University, Irbid (2025)",
  },

  /* ---------- التواصل ----------
     url: الرابط الكامل. احذف أي سطر ما بدك إياه. */
  contact: {
    title: "The next story",
    titleAccent: "starts with an idea.",
    statement: "Have a project in mind? Let's talk.",
    links: [
      { label: "Email", value: "ahmadalrefai515@gmail.com", url: "mailto:ahmadalrefai515@gmail.com" },
      { label: "WhatsApp", value: "+962 78 102 0209", url: "https://wa.me/962781020209" },
      { label: "Instagram", value: "@ahmadalrefai.2", url: "https://www.instagram.com/ahmadalrefai.2/" },
    ],
  },
};
