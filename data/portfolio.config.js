/**
 * ============================================================================
 * CẤU HÌNH PORTFOLIO CÁ NHÂN — TRẦN ĐỨC ANH (STEPHEN ĐỨC)
 *
 * HƯỚNG DẪN CHỈNH SỬA NHANH:
 * - Mọi nội dung chữ, kinh nghiệm, chiều sâu kỹ thuật, dự án và ảnh đều ở đây.
 * - Sửa xong chỉ cần lưu file và tải lại (F5) trình duyệt để xem thay đổi.
 * - Ảnh dự án thật lưu tại thư mục assets/projects/ (dễ thay thế bằng .png/.webp).
 * ============================================================================
 */

window.PORTFOLIO_CONFIG = {
  // Ngôn ngữ mặc định khi mở trang ("vi" hoặc "en")
  defaultLang: "vi",

  // Màu nhấn chủ đạo (tỉ lệ hiển thị giữ <= 10% diện tích màn hình)
  theme: {
    accent: "#D7261E"
  },

  // Thông tin định danh & liên hệ cốt lõi
  profile: {
    brandName: "Stephen Đức",
    fullName: "Trần Đức Anh",
    githubHandle: "TranDucAnh3103",
    githubUrl: "https://github.com/TranDucAnh3103",
    company: "Rikkei",
    location: {
      vi: "Việt Nam",
      en: "Vietnam"
    },
    role: {
      vi: "Full-Stack Engineer",
      en: "Full-Stack Engineer"
    },
    tagline: {
      vi: "Full-Stack Engineer xây dựng hệ thống Microservices, Cloud & AI.",
      en: "Full-Stack Engineer building Microservices, Cloud & AI systems."
    },
    email: "tranducanh31032006@gmail.com",
    // Tuỳ chọn: bỏ comment nếu muốn hiện nút Zalo / Gọi điện ở phần Liên hệ
    // phone: "0356 890 897",
    // zaloUrl: "https://zalo.me/0356890897",
    avatar: "assets/avatar.jpg",
    photoCaption: {
      vi: "Trần Đức Anh · Full-Stack Engineer",
      en: "Tran Duc Anh · Full-Stack Engineer"
    }
  },

  // Tiêu đề SEO & điều hướng
  meta: {
    title: {
      vi: "Stephen Đức (Trần Đức Anh) — Full-Stack Engineer",
      en: "Stephen Duc (Tran Duc Anh) — Full-Stack Engineer"
    },
    description: {
      vi: "Portfolio cá nhân của Trần Đức Anh (Stephen Đức) — Full-Stack Engineer xây dựng hệ thống Microservices, Cloud & AI.",
      en: "Personal portfolio of Tran Duc Anh (Stephen Duc) — Full-Stack Engineer building Microservices, Cloud & AI systems."
    }
  },

  // Văn bản UI dùng chung cho 2 ngôn ngữ
  ui: {
    vi: {
      skipToMain: "Chuyển tới nội dung chính",
      subBrand: "PORTFOLIO",
      nav: {
        home: "Trang chủ",
        about: "Giới thiệu",
        stack: "Năng lực",
        work: "Dự án",
        services: "Chuyên môn",
        process: "Quy trình",
        contact: "Liên hệ"
      },
      navCta: "Liên hệ ngay",
      menuOpen: "Mở menu điều hướng",
      menuClose: "Đóng menu điều hướng",
      langLabel: "Chuyển ngôn ngữ",
      scrollPrompt: "Cuộn xuống để khám phá",
      marqueePause: "Tạm dừng dải chữ chạy",
      marqueePlay: "Tiếp tục dải chữ chạy",
      marqueePauseText: "Tạm dừng",
      marqueePlayText: "Chạy chữ",
      aboutKicker: "Về mình & Kinh nghiệm",
      aboutHello: "Xin chào,",
      aboutIam: "mình là",
      expHeading: "Dấu ấn & Kinh nghiệm thực tế",
      toolsLabel: "Trọng tâm hằng ngày:",
      stackKicker: "Năng lực thực chiến",
      stackTitleLead: "Chiều sâu",
      stackTitleMark: "kỹ thuật",
      stackIntro: "Không chỉ là danh sách công nghệ — đây là những bài toán kiến trúc, hiệu năng và vận hành mình trực tiếp giải quyết trong sản phẩm thật.",
      stackProofLabel: "Thực tế tại:",
      workKicker: "Sản phẩm & Mã nguồn mở",
      workTitleLead: "Dự án",
      workTitleMark: "nổi bật",
      workIntro: "Các hệ thống đã đưa vào vận hành thực tế cùng ảnh chụp giao diện web thật và sơ đồ kiến trúc. Bấm từng thẻ để xem chi tiết.",
      flagshipLabel: "Hệ thống trọng tâm",
      filterAria: "Lọc dự án theo lĩnh vực",
      filterAll: "Tất cả",
      peekCard: "Xem chi tiết →",
      openCaseStudy: "Xem chi tiết dự án",
      githubCta: "Khám phá thêm trên GitHub",
      servicesTitle: "Chuyên môn",
      servicesIntro: "Ba mảng kỹ thuật cốt lõi mình tập trung triển khai — kết hợp tư duy kiến trúc hệ thống và trải nghiệm sản phẩm hoàn chỉnh.",
      servicesLink: "Xem dự án liên quan",
      processKicker: "Cách mình làm việc",
      processTitleLead: "Quy trình",
      processTitleMark: "4 bước",
      ecosystemLabel: "Hệ sinh thái & Sản phẩm",
      contactKicker: "Liên hệ",
      contactTitle: "Hợp tác\ncùng mình?",
      contactNote: "Nếu bạn đang tìm kiếm kỹ sư đồng hành cho sản phẩm Backend, Full-Stack hoặc tích hợp AI/VPS, hãy nhắn cho mình qua email hoặc các kênh bên dưới.",
      emailCta: "Gửi email trực tiếp",
      emailCopied: "Đã sao chép email!",
      copyEmailBtn: "Sao chép email",
      orConnect: "Hoặc kết nối qua:",
      formTitle: "Gửi lời nhắn nhanh",
      formName: "Tên của bạn",
      formEmail: "Email của bạn",
      formEmailHint: "Định dạng: ten@domain.com",
      formType: "Lĩnh vực quan tâm",
      formMsg: "Nội dung trao đổi",
      formMsgPlaceholder: "Chia sẻ ngắn gọn về sản phẩm, bài toán kỹ thuật hoặc cơ hội hợp tác…",
      formSubmit: "Mở nháp email",
      formErrRequired: "Vui lòng điền thông tin vào mục này.",
      formErrEmail: "Vui lòng nhập email đúng định dạng ten@domain.com.",
      formSentTitle: "Nháp email đã sẵn sàng!",
      formSentDesc: "Trình duyệt đã mở ứng dụng email mặc định với nội dung bạn vừa soạn. Nếu chưa thấy cửa sổ email bật lên, bạn có thể sao chép nội dung bên dưới.",
      formCopyMsg: "Sao chép nội dung lời nhắn",
      formCopiedMsg: "Đã sao chép nội dung!",
      formAgain: "Soạn lời nhắn khác",
      modalClient: "Hệ thống / Tổ chức",
      modalYear: "Năm",
      modalRole: "Vai trò",
      modalScope: "Trạng thái / Quy mô",
      modalLive: "Mở sản phẩm Live ↗",
      modalRepo: "Xem mã nguồn GitHub ↗",
      modalClose: "Đóng hộp thoại",
      footerRights: "Xây dựng bởi Trần Đức Anh (Stephen Đức).",
      backToTop: "Lên đầu trang"
    },
    en: {
      skipToMain: "Skip to main content",
      subBrand: "PORTFOLIO",
      nav: {
        home: "Home",
        about: "About",
        stack: "Depth",
        work: "Projects",
        services: "Expertise",
        process: "Process",
        contact: "Contact"
      },
      navCta: "Get in touch",
      menuOpen: "Open navigation menu",
      menuClose: "Close navigation menu",
      langLabel: "Switch language",
      scrollPrompt: "Scroll to explore",
      marqueePause: "Pause scrolling marquee",
      marqueePlay: "Play scrolling marquee",
      marqueePauseText: "Pause",
      marqueePlayText: "Play",
      aboutKicker: "About & Experience",
      aboutHello: "Hi there,",
      aboutIam: "I'm",
      expHeading: "Hands-on Experience & Milestones",
      toolsLabel: "Daily focus:",
      stackKicker: "Production Engineering",
      stackTitleLead: "Engineering",
      stackTitleMark: "depth",
      stackIntro: "Beyond buzzword lists — the real architecture, memory budgets, and automation problems I solve across live systems.",
      stackProofLabel: "Shipped in:",
      workKicker: "Production & Open Source",
      workTitleLead: "Featured",
      workTitleMark: "projects",
      workIntro: "Live products and systems with verified web screenshots and repository diagrams. Select any card to inspect the architecture.",
      flagshipLabel: "Flagship System",
      filterAria: "Filter projects by domain",
      filterAll: "All",
      peekCard: "Inspect case study →",
      openCaseStudy: "Inspect project details",
      githubCta: "Explore more on GitHub",
      servicesTitle: "Expertise",
      servicesIntro: "Three engineering pillars I focus on — bridging resilient backend architecture with polished web and mobile delivery.",
      servicesLink: "See related projects",
      processKicker: "How I work",
      processTitleLead: "A 4-step",
      processTitleMark: "workflow",
      ecosystemLabel: "Products & Ecosystem",
      contactKicker: "Contact",
      contactTitle: "Let's build\ntogether?",
      contactNote: "Looking for a Full-Stack or Backend engineer for microservices, VPS automation, or AI search integration? Reach out directly via email or the channels below.",
      emailCta: "Email me directly",
      emailCopied: "Email copied!",
      copyEmailBtn: "Copy email",
      orConnect: "Or connect on:",
      formTitle: "Send a quick note",
      formName: "Your name",
      formEmail: "Your email",
      formEmailHint: "Format: name@domain.com",
      formType: "Topic",
      formMsg: "Message",
      formMsgPlaceholder: "Share a brief note about your system, role, or engineering challenge…",
      formSubmit: "Open email draft",
      formErrRequired: "Please fill out this field.",
      formErrEmail: "Enter an email address in the format name@domain.com.",
      formSentTitle: "Email draft ready!",
      formSentDesc: "Your default mail app has been triggered with your message. If it did not open automatically, copy the text below.",
      formCopyMsg: "Copy message text",
      formCopiedMsg: "Message copied!",
      formAgain: "Write another note",
      modalClient: "System / Context",
      modalYear: "Year",
      modalRole: "Role",
      modalScope: "Scale / Status",
      modalLive: "Open Live App ↗",
      modalRepo: "View GitHub Repo ↗",
      modalClose: "Close dialog",
      footerRights: "Built by Tran Duc Anh (Stephen Duc).",
      backToTop: "Back to top"
    }
  },

  // Phần Hero (bảng ghim scrapbook)
  hero: {
    word: "PORTFOLIO",
    badgeText: {
      vi: "SẴN SÀNG KẾT NỐI • 2026 • ",
      en: "OPEN TO COLLAB • 2026 • "
    },
    noteIdentityTitle: "Stephen Đức",
    noteIdentitySub: {
      vi: "Trần Đức Anh · Rikkei · Việt Nam",
      en: "Tran Duc Anh · Rikkei · Vietnam"
    },
    todoTitle: {
      vi: "To-do hôm nay:",
      en: "Today's stack:"
    },
    todoItems: {
      vi: ["microservices ✓", "fxz-harness ✓", "thêm cà phê!"],
      en: ["microservices ✓", "fxz-harness ✓", "more coffee!"]
    },
    quote: {
      vi: "Kiến trúc tốt giúp sản phẩm chạy bền bỉ từ dòng code đầu tiên đến lúc scale.",
      en: "Clean architecture keeps systems resilient from the first commit to production scale."
    },
    quoteBy: {
      vi: "note bàn làm việc",
      en: "desk sticky note"
    },
    statusTitle: {
      vi: "Full-Stack Engineer",
      en: "Full-Stack Engineer"
    },
    statusSub: {
      vi: "Microservices · VPS & AI",
      en: "Microservices · VPS & AI"
    },
    annotations: [
      {
        title: { vi: "Backend & Microservices", en: "Backend & Microservices" },
        text: { vi: "Java Spring Cloud, Go, Kafka, OpenFGA…", en: "Java Spring Cloud, Go, Kafka, OpenFGA…" }
      },
      {
        title: { vi: "Full-Stack Web & Mobile", en: "Full-Stack Web & Mobile" },
        text: { vi: "Next.js, React, TypeScript, Expo PWA…", en: "Next.js, React, TypeScript, Expo PWA…" }
      },
      {
        title: { vi: "VPS, AI Harness & Cloud", en: "VPS, AI Harness & Cloud" },
        text: { vi: "FXZ Harness, Docker, RAG & pgvector…", en: "FXZ Harness, Docker, RAG & pgvector…" }
      }
    ]
  },

  // Dải băng chữ chạy (có nút Pause/Play cho chuẩn WCAG 2.2.2)
  marquee: {
    top: ["JAVA SPRING CLOUD", "GO FIBER", "FXZ HARNESS", "NEXT.JS & EXPO", "KAFKA & OPENFGA", "RAG & PGVECTOR"],
    bottom: {
      vi: [
        "kiến trúc microservices thực chiến",
        "vận hành vps & trợ lý ai đa nền tảng",
        "tối ưu hiệu năng đến từng megabyte ram",
        "cà phê sữa đá là nhiên liệu"
      ],
      en: [
        "production microservices architecture",
        "vps brain & multi-platform ai harness",
        "memory-budgeted single-binary engineering",
        "iced milk coffee powered engineering"
      ]
    }
  },

  // Phần 1: Giới thiệu bản thân & Dấu ấn kinh nghiệm thực tế
  about: {
    paragraphs: {
      vi: [
        "Mình là Trần Đức Anh (Stephen Đức), Full-Stack Engineer hiện đang làm việc tại Rikkei — trực tiếp kiến trúc và vận hành các hệ thống Microservices, ứng dụng Web/Mobile chạy thực tế và hạ tầng VPS tự động hóa bằng Go, Java Spring Cloud, Next.js và AI Harness."
      ],
      en: [
        "I'm Tran Duc Anh (Stephen Duc), a Full-Stack Engineer at Rikkei — architecting and shipping production Microservices, Web/Mobile products, and automated VPS infrastructure with Go, Java Spring Cloud, Next.js, and AI Harness."
      ]
    },
    experience: [
      {
        role: { vi: "Rikkei · Full-Stack Engineer", en: "Rikkei · Full-Stack Engineer" },
        detail: {
          vi: "Phát triển dịch vụ backend Java/Go, hệ thống phân quyền, tích hợp API & triển khai sản phẩm Web/Mobile.",
          en: "Engineering Java/Go backend services, authorization layers, API integrations, and production Web/Mobile delivery."
        }
      },
      {
        role: { vi: "Ekila Academy LMS · Kiến trúc 8 Microservices", en: "Ekila Academy LMS · 8-Microservice Architecture" },
        detail: {
          vi: "Xây dựng lõi Spring Boot 4, Kafka & OpenFGA phục vụ cổng học viên Next.js 16 và Expo Mobile (43 khóa học đang mở).",
          en: "Built Spring Boot 4, Kafka & OpenFGA core serving Next.js 16 web and Expo mobile apps (43 live courses)."
        }
      },
      {
        role: { vi: "FXZ Harness & Hệ sinh thái cá nhân", en: "FXZ Harness & Personal Ecosystem" },
        detail: {
          vi: "Tự xây dựng AI Harness 6 binary Go điều khiển VPS, Discord 53 lệnh và kết nối trực tiếp WaveLink, MemoStack, NodePilot.",
          en: "Built a 6-binary Go AI Harness managing VPS, 53 Discord commands, and coordinating WaveLink, MemoStack & NodePilot."
        }
      }
    ],
    chips: ["Full-Stack", "Microservices", "VPS & DevOps", "AI Harness"],
    tools: ["Java 21/25", "Go (Gin/Fiber)", "TypeScript", "Next.js & Expo", "Kafka", "Docker", "PostgreSQL"]
  },

  // Phần 2: Chiều sâu kỹ thuật thực tế (4 thẻ màu Scrapbook 2x2 kèm bằng chứng dự án)
  engineeringDepth: [
    {
      id: "backend",
      no: "01",
      tone: "sb-bg-y",
      title: { vi: "Backend & Microservices", en: "Backend & Microservices" },
      subtitle: {
        vi: "Tách bạch nghiệp vụ rõ ràng, kiểm soát chặt bộ nhớ và bảo mật",
        en: "Clean domain boundaries, strict memory budgets, and security"
      },
      insights: {
        vi: [
          "Thiết kế kiến trúc đa dịch vụ với Java 21/25 (Spring Boot 4 / Spring Cloud) và Go (Gin / Fiber) cho xử lý đồng thời cao.",
          "Xử lý sự kiện bất đồng bộ qua Apache Kafka và phân quyền ReBAC chi tiết bằng OpenFGA, Argon2id & AES-256-GCM.",
          "Đóng gói single-binary Go gọn nhẹ đạt mức tiêu thụ ≤ 120 MiB RSS trên phần cứng máy chủ giới hạn."
        ],
        en: [
          "Multi-service architectures in Java 21/25 (Spring Boot 4 / Spring Cloud) and high-concurrency Go (Gin / Fiber).",
          "Event-driven pipelines via Apache Kafka and fine-grained ReBAC authorization with OpenFGA, Argon2id & AES-256-GCM.",
          "Zero-dependency Go single binaries tuned under <= 120 MiB RSS for resource-constrained hosts."
        ]
      },
      coreTech: ["Java 21/25", "Spring Boot 4", "Go Fiber", "Kafka · OpenFGA"],
      proofProjects: ["ekila-lms", "Chicky_Clucky", "NodePilot"]
    },
    {
      id: "web-mobile",
      no: "02",
      tone: "sb-bg-b",
      title: { vi: "Web, PWA & Mobile", en: "Web, PWA & Mobile" },
      subtitle: {
        vi: "Trải nghiệm mượt trên trình duyệt, di động và màn hình khóa",
        en: "Responsive across desktop browsers, PWAs, and lock-screen controls"
      },
      insights: {
        vi: [
          "Phát triển giao diện đồng bộ bằng TypeScript, Next.js 15/16, React 19, Tailwind CSS và React Native / Expo.",
          "Tối ưu phát media liên tục: PWA chạy nền qua Media Session API (WaveLink) và HTTP 206 Range streaming để tua video tức thì.",
          "Đồng bộ trạng thái thời gian thực qua WebSocket telemetry và lưu tiến độ chính xác giữa tài khoản với thiết bị."
        ],
        en: [
          "Production UIs across TypeScript, Next.js 15/16, React 19, Tailwind CSS, and React Native / Expo.",
          "Continuous media playback via PWA Media Session lock-screen controls (WaveLink) and HTTP 206 Range seeking.",
          "Real-time WebSocket telemetry and account-synced cross-device playback progress."
        ]
      },
      coreTech: ["TypeScript", "Next.js 16", "React 19 · Expo", "PWA · WebSocket"],
      proofProjects: ["wavelink-audio-app", "ekila-lms", "media"]
    },
    {
      id: "vps-devops",
      no: "03",
      tone: "sb-bg-p",
      title: { vi: "Hạ tầng VPS, DevOps & Automation", en: "VPS Infra, DevOps & Automation" },
      subtitle: {
        vi: "Tự động hóa triển khai, quan sát 100% workload và điều khiển từ xa",
        en: "Automated pipelines, full host observability, and remote VPS control"
      },
      insights: {
        vi: [
          "Đóng gói và triển khai đồng nhất với Docker Compose, GitHub Actions, CircleCI, Traefik / Nginx và Tailscale mesh.",
          "Giám sát 100% container Docker & systemd trên Ubuntu Server với mức CPU khi nghỉ ≤ 1.5% cùng cảnh báo AWS CloudWatch.",
          "Điều khiển VPS từ xa và nhận cảnh báo PR không tốn token LLM thông qua hệ thống 6 binary Go của FXZ Harness."
        ],
        en: [
          "Repeatable delivery via Docker Compose, GitHub Actions, CircleCI, Traefik / Nginx, and Tailscale mesh networking.",
          "100% Docker & systemd host observability on Ubuntu Server under <= 1.5% idle CPU alongside AWS CloudWatch.",
          "Remote VPS management and 0-token PR alerts powered by FXZ Harness across 6 static Go binaries."
        ]
      },
      coreTech: ["Docker · Traefik", "Tailscale · systemd", "CI/CD Actions", "AWS CloudWatch"],
      proofProjects: ["fxz-harness", "NodePilot"]
    },
    {
      id: "ai-data",
      no: "04",
      tone: "sb-bg-g",
      title: { vi: "AI Harness, RAG & Dữ liệu", en: "AI Harness, RAG & Data Layer" },
      subtitle: {
        vi: "Kết nối LLM agent với dữ liệu thật, tìm kiếm ngữ nghĩa và đa CSDL",
        en: "Grounding AI agents in real tools, semantic retrieval, and multi-DB layers"
      },
      insights: {
        vi: [
          "Xây dựng RAG & Embeddings tìm kiếm ngữ nghĩa trên Supabase pgvector kết hợp OpenRouter / Grok và 9Router-Go xoay vòng API key.",
          "Phát triển ReAct AI Agent và các MCP Server (stdio) kết nối trực tiếp Jira Cloud, Lark Base, Git/VPS và ứng dụng cá nhân.",
          "Thiết kế lưu trữ đa động cơ: PostgreSQL, MongoDB Atlas, Redis, MySQL, Pure-Go SQLite (ER Diagram) và MinIO S3 / Telegram MTProto."
        ],
        en: [
          "Semantic search with RAG embeddings on Supabase pgvector, OpenRouter / Grok LLMs, and 9Router-Go key rotation.",
          "ReAct AI Agent with stdio MCP servers bridging Jira Cloud, Lark Base, Git/VPS operations, and personal apps.",
          "Multi-engine persistence spanning PostgreSQL, MongoDB Atlas, Redis, MySQL, Pure-Go SQLite, and MinIO S3."
        ]
      },
      coreTech: ["ReAct · MCP", "pgvector · RAG", "PostgreSQL · Redis", "MongoDB · SQLite"],
      proofProjects: ["fxz-harness", "note", "CodeGraphTool"]
    }
  ],

  // Phần 3A: 2 Hệ thống trọng tâm (Ekila Academy LMS + FXZ Harness)
  flagshipProjects: [
    {
      id: "ekila-lms",
      title: "Ekila Academy LMS",
      category: "Microservices",
      year: "2026",
      color: "#0F223D",
      image: "assets/projects/ekila-lms-live.png",
      mediaBadge: { vi: "Ảnh web thật · Live", en: "Live Web Screenshot" },
      liveUrl: "https://lms-api.ekila.vn/",
      repoUrl: "",
      client: {
        vi: "Ekila Academy · Hệ thống Production",
        en: "Ekila Academy · Production System"
      },
      roleIn: {
        vi: "Full-Stack & Microservices Engineer",
        en: "Full-Stack & Microservices Engineer"
      },
      duration: {
        vi: "8 Microservices · Web & Mobile",
        en: "8 Microservices · Web & Mobile"
      },
      summary: {
        vi: "Kiến trúc 8 module Java Spring Boot 4 Microservices, Next.js 16 & Expo",
        en: "8-module Java Spring Boot 4 Microservices, Next.js 16 & Expo"
      },
      description: {
        vi: "Nền tảng học viện trực tuyến vận hành thực tế gồm 8 module microservices viết bằng Java 21/25 & Spring Boot 4, phục vụ cổng học viên Next.js 16 và ứng dụng Expo Mobile. Tích hợp Apache Kafka, phân quyền ReBAC với OpenFGA và triển khai tự động qua Docker, Traefik & AWS CloudWatch.",
        en: "Live online learning academy powered by 8 Java 21/25 & Spring Boot 4 microservices serving a Next.js 16 web portal and Expo mobile app. Built with Apache Kafka event workflows, OpenFGA ReBAC authorization, and Docker/Traefik production deployment."
      },
      result: {
        vi: "Đang vận hành thực tế với 43 khóa học & 10 lĩnh vực tại lms-api.ekila.vn",
        en: "Live in production with 43 courses across 10 domains at lms-api.ekila.vn"
      },
      tags: ["Java 21/25", "Spring Boot 4", "Next.js 16", "Expo", "Kafka", "OpenFGA", "Docker"]
    },
    {
      id: "fxz-harness",
      title: "FXZ Harness",
      category: "AI & VPS",
      year: "2026",
      color: "#161513",
      image: "assets/projects/fxz-harness.svg",
      mediaBadge: { vi: "Sơ đồ kiến trúc · VPS / Bot", en: "Architecture · VPS / Bot" },
      liveUrl: "",
      repoUrl: "https://github.com/TranDucAnh3103/fxz-harness",
      client: {
        vi: "Trợ lý AI cá nhân & VPS Brain",
        en: "Personal AI Agent & VPS Brain"
      },
      roleIn: {
        vi: "Architect & Systems Engineer",
        en: "Architect & Systems Engineer"
      },
      duration: {
        vi: "v0.4.2 · 6 Go Binaries · < 100 MiB RAM",
        en: "v0.4.2 · 6 Go Binaries · < 100 MiB RAM"
      },
      summary: {
        vi: "AI Harness, trợ lý cá nhân đa nền tảng, quản lý VPS & điều phối hệ sinh thái",
        en: "Go AI Harness, VPS control brain & multi-platform ecosystem hub"
      },
      description: {
        vi: "Đầu não điều khiển VPS và trợ lý AI cá nhân đóng gói gọn nhẹ bằng Go (v0.4.2): gồm 6 binary (webhook-bridge, mcp-jira, mcp-lark, mcp-git-sys, mcp-state, mcp-ecosystem) phối hợp cùng bản fork picoclaw (ReAct Loop) và 9router-go (~42 MB RAM). Hỗ trợ 53 Discord Slash Commands trên 10 kênh, PR Watcher 0 tốn token, Vault AES-256-GCM + PIN 6 số, Tailscale Portal và kết nối xuyên suốt WaveLink, MemoStack AI, NodePilot, Jira Cloud & Lark Base.",
        en: "Lightweight Go personal AI agent and VPS control brain (v0.4.2) packing 6 static binaries (webhook-bridge, mcp-jira, mcp-lark, mcp-git-sys, mcp-state, mcp-ecosystem) alongside forked picoclaw (ReAct Loop) and 9router-go (~42 MB RAM). Features 53 Discord slash commands across 10 channels, 0-token GitHub PR watcher, AES-256-GCM Vault + 6-digit PIN, Tailscale Portal, and direct integration with WaveLink, MemoStack, NodePilot, Jira & Lark."
      },
      result: {
        vi: "Điều phối đồng bộ 53 lệnh Discord, VPS & toàn bộ hệ sinh thái dự án cá nhân dưới ngưỡng < 100 MiB RAM",
        en: "Orchestrates 53 Discord commands, VPS ops & personal apps within a < 100 MiB RAM budget"
      },
      tags: ["Go", "PicoClaw ReAct", "9Router-Go", "53 Discord Commands", "MCP Servers", "Tailscale", "AES-256-GCM"]
    }
  ],

  // Phần 3B: 6 Dự án nổi bật trên lưới Scrapbook (ưu tiên ảnh web thật & sơ đồ thật từ repo)
  projects: [
    {
      id: "wavelink-audio-app",
      title: "WaveLink Audio",
      category: "Full-Stack",
      year: "2026",
      color: "#202A40",
      image: "assets/projects/wavelink-live.png",
      mediaBadge: { vi: "Ảnh web thật · Live", en: "Live Web Screenshot" },
      liveUrl: "https://wavelink-audio-app.zhost.education/home",
      repoUrl: "https://github.com/TranDucAnh3103/wavelink-audio-app",
      client: { vi: "Sản phẩm Web · PWA · Mobile", en: "Web · PWA · Mobile Product" },
      roleIn: { vi: "Creator & Full-Stack Engineer", en: "Creator & Full-Stack Engineer" },
      duration: { vi: "432+ Audio · Production", en: "432+ Audio · Production" },
      summary: {
        vi: "Nghe sách nói & podcast YouTube chạy nền qua PWA & Mobile",
        en: "Web, PWA & Mobile audiobook and YouTube podcast player"
      },
      description: {
        vi: "Ứng dụng Web & PWA chuyên biệt cho trải nghiệm nghe truyện audio, sách nói và podcast YouTube dài tập chạy nền ngay cả khi tắt màn hình. Tích hợp điều khiển màn hình khóa qua Media Session API, đồng bộ vị trí nghe theo tài khoản và kết nối trực tiếp với FXZ Harness để chuyển YouTube thành audio.",
        en: "Web, PWA, and mobile platform built for uninterrupted background playback of long-form audiobooks and YouTube podcasts. Integrates Media Session lock-screen controls, account playback sync, and FXZ Harness YouTube-to-WaveLink pipelines."
      },
      result: {
        vi: "Hoạt động thực tế với 432+ audio trên nền tảng TypeScript + Go + Kotlin",
        en: "Live in production with 432+ audio entries on TypeScript + Go + Kotlin"
      },
      tags: ["TypeScript", "Go", "Kotlin", "PWA", "Media Session API", "FXZ Sync"]
    },
    {
      id: "note",
      title: "MemoStack AI",
      category: "AI & Cloud",
      year: "2026",
      color: "#1B1A17",
      image: "assets/projects/memostack-live.png",
      mediaBadge: { vi: "Ảnh web thật · Live", en: "Live Web Screenshot" },
      liveUrl: "https://notestephen.vercel.app/",
      repoUrl: "https://github.com/TranDucAnh3103/note",
      client: { vi: "NoteSYS v2 · Personal Cloud App", en: "NoteSYS v2 · Personal Cloud App" },
      roleIn: { vi: "Full-Stack & AI Engineer", en: "Full-Stack & AI Engineer" },
      duration: { vi: "Production Live", en: "Production Live" },
      summary: {
        vi: "Nền tảng ghi chú Markdown & Code tích hợp AI Chatbot & pgvector",
        en: "Smart Markdown & Code notes with AI Assistant & pgvector search"
      },
      description: {
        vi: "Bản nâng cấp NoteSYS v2 (MemoStack) xây dựng bằng React + TypeScript, Node.js/Express, MongoDB Atlas và Supabase pgvector. Hỗ trợ tìm kiếm ngữ nghĩa (semantic search) bằng vector embeddings, thư mục màu sắc, PWA và đồng bộ dữ liệu ghi chú với trợ lý AI FXZ Harness.",
        en: "MemoStack (NoteSYS v2) built with React + TypeScript, Node.js/Express, MongoDB Atlas, and Supabase pgvector. Supports vector semantic search, Markdown & code notes, PWA installability, and FXZ Harness knowledge sync."
      },
      result: {
        vi: "Triển khai trực tuyến tại notestephen.vercel.app kèm RAG & pgvector",
        en: "Deployed live at notestephen.vercel.app with RAG & pgvector search"
      },
      tags: ["React", "TypeScript", "Node.js", "MongoDB Atlas", "Supabase pgvector", "LLM RAG"]
    },
    {
      id: "NodePilot",
      title: "NodePilot HSCC",
      category: "DevOps & Tools",
      year: "2026",
      color: "#0F1222",
      image: "assets/projects/nodepilot-live.png",
      mediaBadge: { vi: "Ảnh web thật · Live", en: "Live Web Screenshot" },
      liveUrl: "https://node-pilot-frm5.vercel.app",
      repoUrl: "https://github.com/TranDucAnh3103/NodePilot",
      client: { vi: "Home Server Control Center", en: "Home Server Control Center" },
      roleIn: { vi: "Systems & Full-Stack Engineer", en: "Systems & Full-Stack Engineer" },
      duration: { vi: "Single-Binary · <= 120 MiB RSS", en: "Single-Binary · <= 120 MiB RSS" },
      summary: {
        vi: "Bảng điều khiển máy chủ cá nhân đóng gói 1 binary (Go + React 19)",
        en: "Single-binary Home Server Control Center in Go Fiber & React 19"
      },
      description: {
        vi: "Hệ thống quan sát 100% workload Docker, systemd và telemetry thời gian thực, bảo mật đa tầng Argon2id + Gmail OTP + JWT. Backend Go Fiber nhúng luôn React 19 + Tailwind v4 thành 1 file binary duy nhất tối ưu cho phần cứng khiêm tốn (≤ 120 MiB RSS, ≤ 1.5% idle CPU).",
        en: "Ultra-lightweight server control center with 100% Docker & systemd observability and Argon2id + Gmail OTP + JWT auth. Packages Go Fiber and React 19 + Tailwind v4 into a single binary (<= 120 MiB RSS, <= 1.5% idle CPU)."
      },
      result: {
        vi: "Ngân sách bộ nhớ <= 120 MiB RSS · Kết nối đồng bộ cùng FXZ Harness",
        en: "<= 120 MiB RSS memory budget · Integrated with FXZ Harness"
      },
      tags: ["Go 1.26", "Fiber", "React 19", "Docker", "systemd", "Argon2id · JWT"]
    },
    {
      id: "media",
      title: "MediaHub v2",
      category: "Full-Stack",
      year: "2026",
      color: "#1B1630",
      image: "assets/projects/mediahub-live.png",
      mediaBadge: { vi: "Ảnh web thật · Live", en: "Live Web Screenshot" },
      liveUrl: "https://mediastephen.vercel.app",
      repoUrl: "https://github.com/TranDucAnh3103/media",
      client: { vi: "Full-Stack Media Streaming Platform", en: "Full-Stack Media Streaming Platform" },
      roleIn: { vi: "Full-Stack Engineer", en: "Full-Stack Engineer" },
      duration: { vi: "v2.0 Production", en: "v2.0 Production" },
      summary: {
        vi: "Nền tảng media Go + React lưu trữ Telegram MTProto & HTTP Range",
        en: "Go & React media platform with Telegram MTProto & Range streaming"
      },
      description: {
        vi: "Nền tảng quản lý và phát nội dung truyện tranh, video hiệu năng cao với backend Go Goroutines và frontend React 18. Tích hợp Telegram MTProto làm cloud storage không giới hạn, hỗ trợ HTTP Range (206 Partial Content) để tua video tức thì, Smart Sync chống trùng lặp và rate-limit protection.",
        en: "High-concurrency Go + React 18 media platform using Telegram MTProto channels for unlimited cloud storage. Implements HTTP 206 Range streaming for instant video seeking, smart channel sync, and flood-wait protection."
      },
      result: {
        vi: "Seek/stream video mượt mà qua HTTP 206 · Live tại mediastephen.vercel.app",
        en: "Smooth HTTP 206 seeking & streaming · Live at mediastephen.vercel.app"
      },
      tags: ["Go", "Goroutines", "React 18", "MongoDB Atlas", "Telegram MTProto", "HTTP Range"]
    },
    {
      id: "Chicky_Clucky",
      title: "Clucky",
      category: "Microservices",
      year: "2026",
      color: "#D9A43A",
      image: "assets/projects/clucky-arch.png",
      mediaBadge: { vi: "Sơ đồ thật từ Repo", en: "Verified Repo Diagram" },
      liveUrl: "",
      repoUrl: "https://github.com/TranDucAnh3103/Chicky_Clucky",
      client: { vi: "Hệ thống chuỗi F&B đa chi nhánh", en: "Multi-branch F&B Platform" },
      roleIn: { vi: "Backend & Frontend Engineer", en: "Backend & Frontend Engineer" },
      duration: { vi: "Microservices Architecture", en: "Microservices Architecture" },
      summary: {
        vi: "Nền tảng đặt món & vận hành chuỗi cửa hàng trên Spring Cloud & Kafka",
        en: "Ordering storefront & chain operations on Spring Cloud & Kafka"
      },
      description: {
        vi: "Hệ thống kinh doanh thức ăn nhanh gồm 2 ứng dụng giao diện: Customer Portal (Next.js 15, React 19) và Staff/Manager/Admin Portal (React 19, Vite 6), dùng chung backend microservices Java 21, Spring Boot 3.4, Spring Cloud, Apache Kafka và PostgreSQL.",
        en: "End-to-end F&B ordering and branch operations suite featuring a Next.js 15 customer storefront and React 19 + Vite 6 operations portal backed by Java 21, Spring Boot 3.4, Spring Cloud, Apache Kafka, and PostgreSQL microservices."
      },
      result: {
        vi: "Tách bạch hoàn toàn Customer Storefront, Operations UI & Kafka Microservices",
        en: "Clean separation across Customer Storefront, Operations UI & Kafka Microservices"
      },
      tags: ["Java 21", "Spring Boot 3.4", "Spring Cloud", "Kafka", "PostgreSQL", "Next.js 15"]
    },
    {
      id: "CodeGraphTool",
      title: "CodeGraphTool",
      category: "DevOps & Tools",
      year: "2026",
      color: "#F5E07A",
      image: "assets/projects/codegraphtool.svg",
      mediaBadge: { vi: "Minh họa Desktop · .exe", en: "Desktop App · .exe" },
      liveUrl: "",
      repoUrl: "https://github.com/TranDucAnh3103/CodeGraphTool",
      client: { vi: "Desktop Tool · Windows (.exe)", en: "Desktop Tool · Windows (.exe)" },
      roleIn: { vi: "Desktop & Go Engineer", en: "Desktop & Go Engineer" },
      duration: { vi: "~15 MB Single Executable", en: "~15 MB Single Executable" },
      summary: {
        vi: "Ứng dụng desktop Go + Wails v2 lập chỉ mục CodeGraph & vẽ sơ đồ ER",
        en: "Go & Wails v2 desktop app for CodeGraph indexing & ER diagrams"
      },
      description: {
        vi: "Ứng dụng Windows giao diện đồ họa xây dựng bằng Go 1.25 và Wails v2 (~15 MB), giúp quản lý dự án CodeGraph, truy vấn symbol tức thời, duyệt SQLite nhúng bằng sơ đồ ER tương tác, đồng bộ lịch sử lên MySQL / PostgreSQL / SQL Server và xuất báo cáo DOCX, CSV.",
        en: "Native Windows desktop application (~15 MB) built with Go 1.25 and Wails v2. Provides visual CodeGraph indexing, debounced symbol search, an interactive SQLite ER Diagram reader, remote DB trace sync, and automated DOCX/CSV reporting."
      },
      result: {
        vi: "Đóng gói file thực thi ~15 MB thuần Go (pure Go SQLite, không cần CGO)",
        en: "Packaged as a ~15 MB pure-Go executable (no CGO required)"
      },
      tags: ["Go 1.25", "Wails v2", "SQLite ER Diagram", "MySQL/Postgres/MSSQL", "DOCX/CSV"]
    }
  ],

  // 3 Mảng chuyên môn cốt lõi
  services: [
    {
      title: { vi: "Backend & Microservices", en: "Backend & Microservices" },
      description: {
        vi: "Thiết kế hệ thống phân tán chịu tải tốt, tách bạch nghiệp vụ rõ ràng và dễ mở rộng.",
        en: "Resilient distributed services with clean domain boundaries and predictable performance."
      },
      items: {
        vi: [
          "Java 21/25, Spring Boot 4 & Spring Cloud",
          "Go (Gin / Fiber), Node.js & Express.js",
          "Apache Kafka, Redis, OpenFGA & PostgreSQL"
        ],
        en: [
          "Java 21/25, Spring Boot 4 & Spring Cloud",
          "Go (Gin / Fiber), Node.js & Express.js",
          "Apache Kafka, Redis, OpenFGA & PostgreSQL"
        ]
      }
    },
    {
      title: { vi: "Full-Stack Web & Mobile", en: "Full-Stack Web & Mobile" },
      description: {
        vi: "Giao diện mượt mà, chuẩn responsive & accessibility từ web app đến ứng dụng di động.",
        en: "Fast, accessible web applications, PWAs, and cross-platform mobile apps."
      },
      items: {
        vi: [
          "TypeScript, Next.js 15/16 & React 19",
          "React Native / Expo & PWA chạy nền",
          "Tailwind CSS, WebSocket & Media Session"
        ],
        en: [
          "TypeScript, Next.js 15/16 & React 19",
          "React Native / Expo & background PWAs",
          "Tailwind CSS, WebSocket & Media Session"
        ]
      }
    },
    {
      title: { vi: "VPS, AI Harness & Cloud", en: "VPS, AI Harness & Cloud" },
      description: {
        vi: "Tự động hóa vận hành VPS, kết nối trợ lý AI đa nền tảng và tìm kiếm ngữ nghĩa RAG.",
        en: "Automated VPS operations, multi-platform AI agents, and semantic RAG pipelines."
      },
      items: {
        vi: [
          "FXZ Harness (Go, MCP, 53 Discord Commands)",
          "Docker, GitHub Actions, Traefik & Tailscale",
          "RAG Embeddings, pgvector & 9Router-Go"
        ],
        en: [
          "FXZ Harness (Go, MCP, 53 Discord Commands)",
          "Docker, GitHub Actions, Traefik & Tailscale",
          "RAG Embeddings, pgvector & 9Router-Go"
        ]
      }
    }
  ],

  // Quy trình 4 bước
  process: [
    {
      title: { vi: "Phân tích & Kiến trúc", en: "Architecture & Scope" },
      subtitle: { vi: "domain & database design", en: "domain & database design" },
      description: {
        vi: "Làm rõ bài toán nghiệp vụ, giới hạn tài nguyên, thiết kế schema dữ liệu và hợp đồng API trước khi viết code.",
        en: "Clarify product requirements, resource budgets, database schemas, and API contracts before implementation."
      }
    },
    {
      title: { vi: "Xây dựng cốt lõi", en: "Core Engineering" },
      subtitle: { vi: "clean services & UI", en: "clean services & UI" },
      description: {
        vi: "Triển khai backend services, giao diện type-safe và các luồng tích hợp sự kiện hoặc AI có cấu trúc dễ bảo trì.",
        en: "Build clean backend services, type-safe frontend modules, and maintainable event or AI workflows."
      }
    },
    {
      title: { vi: "Kiểm thử & Tối ưu", en: "Testing & Tuning" },
      subtitle: { vi: "performance & a11y", en: "performance & a11y" },
      description: {
        vi: "Đo kiểm RAM/CPU, độ trễ truy vấn, kiểm tra bảo mật phân quyền và trải nghiệm thực tế trên desktop lẫn mobile.",
        en: "Verify memory/CPU budgets, query latency, authorization rules, and responsive/accessible UX across viewports."
      }
    },
    {
      title: { vi: "Triển khai & Vận hành", en: "Deploy & Operate" },
      subtitle: { vi: "docker, vps & automation", en: "docker, vps & automation" },
      description: {
        vi: "Đóng gói Docker/Single Binary, thiết lập CI/CD, giám sát VPS qua NodePilot / FXZ Harness và bàn giao tài liệu đầy đủ.",
        en: "Ship via Docker or single binary, wire up CI/CD, monitor VPS via NodePilot / FXZ Harness, and deliver clear docs."
      }
    }
  ],

  // Dải sản phẩm & môi trường đã triển khai
  ecosystem: [
    { label: "Ekila LMS", url: "https://lms-api.ekila.vn/" },
    { label: "FXZ Harness", url: "https://github.com/TranDucAnh3103/fxz-harness" },
    { label: "Rikkei", url: "https://github.com/TranDucAnh3103" },
    { label: "WaveLink", url: "https://wavelink-audio-app.zhost.education/home" },
    { label: "MemoStack AI", url: "https://notestephen.vercel.app/" },
    { label: "NodePilot", url: "https://node-pilot-frm5.vercel.app" }
  ],

  // Mạng xã hội thực tế
  socials: [
    { id: "github", label: "GitHub", url: "https://github.com/TranDucAnh3103" },
    { id: "discord", label: "Discord", url: "https://discord.gg/stephenduc" },
    { id: "facebook", label: "Facebook", url: "https://facebook.com/stephen.duc.2006" },
    { id: "instagram", label: "Instagram", url: "https://instagram.com/_xt.Stephen_" }
  ]
};
