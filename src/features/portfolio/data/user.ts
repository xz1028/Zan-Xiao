import type { User } from "@/features/portfolio/types/user"

const BIO =
  "Final-year electrical engineering student seeking research assistant and engineering roles in power systems, renewable energy and applied AI."

export const USER: User = {
  firstName: "Zan",
  lastName: "Xiao",
  displayName: "Zan Xiao",
  username: "xz1028",
  bio: BIO,
  // Rendered as plain text, not markdown — keep these free of link syntax.
  flipSentences: [
    "Looking for a research assistant role in energy systems.",
    "First-author paper at ACPEE 2026.",
    "Power systems, forecasting and applied AI.",
  ],
  jobTitle: "BEng Electrical Engineering and Automation · Research-focused",
  address: "Hunan, China",
  // Encoded so crawlers do not harvest the address directly.
  emailB64: "MTc4NzIzMzIwMThAMTYzLmNvbQ==",
  phoneNumberB64: "Kzg2IDE3ODcyMzMyMDE4",
  jobs: [],
  about: `I'm Zan Xiao, a final-year electrical engineering and automation student at Changsha University of Science and Technology. I am looking for a research assistant position or a graduate engineering role where power systems, renewable energy and data-driven methods meet.

My research focuses on wind power interval forecasting and reliability assessment of integrated energy systems under extreme weather. I have published a first-author paper at ACPEE 2026, with an extended journal version revised and resubmitted to Electric Power Systems Research, and I currently assist on two funded research projects at CSUST.

Alongside research, I build software that makes engineering work more reproducible: a [LangGraph resume–job matching workbench](https://github.com/xz1028/resume-mass-apply), a [Function Calling task agent](https://github.com/xz1028/todo-agent-xiaoming), and analysis workflows in Python, SQL and MATLAB/Simulink.

I value clear documentation, careful experiments and tools that can be handed to someone else. My [English CV](/ZX-CV.pdf) has the full background; this site is a shorter, navigable version of it.`,
  avatar: "/images/zan-avatar.svg",
  avatarSketch: "/images/zan-avatar.svg",
  ogImage: `/og/simple?title=Zan%20Xiao&description=${encodeURIComponent(BIO)}`,
  keywords: [
    "zan xiao",
    "xz1028",
    "electrical engineering",
    "research assistant",
    "power systems",
    "wind power forecasting",
    "integrated energy systems",
    "LangGraph",
    "AI applications",
    "job search",
  ],
  timeZone: "Asia/Shanghai",
  dateCreated: "2026-12-03",
}
