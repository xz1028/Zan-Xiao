import type { PublicationStatus } from "@/i18n/publications"

export const CAREER_SUMMARY = {
  tagline:
    "Final-year electrical engineering student looking for research assistant and engineering roles in power systems, renewable energy and applied AI.",
  targetRoles: [
    "Research Assistant — integrated energy systems, power system reliability or renewable forecasting",
    "Graduate electrical / power systems engineer — grid planning, substation design and renewable integration",
    "AI application engineer — LLM agents and data workflows for engineering problems",
  ],
  availability:
    "Based in Hunan, China; open to relocation and hybrid research collaboration. Expected graduation: June 2027.",
  contactCta:
    "If you are hiring for an RA position or an engineering graduate role, please email me or download my CV.",
}

export const RA_HIGHLIGHTS = [
  {
    title: "Research output",
    detail:
      "First-author paper at ACPEE 2026 (Ei Compendex & Scopus). The extended manuscript has been revised and resubmitted to Electric Power Systems Research.",
  },
  {
    title: "Funded research experience",
    detail:
      "Research assistant on projects funded by the Natural Science Foundation of Hunan Province and State Grid Ningxia Economic and Technological Research Institute.",
  },
  {
    title: "Reproducible technical workflow",
    detail:
      "MATLAB/Simulink and PSASP modelling, Python data processing, Monte Carlo simulation, SQL analysis and 203 automated tests on a recent LLM application.",
  },
  {
    title: "End-to-end project ownership",
    detail:
      "Team leader on two national-level competition projects; coordinated scheme design, simulations, documentation and roadshows.",
  },
  {
    title: "Technical communication",
    detail:
      "Presented at an international conference, co-authored three published papers and one resubmitted manuscript, and writes technical notes on forecasting and agent workflows in English.",
  },
]

export const RESEARCH_DIRECTIONS = [
  {
    title: "Wind power interval forecasting",
    detail:
      "Short-term uncertainty quantification with JSD-guided DIQR, CNN-BiGRU-Attention and BiLSTM-GAN data restoration. Goal: intervals that are sharp enough to be useful and reliable enough to trust.",
    tags: ["Time series", "PyTorch", "Interval prediction"],
  },
  {
    title: "Integrated energy system reliability",
    detail:
      "Electricity-gas-heat coupled modelling and Monte Carlo assessment under extreme freezing weather, with a focus on how failures propagate across energy layers.",
    tags: ["MATLAB/Simulink", "Monte Carlo", "Energy systems"],
  },
  {
    title: "Source-load analytics for green power parks",
    detail:
      "Anomaly detection, missing-value imputation and seasonal/weather-related load characterisation to support forecasting and operational planning.",
    tags: ["Python", "Data preprocessing", "Forecasting"],
  },
  {
    title: "AI-assisted engineering workflows",
    detail:
      "LangGraph orchestration, structured-output validation, Function Calling and evaluation design for tools that support engineering and research tasks.",
    tags: ["LangGraph", "LLM APIs", "Evaluation"],
  },
]

export const PUBLICATIONS: {
  title: string
  authors: string
  venue: string
  date: string
  status: PublicationStatus
  url?: string
  note?: string
}[] = [
  {
    title:
      "Research on Short-Term Power Interval Prediction for Wind Power Based on JSD-Guided DIQR and CNN-BiGRU",
    authors: "Zan Xiao (1st author), et al.",
    venue: "Electric Power Systems Research",
    date: "",
    status: "submitted",
    url: undefined,
    note: "Revised and Resubmitted · Extended version of the ACPEE 2026 paper.",
  },
  {
    title:
      "JSD-Guided Smart Sensing and CNN-BiGRU Framework for Wind Power Interval Prediction",
    authors: "Zan Xiao (1st author), et al.",
    venue:
      "2026 11th Asia Conference on Power and Electrical Engineering (ACPEE), Macao, China, pp. 1008–1012",
    date: "2026",
    status: "published",
    url: "https://doi.org/10.1109/ACPEE69242.2026.11524425",
    note: "Ei Compendex & Scopus. Presented by the first author in April 2026.",
  },
  {
    title:
      "Research and Prospect of Reliability Assessment Methods of Integrated Energy Systems Under Extreme Meteorological Conditions",
    authors: "Linjun Zeng, Hongyi Ma, Zan Xiao, et al.",
    venue: "Acta Energiae Solaris Sinica, 47(6): 78–92",
    date: "2026",
    status: "published",
    url: undefined,
    note: "EI Compendex.",
  },
  {
    title:
      "Multidimensional Evaluation Methodology for Integrated Energy Systems in Industrial Parks Considering the Impact of Extreme Freezing Weather Conditions",
    authors: "Hongyi Ma, Linjun Zeng, Guoguo Yi, Zan Xiao, et al.",
    venue: "EENES 2025, Lecture Notes in Electrical Engineering, vol. 1615",
    date: "2026",
    status: "published",
    url: "https://doi.org/10.1007/978-981-95-9287-6_55",
    note: "EI Compendex.",
  },
]

export const CONTACT = {
  email: "17872332018@163.com",
  phone: "+86 17872332018",
  github: "https://github.com/xz1028",
  location: "Hunan, China",
}
