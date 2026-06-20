export const portfolioConfig = {
  profile: {
    name: "Qays Gabriel Ommar Yuniargo",
    role: "Information Technology Student · UI/UX & Python Enthusiast",
    aboutShort:
      "Mahasiswa Teknologi Informasi di Telkom University Jakarta yang passionate menggabungkan kreativitas dan teknologi untuk menciptakan pengalaman digital yang bermakna.",
    aboutLong:
      "Saya adalah mahasiswa Teknologi Informasi di Telkom University Jakarta dengan minat kuat pada UI/UX design dan pengembangan solusi digital menggunakan Python. Berpengalaman merancang antarmuka modern dan accessible dengan Figma, serta melakukan user research melalui wawancara dan kuesioner. Aktif sebagai member Google Developer Group on Campus Telkom University Jakarta. Saya menikmati eksplorasi ide baru, meningkatkan user experience, dan menyelesaikan tantangan melalui design maupun coding — dengan semangat belajar terus-menerus dan kolaborasi tim.",
    email: "kay.yuniargo@gmail.com",
    phone: "(+62) 821-1299-4020",
    linkedin: "https://linkedin.com/in/qays-ommar",
    github: "",
    location: "Jakarta, Indonesia",
    profileImage: "/images/profile.png",
    cvFile: "/CV_Qays_Gabriel_Ommar_Yuniargo.pdf",
    availableBadge: "Open to Opportunities",
    heroBadge: { value: "3.74", label: "GPA" },
    unsplashQueryHero: "cyberpunk abstract neon blue tech",
    unsplashQueryAbout: "tech programmer digital profile decoration",
  },

  stats: [
    { value: "3+", label: "Projects Completed" },
    { value: "3.74", label: "Current GPA" },
    { value: "2", label: "Languages Spoken" },
    { value: "GDG", label: "Campus Member" },
  ],

  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],

  education: [
    {
      year: "Sep 2023 – Sekarang",
      degree: "Sarjana Teknologi Informasi",
      institution: "Telkom University Jakarta",
      desc: "IPK 3.74. Fokus pada pengembangan perangkat lunak, desain antarmuka, dan analisis sistem. Aktif dalam proyek akademik berbasis user-centered design dan web development.",
    },
  ],

  experience: [
    {
      year: "Sep 2023 – Des 2025",
      role: "Member",
      company: "Google Developer Group on Campus · Telkom University Jakarta",
      desc: "Bergabung dalam komunitas developer kampus untuk belajar, berkolaborasi, dan mengikuti kegiatan teknologi. Memperluas jaringan dan skill di ekosistem Google Developer.",
    },
  ],

  projects: [
    {
      title: "PORTIS (Portable Assistant)",
      category: "Mobile App Prototype",
      tech: ["Figma", "User-Centered Design", "User Research"],
      desc: "Merancang prototipe aplikasi mobile layanan asisten on-demand untuk lansia dan pasien. Melakukan user research melalui wawancara dan kuesioner, mengembangkan user personas, user flows, wireframes, dan high-fidelity designs dengan fokus accessibility dan usability.",
      link: "#",
    },
    {
      title: "Outfitly",
      category: "Fashion E-Commerce Web Platform",
      tech: ["Web-Based System", "UML", "SRS Documentation"],
      desc: "Berkontribusi pada pengembangan platform e-commerce fashion untuk browsing, pembelian, dan manajemen produk pakaian. Melakukan requirements analysis, menyusun dokumentasi SRS, dan merancang arsitektur sistem dengan UML (Use Case, Class Diagram, Sequence Diagram).",
      link: "#",
    },
    {
      title: "AHA (Adaptive Habit Analyst)",
      category: "Web-Based Application",
      tech: ["Web Application", "Team Development", "Python"],
      desc: "Ikut mengembangkan aplikasi web untuk membantu pengguna membangun dan menganalisis kebiasaan adaptif. Mengimplementasikan fitur dan logika aplikasi sebagai bagian dari tim, dengan fokus pada produktivitas dan pengalaman pengguna.",
      link: "#",
    },
  ],

  skills: {
    coding: [
      { name: "Python", percentage: 85 },
      { name: "HTML", percentage: 80 },
      { name: "CSS", percentage: 80 },
      { name: "Figma / UI Design", percentage: 88 },
      { name: "Database", percentage: 72 },
    ],
    professional: [
      { name: "User Research", percentage: 85 },
      { name: "UI/UX Design", percentage: 88 },
      { name: "Communication", percentage: 85 },
      { name: "Teamwork", percentage: 90 },
      { name: "Problem Solving", percentage: 85 },
    ],
  },

  languages: [
    { name: "Bahasa Indonesia", level: "Fluent" },
    { name: "English", level: "Intermediate" },
  ],

  contact: {
    heading: "Mari Berkolaborasi",
    subheading:
      "Saya terbuka untuk diskusi proyek, magang, kolaborasi tim, atau peluang belajar baru.",
    ctaText: "Kirim Pesan",
  },
} as const;

export type PortfolioConfig = typeof portfolioConfig;
